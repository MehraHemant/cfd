import { Heading } from '@/components/Heading';
import { sanityFetch } from '@/sanity/lib/client';
import { buildMetadata } from '@/sanity/lib/metadata';
import { imageProps } from '@/sanity/lib/image';
import { servicesPageQuery } from '@/sanity/lib/queries';
import { Fragment } from 'react';
import { ServicePageCard } from './ServicesPageCard';

export async function getServicesPageMetadata(category, path) {
  const { category: page } = await sanityFetch(servicesPageQuery, { category });
  return buildMetadata({ seo: page?.seo, path, fallback: { title: page?.title } });
}

/** A services listing page (ATL, BTL or Digital); everything on it comes from Sanity. */
export async function ServicesPage({ category, simpleHeading = false }) {
  const { category: page, services = [] } = await sanityFetch(servicesPageQuery, { category });
  const tagline = page?.tagline ?? [];

  return (
    <>
      <section className="bg-primary py-10 text-white max-md:py-4 max-sm:py-2">
        {simpleHeading ? (
          <Heading title={page?.title} />
        ) : (
          <div className="flex flex-col items-center gap-2 py-6 max-md:gap-0.5 max-md:py-3 max-sm:gap-0">
            <h2 className="font-sans text-6xl font-extrabold uppercase text-white max-lg:text-4xl max-lg:font-bold max-md:text-3xl max-sm:text-2xl">
              {page?.title}
            </h2>
            <div className="max h-1 w-48 bg-white max-lg:h-0.5 max-lg:w-36"></div>
          </div>
        )}
        <div className="mx-auto max-w-xl px-3 text-center text-3xl max-lg:text-xl">
          {tagline.map(({ _key, text, emphasized }) => (
            <Fragment key={_key}>
              {emphasized ? (
                <span className="font-rubik text-4xl font-thin uppercase max-lg:text-2xl max-md:text-xl">{text}</span>
              ) : (
                text
              )}{' '}
            </Fragment>
          ))}
        </div>
      </section>
      <section className="bg-primary flex flex-col text-white">
        {services.map(({ _id, title, subtitle, description, image, listItems }, idx) => (
          <ServicePageCard
            rev={idx % 2 !== 0}
            key={_id}
            title={title}
            subtitle={subtitle}
            description={description}
            image={imageProps(image, title)}
            eager={idx === 0}
            listItem={listItems}
          />
        ))}
      </section>
    </>
  );
}
