import { imageProps } from './image';

/** Turns Sanity image / video slides into the { type, src, alt, blurDataURL } shape the Carousel expects. */
export function toSlides(items = []) {
  return items
    .map((item) => {
      if (item?._type === 'videoSlide') {
        const src = item.fileUrl || item.url;
        return src && { type: 'video', src };
      }
      const props = imageProps(item);
      return props && { type: 'image', ...props };
    })
    .filter(Boolean);
}
