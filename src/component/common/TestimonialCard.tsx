"use client";

import Image, { StaticImageData } from "next/image";
import { Star, BadgeCheck } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  image: string | StaticImageData;
  review: string;
  rating?: number;
  verified?: boolean;
}

export default function TestimonialCard({
  name,
  image,
  review, 
  rating = 5,
  verified = true,
}: TestimonialCardProps) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-[#ece7df] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Top */}
      <div className="flex items-start gap-4">
        {/* User Image */}
        <div className="relative h-14 w-14 overflow-hidden rounded-full border border-[#eadfce] bg-[#faf8f5]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        {/* User Info */}
        <div className="flex-1">
          <h3 className="text-[16px] font-semibold text-[#222]">
            {name}
          </h3>

          {verified && (
            <div className="mt-1 flex items-center gap-1 text-sm text-[#777]">
              <BadgeCheck
                size={14}
                className="text-[#d4a24c]"
              />

              <span>Verified Purchase</span>
            </div>
          )}

          {/* Rating */}
          <div className="mt-2 flex items-center gap-[2px]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < rating
                    ? "fill-[#d4a24c] text-[#d4a24c]"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Review */}
      <div className="mt-5 flex-1">
        <p className="line-clamp-4 text-[15px] leading-7 text-[#555]">
          “{review}”
        </p>
      </div>
    </div>
  );
}