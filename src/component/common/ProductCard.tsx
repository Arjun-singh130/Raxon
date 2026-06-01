"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  image: string | StaticImageData;
  price: number;
  salePrice?: number;
  rating?: number;
  reviews?: number;
  badge?: string;
}

export default function ProductCard({
  slug,
  name,
  image,
  price,
  salePrice,
  rating = 5,
  reviews = 0,
  badge,
}: ProductCardProps) {
  const hasDiscount = salePrice && salePrice < price;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#ece7df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Badge */}
      {badge && (
        <div className="absolute left-3 top-3 z-20 rounded-full bg-[#d4a24c] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-md">
          {badge}
        </div>
      )}

      {/* Wishlist */}
      <button className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:bg-[#d4a24c] hover:text-white">
        <Heart size={17} strokeWidth={1.8} />
      </button>

      {/* Product Image */}
      <Link
        href={`/product/${slug}`}
        className="relative flex h-[240px] items-center justify-center overflow-hidden bg-[#faf8f5] p-0"
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width:768px) 50vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 p-0"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col px-4 py-2">
        {/* Product Name */}
        <Link href={`/product/${slug}`}>
          <h3 className="line-clamp-2 min-h-10 text-[15px] font-semibold leading-6 text-[#222] transition-colors duration-300 hover:text-[#c89b53]">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-[2px]">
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

          <span className="text-sm text-gray-500">({reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-base font-bold text-[#111]">
                ₹{salePrice}
              </span>

              <span className="text-[12px] text-gray-400 line-through">
                ₹{price}
              </span>

              <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-semibold text-green-700">
                {Math.round(((price - salePrice) / price) * 100)}% OFF
              </span>
            </>
          ) : (
            <span className="text-base font-bold text-[#111]">
              ₹{price}
            </span>
          )}
        </div>

        {/* Button */}
        <button className="mt-2 flex cursor-pointer h-10 w-full items-center justify-center gap-4 rounded-xl border border-[#e8dcca] bg-white text-[12px] font-semibold uppercase tracking-wide text-[#222] transition-all duration-300 hover:border-[#d4a24c] hover:bg-[#d4a24c] hover:text-white">
          <ShoppingCart size={18} />
          Add To Cart
        </button>
      </div>
    </div>
  );
}