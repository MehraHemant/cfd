import { getBlogs } from '@/lib/cosmic';
import { SITE_URL } from '@/lib/siteUrl';
import { sanityFetch } from '@/sanity/lib/client';

// Refreshed with blog posts (at most once a minute); Sanity pages also refresh on publish.
export const revalidate = 60;

const PAGES = [
  { path: '/', id: 'homePage', priority: 1 },
  { path: '/about', id: 'aboutPage', priority: 0.8 },
  { path: '/btlServices', id: 'serviceCategory-btl', priority: 0.8 },
  { path: '/atlServices', id: 'serviceCategory-atl', priority: 0.8 },
  { path: '/dmServices', id: 'serviceCategory-digital', priority: 0.8 },
  { path: '/blog', id: 'blogPage', priority: 0.6 },
];

export default async function sitemap() {
  const [docs, blogs] = await Promise.all([
    sanityFetch(`*[_id in $ids]{_id, _updatedAt, "noIndex": seo.noIndex}`, { ids: PAGES.map((p) => p.id) }),
    getBlogs(100).catch(() => []),
  ]);
  const byId = Object.fromEntries(docs.map((d) => [d._id, d]));

  const pages = PAGES.filter((p) => !byId[p.id]?.noIndex).map((p) => ({
    url: `${SITE_URL}${p.path === '/' ? '' : p.path}`,
    lastModified: byId[p.id]?._updatedAt,
    priority: p.priority,
  }));
  const posts = blogs.map((b) => ({ url: `${SITE_URL}/blog/${b.id}`, lastModified: b.modified_at || b.published_at, priority: 0.5 }));
  return [...pages, ...posts];
}
