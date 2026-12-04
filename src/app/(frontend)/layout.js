import { Footer, Header } from '@/components';
import { sanityFetch } from '@/sanity/lib/client';
import { imageUrl } from '@/sanity/lib/image';
import { settingsQuery } from '@/sanity/lib/queries';
import { SITE_URL } from '@/lib/siteUrl';
import '../globals.css';

export async function generateMetadata() {
  const settings = await sanityFetch(settingsQuery);
  const siteTitle = settings?.siteTitle || '';
  const suffix = settings?.pageTitleSuffix || siteTitle;
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: siteTitle || undefined,
    title: { default: siteTitle, template: suffix ? `%s | ${suffix}` : '%s' },
    description: settings?.description || undefined,
  };
}

export default async function SiteLayout({ children }) {
  const settings = await sanityFetch(settingsQuery);
  const logo = settings?.logo ? { src: imageUrl(settings.logo), alt: settings.logo.alt } : null;
  return (
    <>
      <Header logo={logo} />
      {children}
      <Footer settings={settings} />
    </>
  );
}
