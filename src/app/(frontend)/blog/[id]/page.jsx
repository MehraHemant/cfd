import { BlogCard } from '@/components';
import { blogExcerpt, blogImageUrl, getBlog, getBlogs } from '@/lib/cosmic';
import { sanityFetch } from '@/sanity/lib/client';
import { buildMetadata } from '@/sanity/lib/metadata';
import { blogPageQuery } from '@/sanity/lib/queries';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// Served from cache, refreshed from Cosmic at most once a minute.
export const revalidate = 60;

// 1200×630 crop for link previews; imgix (Cosmic's image CDN) resizes on the fly.
function shareImageUrl(src) {
  if (!src?.startsWith('https://imgix.cosmicjs.com/')) return src;
  const url = new URL(src);
  url.searchParams.set('w', '1200');
  url.searchParams.set('h', '630');
  url.searchParams.set('fit', 'crop');
  url.searchParams.set('auto', 'format,compress');
  return url.toString();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getBlog(id);
  if (!data) return {};
  return buildMetadata({
    path: `/blog/${id}`,
    type: 'article',
    publishedTime: data.published_at,
    fallback: { title: data.title, description: blogExcerpt(data), image: shareImageUrl(blogImageUrl(data)) },
  });
}

export default async function Page({ params }) {
  const { id } = await params;
  const [data, recent, page] = await Promise.all([getBlog(id), getBlogs(5), sanityFetch(blogPageQuery)]);
  if (!data) notFound();

  return (
    <div className="mx-auto my-10 grid max-w-screen-xl grid-cols-7 gap-5 max-2xl:flex max-2xl:flex-col max-2xl:px-2">
      <div className="col-span-5 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          {blogImageUrl(data) && (
            <Image
              src={blogImageUrl(data)}
              alt={data.title}
              width={1400}
              height={600}
              sizes="(max-width: 1536px) 100vw, 900px"
              preload
              loading="eager"
              fetchPriority="high"
              className="aspect-[5/3] w-full object-cover xl:aspect-[7/3]"
            />
          )}
          <p className="text-right text-sm text-gray-500">
            Published on {new Date(data.published_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
          </p>
        </div>
        <h1 className="text-3xl font-bold">{data.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: data.metadata?.content || '' }} className="*:list-inside *:list-disc *:[&>ul]:ps-8" />
      </div>
      <hr className="2xl:hidden" />
      <div className="col-span-2 flex flex-col gap-4">
        <h2 className="text-xl/snug font-semibold">{page?.recentHeading}</h2>
        <hr className="max-2xl:hidden" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:flex 2xl:flex-col">
          {recent
            .filter((blog) => blog.id !== id)
            .map((blog) => (
              <div key={blog.id} className="h-full">
                <BlogCard id={blog.id} title={blog.title} imgSrc={blogImageUrl(blog)} publishedAt={blog.published_at} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
