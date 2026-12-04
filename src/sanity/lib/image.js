import { createImageUrlBuilder } from '@sanity/image-url';
import { dataset, projectId } from '../env';

const builder = createImageUrlBuilder({ projectId, dataset });

/**
 * URL for a Sanity image field (respects the crop and hotspot set in the Studio).
 * The width the browser needs is added by next/image's loader (src/lib/imageLoader.js).
 */
export function imageUrl(image) {
  if (!image?.asset) return null;
  return builder.image(image).url();
}

/** Props for next/image: src, alt and, when the query fetched one, a blurred preview. */
export function imageProps(image, fallbackAlt = '') {
  const src = imageUrl(image);
  if (!src) return null;
  const lqip = image.asset?.metadata?.lqip;
  return {
    src,
    alt: image.alt || fallbackAlt,
    ...(lqip && { placeholder: 'blur', blurDataURL: lqip }),
  };
}
