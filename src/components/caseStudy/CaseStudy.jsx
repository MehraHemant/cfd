'use client';

import { useRef, useState } from 'react';
import { ArrowLeftCircleIcon, ArrowRightCircleIcon } from '@/icons';
import { Heading } from '../Heading';
import { Modal } from '../ui/modal';
import Image from 'next/image';

function CaseStudyCard({ image, brand }) {
  if (!image?.src) return <h2 className="rounded-br-3xl rounded-tl-3xl bg-white/60 p-8 text-center text-lg font-bold uppercase">{brand}</h2>;
  return (
    <div className="group flex flex-col gap-6 rounded-br-3xl rounded-tl-3xl bg-white bg-white/60 p-8">
      <div className="relative">
        <Image {...image} width={400} height={400} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1536px) 30vw, 22vw" className="relative z-10 w-full" />
        <div className={`absolute -left-2 -top-2 z-0 h-1/2 w-1/2 bg-primary transition-all duration-300 group-hover:translate-x-[calc(100%+16px)] group-hover:bg-secondary`} />
        <div className="absolute -bottom-2 -right-2 z-0 h-1/2 w-1/2 bg-secondary transition-all duration-300 group-hover:-translate-x-[calc(100%+16px)] group-hover:bg-primary" />
      </div>
      <h2 className="text-center text-lg font-bold uppercase">{brand}</h2>
    </div>
  );
}

export function CaseStudy({ items = [], heading }) {
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState({});
  const carouselRef = useRef(null);
  const cardRef = useRef(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: -cardRef.current.scrollWidth,
        behavior: 'smooth',
      });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: cardRef.current.scrollWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative w-full bg-secondary px-36 py-10 max-lg:px-8 max-md:px-1" id="case-study">
      <Heading title={heading} primary />
      <div className="relative w-full overflow-hidden px-12 py-8 max-sm:px-4">
        {/* Left Button */}
        <button onClick={scrollLeft} className="absolute left-0 top-1/2 z-10">
          <ArrowLeftCircleIcon className="h-10 w-10 text-white max-md:h-6 max-md:w-6" />
        </button>

        {/* Carousel */}
        <div ref={carouselRef} className="flex snap-x snap-mandatory overflow-hidden scroll-smooth">
          {items.map((item) => (
            <div
              key={item._id}
              className="w-1/4 flex-none px-1 max-2xl:w-1/3 max-lg:w-1/2 max-sm:w-full"
              onClick={() => {
                setShowModal((prev) => !prev), setData(item);
              }}
              ref={cardRef}
            >
              <CaseStudyCard image={item.image} brand={item.brand} />
            </div>
          ))}
          <Modal
            show={showModal}
            onClick={() => setShowModal((prev) => !prev)}
            brand={data.brand}
            image={data.image}
            objectives={data.objectives}
            location={data.location}
            duration={data.duration}
            outcome={data.outcome}
          />
        </div>

        {/* Right Button */}
        <button onClick={scrollRight} className="absolute right-0 top-1/2 z-10">
          <ArrowRightCircleIcon className="h-10 w-10 text-white max-md:h-6 max-md:w-6" />
        </button>
      </div>
    </section>
  );
}
