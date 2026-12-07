// The site's public address, used for canonical links, share previews and the sitemap.
// Set NEXT_PUBLIC_SITE_URL to the live domain; on Vercel it falls back to the production domain.
const fromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'http://localhost:3000';

export const SITE_URL = fromEnv.replace(/\/+$/, '');
