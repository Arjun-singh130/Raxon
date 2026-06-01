"use client";

import { useState } from "react";
import Image from "next/image";
import Product from "../../../../public/images/products/product.png";

interface WishlistItem {
  id: number;
  image: any;
  name: string;
  variant: string;
  tagline: string;
  price: number;
  originalPrice: number;
  discount: number;
  inStock: boolean;
}

const INITIAL_WISHLIST: WishlistItem[] = [
  {
    id: 1,
    image: Product,
    name: "Premium Floor Cleaner",
    variant: "1L",
    tagline: "Lemon Fresh",
    price: 499,
    originalPrice: 599,
    discount: 17,
    inStock: true,
  },
  {
    id: 2,
    image: Product,
    name: "Kitchen Degreaser Spray",
    variant: "500ml",
    tagline: "Tough on Grease",
    price: 399,
    originalPrice: 499,
    discount: 20,
    inStock: true,
  },
  {
    id: 3,
    image: Product,
    name: "Bathroom Cleaner",
    variant: "500ml",
    tagline: "Kills 99.9% Germs",
    price: 349,
    originalPrice: 449,
    discount: 22,
    inStock: false,
  },
];

export default function Wishlist() {
  const [wishlist, setWishlist] = useState(INITIAL_WISHLIST);
  const [addedToCart, setAddedToCart] = useState<number[]>([]);

  const removeItem = (id: number) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const moveToCart = (id: number) => {
    setAddedToCart((prev) => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          My Wishlist{" "}
          <span className="text-gray-400 font-normal text-lg">
            ({wishlist.length} Items)
          </span>
        </h1>

        <button className="text-sm text-gray-500 hover:text-amber-600 flex items-center gap-1 transition">
          <span className="text-lg leading-none">‹</span>
          Continue Shopping
        </button>
      </div>

      {/* Empty State */}
      {wishlist.length === 0 ? (
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-amber-50 flex items-center justify-center text-5xl mb-5">
              ❤️
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">
              Save your favorite products here and shop them later anytime.
            </p>

            <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-amber-100">
              START SHOPPING
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          
          {/* LEFT */}
          <div className="space-y-5">

            {/* Wishlist Items */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-4 p-5"
                >
                  {/* Product Image */}
                  <div className="relative w-full sm:w-24 h-32 sm:h-24 shrink-0 overflow-hidden rounded-2xl bg-gray-50">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-2 transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-gray-800 text-base">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-400 mt-1">
                          {item.variant} • {item.tagline}
                        </p>

                        <span
                          className={`inline-flex items-center mt-2 text-xs font-semibold px-2 py-1 rounded-full ${
                            item.inStock
                              ? "bg-green-50 text-green-600"
                              : "bg-red-50 text-red-500"
                          }`}
                        >
                          {item.inStock ? "In Stock" : "Out of Stock"}
                        </span>

                        {/* Price */}
                        <div className="flex items-center gap-2 mt-3 flex-wrap">
                          <span className="text-lg font-bold text-gray-900">
                            ₹{item.price}
                          </span>

                          <span className="text-sm text-gray-400 line-through">
                            ₹{item.originalPrice}
                          </span>

                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                            {item.discount}% OFF
                          </span>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-300 hover:text-red-400 transition shrink-0"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 mt-5">
                      <button
                        onClick={() => moveToCart(item.id)}
                        disabled={!item.inStock}
                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          addedToCart.includes(item.id)
                            ? "bg-green-100 text-green-700"
                            : item.inStock
                            ? "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md shadow-amber-100"
                            : "bg-gray-100 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        {addedToCart.includes(item.id)
                          ? "✓ Added to Cart"
                          : "Add to Cart"}
                      </button>

                      <button className="border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-xl text-sm font-semibold transition">
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    icon: "🚚",
                    title: "Fast Delivery",
                    sub: "Quick shipping",
                  },
                  {
                    icon: "🔒",
                    title: "Secure Payment",
                    sub: "100% safe checkout",
                  },
                  {
                    icon: "💎",
                    title: "Premium Quality",
                    sub: "Trusted products",
                  },
                  {
                    icon: "💬",
                    title: "24/7 Support",
                    sub: "Always available",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-lg shrink-0">
                      {item.icon}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-700">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-400">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-4 lg:sticky lg:top-4">
            {/* Wishlist Summary */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Wishlist Summary
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total Items</span>
                  <span className="font-semibold text-gray-800">
                    {wishlist.length}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>In Stock</span>
                  <span className="font-semibold text-green-600">
                    {wishlist.filter((i) => i.inStock).length}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Out of Stock</span>
                  <span className="font-semibold text-red-500">
                    {wishlist.filter((i) => !i.inStock).length}
                  </span>
                </div>

                <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center">
                  <span className="text-base font-bold text-gray-800">
                    Estimated Total
                  </span>

                  <span className="text-xl font-bold text-gray-900">
                    ₹
                    {wishlist
                      .reduce((sum, item) => sum + item.price, 0)
                      .toLocaleString()}
                  </span>
                </div>
              </div>

              {/* CTA */}
              <button className="w-full mt-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-amber-100">
                ADD ALL TO CART
              </button>
            </div>

            {/* Trusted */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["bg-amber-400", "bg-amber-500", "bg-amber-600"].map(
                    (c, i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full ${c} border-2 border-white`}
                      />
                    )
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Trusted by
                  </p>
                  <p className="text-xs text-gray-400">
                    50,000+ Customers
                  </p>
                </div>

                <div className="ml-auto text-right">
                  <p className="text-sm font-bold text-gray-800">4.9/5</p>
                  <p className="text-[10px] text-gray-400">
                    2.3K+ Reviews
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}