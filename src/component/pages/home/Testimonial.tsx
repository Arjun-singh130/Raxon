"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

// Demo Images
import User1 from "../../../../public/images/testimonial/ruser-1.jpg";
import User2 from "../../../../public/images/testimonial/ruser-2.jpg";
import User3 from "../../../../public/images/testimonial/ruser-3.jpg";
import User4 from "../../../../public/images/testimonial/ruser-4.jpg";
import User5 from "../../../../public/images/testimonial/ruser-2.jpg";

import TestimonialCard from "@/component/common/TestimonialCard";

const testimonials = [
  { 
    name: "Riya Sharma",
    image: User1,
    review:
      "Best cleaning products I've ever used. My home has never been this clean!",
    rating: 5,
  },

  {
    name: "Amit Verma",
    image: User2,
    review:
      "Amazing fragrance and long lasting shine. Highly recommended!",
    rating: 5,
  },

  {
    name: "Neha Patel",
    image: User3,
    review:
      "Safe for kids and pets. I trust Raxon Clean completely.",
    rating: 5,
  },

  {
    name: "Rahul Mehta",
    image: User4,
    review:
      "Premium quality at affordable prices. Love the products!",
    rating: 5,
  },

  {
    name: "Pooja Singh",
    image: User5,
    review:
      "Excellent packaging and fast delivery. Will buy again!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="overflow-hidden bg-[#faf8f5] pt-6">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-[2px] w-14 bg-[#d4a24c]" />

          <h2 className="text-center font-heading text-3xl font-semibold uppercase tracking-[3px] text-[#222]">
            Trusted By Thousands
          </h2>

          <span className="h-[2px] w-14 bg-[#d4a24c]" />
        </div>

        {/* Slider */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: ".testimonial-next",
              prevEl: ".testimonial-prev",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1.1,
              },

              640: {
                slidesPerView: 2,
              },

              1024: {
                slidesPerView: 3,
              },

              1280: {
                slidesPerView: 4,
              },
            }}
            className="testimonial-swiper !pb-8"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide
                key={index}
                className="h-auto"
              >
                <TestimonialCard {...item} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation */}
          {/* <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
            <button className="testimonial-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d8c4] bg-white text-[#222] shadow-sm transition-all duration-300 hover:bg-[#d4a24c] hover:text-white">
              <ChevronLeft size={20} />
            </button>

            <button className="testimonial-next flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d8c4] bg-white text-[#222] shadow-sm transition-all duration-300 hover:bg-[#d4a24c] hover:text-white">
              <ChevronRight size={20} />
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
}