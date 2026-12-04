/**
 * Sanity Studio, served by this app at /studio. Every route under /studio is handled here.
 * https://github.com/sanity-io/next-sanity
 */
import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';

export const dynamic = 'force-static';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  return <NextStudio config={config} />;
}
