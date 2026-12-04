import Image from "next/image";
import { twMerge } from "tailwind-merge";

export function TeamCard({
  title,
  className,
  description,
  image, // { src, alt, placeholder?, blurDataURL? } from imageProps()
  subtitle,
}) {
  return (
    <div className={twMerge("team-member-card h-full text-white", className)}>
      {image?.src && <Image {...image} width={160} height={160} sizes="160px" className="avatar" />}
      <div className="py-3 max-sm:py-2 text-center">
        <h3 className="text-xl max-md:text-lg font-bold uppercase">{title}</h3>
        <h4 className="text-base max-md:text-sm font-medium">{subtitle}</h4>
        <div className="mx-auto my-2 max-sm:my-1 h-0.5 w-36 bg-white"></div>
        <p className="font-light max-md:text-xs mt-4 text-base max-sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}
