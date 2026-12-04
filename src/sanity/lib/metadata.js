import 'server-only';
import { createImageUrlBuilder } from '@sanity/image-url';
import { dataset, projectId } from '../env';
import { sanityFetch } from './client';
import { settingsQuery } from './queries';

const builder = createImageUrlBuilder({ projectId, dataset });

/** 1200×630 share image (the size WhatsApp, Facebook, LinkedIn and X expect). */
function shareImage(image, alt) {
  if (!image?.asset) return null;
  return { url: builder.image(image).width(1200).height(630).fit('crop').auto('format').url(), width: 1200, height: 630, alt: alt || '' };
}

/**
 * Next.js metadata for a page from its "Google & social sharing" block in Sanity.
 * Empty fields fall back to `fallback` and then to "Header, footer & SEO defaults".
 *
 * @param {object}  options
 * @param {object}  options.seo       the page's `seo` object from Sanity
 * @param {string}  options.path      the page's path, e.g. "/about"
 * @param {object}  [options.fallback] {title, description, image (a URL)} used when seo fields are empty
 * @param {boolean} [options.absoluteTitle] don't add " | <suffix>" to the title (Home page)
 * @param {string}  [options.type]    Open Graph type: "website" or "article"
 */
export async function buildMetadata({ seo, path, fallback = {}, absoluteTitle = false, type = 'website', publishedTime }) {
  const settings = await sanityFetch(settingsQuery);
  const siteName = settings?.siteTitle || '';
  const suffix = settings?.pageTitleSuffix || siteName;

  const title = seo?.title || fallback.title;
  const fullTitle = title ? (absoluteTitle || !suffix ? title : `${title} | ${suffix}`) : siteName;
  const description = seo?.description || fallback.description || settings?.description || undefined;
  const keywords = seo?.keywords?.length ? seo.keywords : settings?.keywords?.length ? settings.keywords : undefined;

  const image =
    shareImage(seo?.image, title) ||
    (fallback.image && { url: fallback.image, alt: title || '' }) ||
    shareImage(settings?.shareImage, siteName);
  const images = image ? [image] : undefined;

  return {
    title: title ? (absoluteTitle ? { absolute: title } : title) : undefined,
    description,
    keywords,
    alternates: { canonical: path },
    ...(seo?.noIndex && { robots: { index: false, follow: true } }),
    openGraph: {
      type,
      url: path,
      siteName,
      title: fullTitle,
      description,
      images,
      locale: 'en_IN',
      ...(publishedTime && { publishedTime }),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: fullTitle, description, images: images?.map((i) => i.url) },
  };
}
