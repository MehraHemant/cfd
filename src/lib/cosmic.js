import 'server-only';
import { createBucketClient } from '@cosmicjs/sdk';

// Blog posts live in Cosmic. Only used on the server, so the read key never reaches the browser bundle.
const cosmic = createBucketClient({
  bucketSlug: process.env.NEXT_PUBLIC_COSMICJS_BUCKET_SLUG,
  readKey: process.env.NEXT_PUBLIC_COSMICJS_READ_KEY,
});

const PROPS = 'id,slug,title,metadata,type,published_at,modified_at';

export async function getBlogs(limit = 10) {
  const response = await cosmic.objects.find({ type: 'blogs' }).limit(limit).props(PROPS).depth(1).sort('-1');
  return response.objects || [];
}

export async function getBlog(id) {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null; // Cosmic ids are 24-character hex strings
  try {
    const response = await cosmic.objects.findOne({ id }).props(PROPS).depth(1);
    return response.object ?? null;
  } catch (error) {
    // The SDK throws the API response ({ status, message }) when the post doesn't exist.
    if (error?.status === 404 || /"status":\s*404/.test(String(error?.message ?? ''))) return null;
    throw error;
  }
}

/** Cover image URL on Cosmic's resizing CDN (imgix), keeping any crop set in Cosmic. */
export function blogImageUrl(blog) {
  const src = blog?.metadata?.src;
  if (!src?.url) return null;
  if (!src.imgix_url) return src.url;
  const crop = src.url.split('?')[1];
  return crop ? `${src.imgix_url.split('?')[0]}?${crop}` : src.imgix_url;
}

/** Plain-text summary of a post for Google and link previews (about 155 characters). */
export function blogExcerpt(blog, max = 155) {
  const html = blog?.metadata?.content || '';
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text || undefined;
  return `${text.slice(0, max).replace(/\s+\S*$/, '')}…`;
}
