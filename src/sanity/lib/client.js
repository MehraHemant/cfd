import 'server-only';
import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from '../env';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Content is cached by Next.js until a publish, so read straight from the API:
  // the Sanity CDN could briefly hand back the pre-publish version.
  useCdn: false,
});

// Every Sanity request is cached under this tag, with no time limit. Publishing in the
// Studio calls /api/revalidate (a Sanity webhook), which clears the tag.
export const SANITY_CACHE_TAG = 'sanity';

export function sanityFetch(query, params = {}) {
  return client.fetch(query, params, { cache: 'force-cache', next: { tags: [SANITY_CACHE_TAG] } });
}
