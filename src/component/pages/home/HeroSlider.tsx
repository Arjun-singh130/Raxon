"use client";

import Image from "next/image";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Import Images
import Hero1 from "../../../../public/images/other/hero.png";
import Hero2 from "../../../../public/images/other/hero.png";
import Hero3 from "../../../../public/images/other/hero.png";

const slides = [
  {
    id: 1,
    image: Hero1,
    alt: "Premium Cleaning Products",
  },

  {
    id: 2,
    image: Hero2,
    alt: "Luxury Home Cleaning Solutions",
  },

  {
    id: 3,
    image: Hero3,
    alt: "Professional Cleaning Products",
  },
];

export default function HeroSlider() {
  return (
    <>
      {/* Custom Styles */}
      <style>{`
        .hero-swiper .swiper-pagination {
          bottom: 25px !important;
        }

        .hero-swiper .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: white;
          opacity: 0.5;
          transition: all 0.3s ease;
        }

        .hero-swiper .swiper-pagination-bullet-active {
          width: 34px;
          border-radius: 999px;
          opacity: 1;
          background: #d4a24c;
        }

        .hero-swiper .swiper-button-prev,
        .hero-swiper .swiper-button-next {
          display: none;
        }
      `}</style>

      <section className="relative overflow-hidden">
        <Swiper
          modules={[
            Autoplay,
            Pagination,
            Navigation,
            EffectFade,
          ]}
          effect="fade"
          loop={true}
          speed={900}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          className="hero-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-[260px] sm:h-[480px] w-full">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="100vw"
                />

                {/* Optional Overlay */}
                <div className="absolute inset-0 bg-black/10" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
}