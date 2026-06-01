"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";


import "swiper/css";
import "swiper/css/navigation";

// demo images
// import Product1 from "@/public/images/";
import Product from "../../../../public/images/products/product.png";
import Product1 from "../../../../public/images/products/product.png";
import ProductCard from "@/component/common/ProductCard";

const products = [
  {
    id: "1",
    slug: "premium-floor-cleaner",
    name: "Premium Floor Cleaner",
    image: Product1,
    price: 699,
    salePrice: 499,
    rating: 5,
    reviews: 128,
    badge: "Best Seller",
  },

  {
    id: "2",
    slug: "kitchen-degreaser",
    name: "Kitchen Degreaser Spray",
    image: Product,
    price: 499,
    salePrice: 399,
    rating: 5,
    reviews: 98,
  },

  {
    id: "3",
    slug: "bathroom-cleaner",
    name: "Bathroom Cleaner",
    image: Product1,
    price: 449,
    salePrice: 349,
    rating: 5,
    reviews: 156,
  },

  {
    id: "4",
    slug: "glass-cleaner",
    name: "Glass Cleaner",
    image: Product,
    price: 399,
    salePrice: 299,
    rating: 5,
    reviews: 66,
  },

  {
    id: "5",
    slug: "laundry-liquid",
    name: "Laundry Liquid Detergent",
    image: Product,
    price: 699,
    salePrice: 599,
    rating: 5,
    reviews: 112,
  },

  {
    id: "6",
    slug: "surface-spray",
    name: "Disinfectant Surface Spray",
    image: Product,
    price: 399,
    rating: 5,
    reviews: 77,
  },
];

export default function FrequentlyBought() {
  return (
    <section className="overflow-hidden pt-6">
      <div className="mx-auto ">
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
              nextEl: ".featured-next",
              prevEl: ".featured-prev",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1.2,
              },
              480: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 3,
              },
              1280: {
                slidesPerView: 4,
              },
            }}
            className="featured-swiper !pb-16"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="h-auto">
                <ProductCard {...product} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation */}
          <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
            <button className="featured-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d8c4] bg-white text-[#222] shadow-sm transition-all duration-300 hover:bg-[#d4a24c] hover:text-white">
              <ChevronLeft size={20} />
            </button>

            <button className="featured-next flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d8c4] bg-white text-[#222] shadow-sm transition-all duration-300 hover:bg-[#d4a24c] hover:text-white">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}