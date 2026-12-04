/**
 * Used by every next/image on the site (see next.config.mjs). Instead of resizing images on our
 * server, it asks the image's own CDN for the exact width the browser needs:
 * - Sanity images: resized, cropped and converted to WebP/AVIF by Sanity's image CDN
 * - Cosmic blog images: resized and converted by Cosmic's imgix CDN
 * - files in /public: served as they are
 */
export default function imageLoader({ src, width, quality }) {
  const q = String(quality || 75);

  if (src.startsWith('https://cdn.sanity.io/')) {
    const url = new URL(src);
    url.searchParams.set('w', String(width));
    url.searchParams.set('q', q);
    url.searchParams.set('fit', 'max'); // never upscale
    url.searchParams.set('auto', 'format'); // WebP/AVIF when the browser supports it
    return url.toString();
  }

  if (src.startsWith('https://imgix.cosmicjs.com/')) {
    const url = new URL(src);
    url.searchParams.set('w', String(width));
    url.searchParams.set('q', q);
    url.searchParams.set('auto', 'format,compress');
    return url.toString();
  }

  // Local files and any other host: unchanged (the width param just satisfies next/image).
  return `${src}${src.includes('?') ? '&' : '?'}w=${width}`;
}
