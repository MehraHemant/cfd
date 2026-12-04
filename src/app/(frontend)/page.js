import { TeamCarousel } from '@/components';
import { Carousel } from '@/components/Carousel';
import { ContactForm } from '@/components/ContactForm';
import { Heading } from '@/components/Heading';
import { HeroSection } from '@/components/HeroSection';
import { ServiceCard } from '@/components/service';
import { Polygon } from '@/components/ui/polygon';
import { DoubleQuotesIcon } from '@/icons';
import { sanityFetch } from '@/sanity/lib/client';
import { buildMetadata } from '@/sanity/lib/metadata';
import { imageProps, imageUrl } from '@/sanity/lib/image';
import { homePageQuery, introQuery } from '@/sanity/lib/queries';
import { toSlides } from '@/sanity/lib/slides';
import Image from 'next/image';

export async function generateMetadata() {
  const { page } = await sanityFetch(homePageQuery);
  return buildMetadata({ seo: page?.seo, path: '/', absoluteTitle: true });
}

export default async function Home() {
  const [{ page, team = [] }, intro] = await Promise.all([sanityFetch(homePageQuery), sanityFetch(introQuery)]);
  const { heroSlides, featureImage, serviceCards = [], taglineImages = [], testimonials = [], partners = [], contactHeading, contactSubheading } = page ?? {};

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary">
        <Carousel slides={toSlides(heroSlides)} preloadFirst />
        <Heading title={intro?.heading} />
        <HeroSection intro={intro} />
      </section>
      <Polygon />

      {featureImage?.asset && (
        <section className="flex w-full justify-center bg-secondary px-4 py-6">
          <Image {...imageProps(featureImage)} width={2000} height={1000} sizes="100vw" className="h-auto w-full" />
        </section>
      )}
      <Polygon reverse />

      {/* <!-- TEAM section --> */}
      <section className="bg-primary px-36 py-10 max-lg:px-8 max-md:px-1">
        <div className="flex flex-col items-center gap-3 pb-6 max-lg:gap-2 max-md:gap-1">
          <Heading title={page?.teamHeading} />
        </div>
        <TeamCarousel members={team.map(({ image, ...member }) => ({ ...member, image: imageProps(image, member.name) }))} />
      </section>

      <Polygon />

      {/* Services Section */}
      <section id="services" className="bg-secondary px-40 py-8 pb-10 max-lg:px-10 max-md:px-2">
        <Heading title={page?.servicesHeading} primary />

        <div className="grid grid-cols-4 gap-3 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {serviceCards.map(({ _key, title, description, icon, link, color }) => (
            <ServiceCard key={_key} title={title} description={description} icon={imageUrl(icon)} link={link} color={color} />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-12 max-md:mt-3 max-md:gap-x-4 max-sm:gap-y-2">
          {taglineImages.map((img, idx) => (
            <Image
              key={img._key}
              width={400}
              height={400}
              sizes="(max-width: 768px) 128px, 320px"
              src={imageUrl(img)}
              className={
                idx % 2 === 1
                  ? 'mx-auto mt-6 w-full max-w-xs object-contain max-md:mt-2 max-md:max-w-32'
                  : 'mx-auto w-full max-w-xs object-contain max-lg:max-w-64 max-md:max-w-32'
              }
              alt={img.alt || ''}
            />
          ))}
        </div>
        {page?.servicesBrandName && (
          <h2 className="mx-auto mt-4 w-fit text-xl max-md:text-base">
            with
            <span className="text-2xl font-bold uppercase leading-tight text-primary max-md:text-xl">{page.servicesBrandName}</span>
          </h2>
        )}
      </section>

      {/* Testimonial Section */}
      <Polygon reverse />
      <section id="testimonial" className="flex flex-col items-center gap-8 bg-primary px-40 py-10 max-lg:px-10 max-md:px-6">
        <Heading title={page?.testimonialHeading} />
        {testimonials.map(({ _key, quote, author, context }) => (
          <div key={_key} className="shadow-2 relative flex w-full max-w-2xl flex-col rounded-bl-[80px] rounded-tr-[80px] bg-secondary py-6 font-medium text-primary max-lg:max-w-lg">
            <p className="px-12 text-xl/7 font-normal max-lg:text-lg/6 max-md:px-6 max-sm:text-sm/4">{quote}</p>
            {author && <h5 className="mt-3 pr-8 text-right text-lg/4 italic max-sm:text-sm/4">- {author}</h5>}
            {context && <h5 className="pr-8 text-right text-lg italic max-sm:text-sm/4">{context}</h5>}
            <span className="absolute -right-5 bottom-10 flex aspect-square w-10 h-10 items-center justify-center rounded-full border bg-white font-didact text-4xl">
              <DoubleQuotesIcon width={26} height={26} />
            </span>
          </div>
        ))}
      </section>

      <div className="h-28 bg-white max-lg:h-10">
        <div className="across h-full bg-primary"></div>
      </div>

      {/* Clients Section */}
      <section id="clients" className="bg-white pb-4">
        <Heading title={page?.partnersHeading} primary />
        <div className="*:object-fit *:grow-1 mx-auto mt-4 flex max-w-screen-2xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-primary p-4 *:w-40 ">
          {partners.map((logo) => (
            <Image key={logo._key} width={160} height={160} sizes="160px" src={imageUrl(logo)} alt={logo.alt || 'partner'} className="object-contain" />
          ))}
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact-us" className="relative bg-white py-8">
        <Image width={100} height={100} src="/images/icons/Vector.png" className="absolute -bottom-3 left-10 max-md:hidden" alt="vector" />
        <Image
          width={100}
          height={100}
          src="/images/icons/Phone.png"
          className="absolute -bottom-28 right-40 w-20 max-lg:right-24 max-md:hidden max-sm:right-8"
          alt="vector"
        />
        <Heading title={page?.contactSectionHeading} primary />
        <div className="my-6 text-center text-3xl italic text-black max-lg:text-2xl max-md:text-lg max-sm:my-2 max-sm:px-px">
          {contactHeading && <h5 className="text-xl/5 font-bold max-sm:text-base/4">{contactHeading}</h5>}
          {contactSubheading && <h5 className="pt-4 text-lg/5 max-sm:pt-2 max-sm:text-base/4">{contactSubheading}</h5>}
        </div>
        <ContactForm />
      </section>
      <Polygon reverse className={'bg-white'} />
    </div>
  );
}
