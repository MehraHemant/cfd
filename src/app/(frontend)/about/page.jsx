import { BenefitCard } from "@/components/benefits";
import { Carousel } from "@/components/Carousel";
import { CaseStudy } from "@/components/caseStudy/CaseStudy";
import { Heading } from "@/components/Heading";
import { HeroSection } from "@/components/HeroSection";
import { Polygon } from "@/components/ui/polygon";
import { sanityFetch } from "@/sanity/lib/client";
import { buildMetadata } from "@/sanity/lib/metadata";
import { imageProps, imageUrl } from "@/sanity/lib/image";
import { aboutPageQuery, introQuery } from "@/sanity/lib/queries";
import { toSlides } from "@/sanity/lib/slides";
import Image from "next/image";


export async function generateMetadata() {
  const { page } = await sanityFetch(aboutPageQuery);
  return buildMetadata({ seo: page?.seo, path: '/about', fallback: { title: 'About' } });
}

export default async function About() {
  const [{ page, benefits = [], caseStudies = [] }, intro] = await Promise.all([
    sanityFetch(aboutPageQuery),
    sanityFetch(introQuery),
  ]);
  const { storeSlides, pricingImages = [] } = page ?? {};
  return (
    <>
      <section className="bg-primary pt-4">
        <Heading title={intro?.heading} />
        <HeroSection intro={intro} />
      </section>
      <Polygon className={"bg-white"} />
      <section>
        <Heading title={page?.storeHeading} primary />
        <div className="px-10">
          <Carousel slides={toSlides(storeSlides)} intervalTime={3000} />
        </div>
      </section>
      <Polygon reverse className={"bg-white"} />
      <section className="bg-primary py-4">
        <Heading title={page?.benefitsHeading} />
        <div className="mx-auto grid max-w-screen-lg grid-cols-3 gap-4 px-4 pt-3 max-md:grid-cols-2 max-sm:grid-cols-1">
          {benefits.map(({ _id, title, description, icon, backgroundColor }) => (
            <BenefitCard
              key={_id}
              title={title}
              description={description}
              image={imageUrl(icon)}
              background={backgroundColor}
            />
          ))}
        </div>
      </section>
      <Polygon />
      <CaseStudy heading={page?.caseStudyHeading} items={caseStudies.map(({ image, ...item }) => ({ ...item, image: imageProps(image, item.brand) }))} />
      <section id="costing-plan" className="bg-secondary pt-10">
        <Heading title={page?.pricingHeading} primary />
        <div className="flex max-sm:flex-col max-sm:items-center gap-x-4 gap-y-2 max-w-4xl pt-3 pb-10 max-sm:pt-0 max-sm:pb-4 max-sm:px-0 px-4 mx-auto">
          {pricingImages.map((img) => (
            <Image key={img._key} {...imageProps(img)} width={448} height={448} sizes="(max-width: 640px) 80vw, 448px" className="w-1/2 max-sm:w-4/5 object-cover" />
          ))}
        </div>
      </section>
    </>
  );
}
