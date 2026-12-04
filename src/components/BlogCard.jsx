import Image from 'next/image';
import Link from 'next/link';

export function BlogCard({ id, title, imgSrc, publishedAt }) {
  return (
    <Link href={`/blog/${id}`} className="flex w-full group flex-col gap-3 rounded-lg bg-gray-100 p-4 shadow-primary transition-all duration-300 hover:shadow-xl cursor-pointer">
      {imgSrc ? (
        <Image src={imgSrc} sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px" className="w-full rounded-md object-cover transition-all duration-300 aspect-[5/3]" alt={title} width={400} height={240} />
      ) : (
        <div className="aspect-[5/3] w-full rounded-md bg-gradient-to-br from-primary to-secondary" />
      )}
      <div className="flex h-full flex-col px-2 transition-all duration-300">
        <p className="line-clamp-2 h-12 overflow-hidden text-lg/snug font-didact font-medium group-hover:underline">
          {title}
        </p>
        <p className="mt-2 text-right font-didact text-sm/snug text-gray-500">
          {'Published On : ' + new Date(publishedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
        </p>
      </div>
    </Link>
  );
}
