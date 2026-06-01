"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Category from "../../../../public/images/category/raxon-cat-img.png"

import "swiper/css";
import "swiper/css/navigation";

const categories = [
  {
    title: "Bathroom Care",
    image: Category,
    slug: "/category/bathroom-care",
  },
  {
    title: "Kitchen Care",
    image: Category,
    slug: "/category/kitchen-care",
  },
  {
    title: "Glass Care",
    image: Category,
    slug: "/category/glass-care",
  },
  {
    title: "Laundry Care",
    image: Category,
    slug: "/category/laundry-care",
  },
  {
    title: "Home Fragrance",
    image: Category,
    slug: "/category/home-fragrance",
  },
  {
    title: "Commercial Cleaning",
    image: Category,
    slug: "/category/commercial-cleaning",
  },
  {
    title: "Disinfectants",
    image: Category,
    slug: "/category/disinfectants",
  },
  {
    title: "Floor Care",
    image: Category,
    slug: "/category/floor-care",
  },
];

export default function Categories() {
  // SEO Schema
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: categories.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://yourdomain.com${item.slug}`,
      name: item.title,
    })),
  };

  return (
    <>
      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />

      <section className="relative overflow-hidden bg-[#faf8f5] pt-6">
        <div className="mx-auto max-w-7xl px-4">
          {/* Heading */}
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-[2px] w-14 bg-[#d7b47f]" />

            <h2 className="text-center font-heading text-2xl font-semibold uppercase tracking-[3px] text-[#222] md:text-3xl">
              Shop By Category
            </h2>

            <span className="h-[2px] w-14 bg-[#d7b47f]" />
          </div>

          {/* Slider */}
          <div className="relative">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={10}
              slidesPerView={2}
              loop={true}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              breakpoints={{
                480: {
                  slidesPerView: 2,
                },
                640: {
                  slidesPerView: 3,
                },
                768: {
                  slidesPerView: 4,
                },
                1024: {
                  slidesPerView: 6,
                },
                1280: {
                  slidesPerView: 6,
                },
              }}
              className="category-swiper !pb-14"
            >
              {categories.map((item, index) => (
                <SwiperSlide key={index} className="h-auto">
                <Link
                    href={item.slug}
                    className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                    {/* Image Wrapper */}
                    <div className="relative h-[150px] w-full overflow-hidden rounded-t-xl bg-[#f8f8f8] sm:h-[180px] md:h-[180px]">
                      <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 items-center justify-center pt-4 px-2">
                    <h3 className="min-h-10 text-center text-[12px] font-semibold uppercase leading-5 tracking-wide text-slate-800 md:text-[15px]">
                        {item.title}
                    </h3>
                    </div>
                </Link>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Navigation */}
            <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
              <button
                aria-label="Previous Category"
                className="custom-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d8c4] bg-white text-[#222] shadow-sm transition-all duration-300 hover:bg-[#d7b47f] hover:text-white"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                aria-label="Next Category"
                className="custom-next flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d8c4] bg-white text-[#222] shadow-sm transition-all duration-300 hover:bg-[#d7b47f] hover:text-white"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}