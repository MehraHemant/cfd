import { BlogCard } from '@/components';
import { blogImageUrl, getBlogs } from '@/lib/cosmic';
import { sanityFetch } from '@/sanity/lib/client';
import { buildMetadata } from '@/sanity/lib/metadata';
import { imageProps } from '@/sanity/lib/image';
import { blogPageQuery } from '@/sanity/lib/queries';
import Image from 'next/image';

// New Cosmic posts appear within a minute; pages are served from cache in between.
export const revalidate = 60;

export async function generateMetadata() {
  const page = await sanityFetch(blogPageQuery);
  return buildMetadata({ seo: page?.seo, path: '/blog', fallback: { title: page?.heading || 'Blog' } });
}

export default async function Page() {
  const [blogs, page] = await Promise.all([getBlogs(10), sanityFetch(blogPageQuery)]);
  const banner = imageProps(page?.bannerImage);
  return (
    <>
      <div className="relative w-full">
        {banner && <Image {...banner} width={1920} height={480} sizes="100vw" preload loading="eager" fetchPriority="high" className="w-full aspect-[16/4] max-lg:aspect-[16/8] object-cover" />}
        <div className="absolute left-12 bottom-1/3">
          <h2 className='text-6xl max-lg:text-4xl font-semibold text-white'>{page?.heading}</h2>
        </div>
      </div>
      <div className="max-w-screen-xl mx-auto gap-2 grid max-2xl:px-2 my-10 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog?.id} title={blog?.title} publishedAt={blog?.published_at} id={blog?.id} imgSrc={blogImageUrl(blog)} />
          ))}
      </div>
    </>
  );
}
