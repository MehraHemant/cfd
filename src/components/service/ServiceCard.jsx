import { twMerge } from "tailwind-merge";
import { ServiceCardButton } from "./ServiceCardButton";
import Image from "next/image";

// Full class names must appear literally so Tailwind keeps them in the build.
const colors = {
  blue: ['bg-blue-900', 'bg-blue-950'],
  cyan: ['bg-cyan-700', 'bg-cyan-800'],
  purple: ['bg-purple-800', 'bg-purple-900'],
  amber: ['bg-amber-700', 'bg-amber-800'],
  pink: ['bg-pink-700', 'bg-pink-800'],
  green: ['bg-green-700', 'bg-green-800'],
};

export function ServiceCard({ title, description, icon, link, color = 'blue', className, iconClassName }) {
  const [cardColor, iconColor] = colors[color] ?? colors.blue;
  return (
    <div
      className={twMerge(
        `flex min-w-40 flex-col items-center justify-between gap-10 text-white px-6 py-10 max-md:gap-4 max-md:px-4 max-md:py-6 max-sm:gap-2`,
        cardColor,
        className
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <div className={twMerge("w-fit rounded-full p-1", iconColor, iconClassName)}>
          {icon && (
            <Image width={48} height={48} sizes="48px"
              className="aspect-square w-12 object-contain p-2"
              src={icon}
              alt={title}
            />
          )}
        </div>
        <h3 className="card-heading">{title}</h3>
        <p className="card-desc"> {description} </p>
      </div>
      {link && <ServiceCardButton link={link} />}
    </div>
  );
}
