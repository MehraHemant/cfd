import { portableTextToHtml } from '@/sanity/lib/portableText';

/** The "Humari Pehchan" intro; content comes from the "Intro section" document in Sanity. */
export function HeroSection({ intro }) {
  if (!intro) return null;
  const { text, highlight, headline, subheadline, welcome, description } = intro;
  return (
    <div className="mx-auto flex max-w-screen-lg text-white flex-col items-center px-1">
      <h4 className="flex flex-col text-center text-xl/tight max-md:text-base/5 max-sm:text-sm/4">
        {text}
        {highlight && (
          <span className="font-semibold italic max-md:text-lg max-sm:text-base">
            {highlight}
          </span>
        )}
      </h4>
      {headline && (
        <h3 className="mt-6 text-center text-4xl font-bold max-md:mt-3 max-md:text-xl max-sm:mt-2 max-sm:text-lg">
          {headline}
        </h3>
      )}
      {subheadline && (
        <h4 className="my-2 text-center text-3xl font-extralight max-md:my-1 max-md:text-xl/6 max-sm:text-lg">
          {subheadline}
        </h4>
      )}
      {welcome && (
        <h4 className="mb-2 text-center text-3xl font-semibold italic max-md:text-xl/7 max-sm:text-lg/5">
          {welcome}
        </h4>
      )}
      {description && (
        <div
          className="text-center text-xl/tight max-md:text-base/5 max-sm:text-sm/4"
          dangerouslySetInnerHTML={{ __html: portableTextToHtml(description) }}
        />
      )}
    </div>
  );
}
