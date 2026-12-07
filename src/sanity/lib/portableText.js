import { escapeHTML, toHTML, uriLooksSafe } from '@portabletext/to-html';
import { imageUrl } from './image';

const components = {
  types: {
    imageWithAlt: ({ value }) => {
      const src = imageUrl(value);
      return src ? `<img src="${src}" alt="${escapeHTML(value.alt || '')}" class="my-4 w-full" />` : '';
    },
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || '';
      if (!uriLooksSafe(href)) return children;
      const external = /^https?:\/\//.test(href);
      return `<a href="${escapeHTML(href)}" class="text-primary underline"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${children}</a>`;
    },
  },
};

/** Render a Portable Text field (rich text from the Studio) to an HTML string. */
export function portableTextToHtml(value) {
  return value ? toHTML(value, { components }) : '';
}
