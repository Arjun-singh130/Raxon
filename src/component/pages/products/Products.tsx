"use client";
import ProductCard from "@/component/common/ProductCard";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import Product from "../../../../public/images/products/product.png";
import Product1 from "../../../../public/images/products/product.png";

import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

type ProductItemType = {
  id: string;
  slug: string;
  name: string;
  image: any;
  price: number;
  salePrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
};

const ProductsItem: ProductItemType[] = [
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


export default function Products() {
  const searchParams = useSearchParams();
  const category = searchParams?.get("category") || "";
  const [products, setProducts] = useState<ProductItemType[]>(ProductsItem);
  const [loading, setLoading] = useState(true);
  const router = useRouter()
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [priceRange, setPriceRange] = useState<[number, number]>([1, 5000]);


  const handleCategoryChange = (slug: string) => {
    setPage(1);
    if (!slug) {
      router.push("/products"); // all products
    } else {
      router.push(`/products?category=${slug}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pb-4 mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">

      {/* 🔥 LEFT SIDEBAR */}
    <aside className="space-y-6 col-span-1 md:col-span-3 " >

        <div className="bg-white border border-gray-300 rounded-xl p-4">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-sm">CATEGORIES</h3>
            </div>
            <ul className="space-y-2 text-sm">
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === ""
                        ? "bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>All Products</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "salt-and-minerals"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Bathroom Care</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "dates"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Dates</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "grains"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Kitchen Care</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "flour"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Floor Care</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "fruits"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Loundry Care</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "dry-fruits"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Glass Care</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "pulses"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Disinfectants</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "spices"
                    ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                    : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Home Fragrance</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "vegetables"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Commercial Cleaning</span>
                </li>
            </ul>
        </div>
        <div className="bg-white border border-gray-300 rounded-xl p-4">
          <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold text-sm">Filters</h4>
              <button className="text-xs text-[#c89b53] hover:underline">
                Reset
              </button>
          </div>
          <div>
              <p className="text-xs text-gray-500 mb-4">
                Price Range (AED)
              </p>
              <RangeSlider
                min={1}
                max={5000}
                step={1}
                value={priceRange}
                onInput={(value) => {
                    setPage(1);
                    setPriceRange(value as [number, number]);
                }}
                className="single-thumb "
              />
              <div className="flex justify-between text-xs mt-4">
                <span className="bg-gray-100 px-3 py-1 rounded-md">
                    AED {priceRange[0]}
                </span>
                <span className="bg-blue-50 text-[#c89b53] px-3 py-1 rounded-md font-medium">
                    AED {priceRange[1]}
                </span>
              </div>
          </div>
        </div>
        <div className="bg-white border border-gray-300 rounded-xl p-4">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-sm">FRAGRANCES</h3>
            </div>
            <ul className="space-y-2 text-sm">
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === ""
                        ? "bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Lemon</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "salt-and-minerals"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Lavendor</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "dates"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Rose</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "grains"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Jasmine</span>
                </li>
                <li 
                className={`flex justify-between items-center px-3 py-2 rounded-lg
                    ${category === "flour"
                        ? " bg-[#faf8f5] text-[#c89b53] font-medium border-l-4 border-[#d4a24c]"
                        : "hover:bg-[#faf8f5] cursor-pointer"
                    }
                `}
                >
                <span>Ocean Freash</span>
                </li>
            </ul>
        </div>
    </aside>


      {/* 🔥 RIGHT CONTENT */}
      <div className="col-span-1 md:col-span-9">

        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <h2 className="font-heading text-2xl font-bold">All Products</h2>
        </div>

        {/* Category Tabs */}
          <div className="mb-6 md:hidden">
            <div className="relative">

              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide w-full">

                {[
                  { name: "All Products", slug: "" },
                  { name: "Salt & Minerals", slug: "salt-and-minerals" },
                  { name: "Dates", slug: "dates" },
                  { name: "Grains", slug: "grains" },
                  { name: "Flour", slug: "flour" },
                  { name: "Fruits", slug: "fruits" },
                  { name: "Dry Fruits", slug: "dry-fruits" },
                  { name: "Pulses", slug: "pulses" },
                  { name: "Spices", slug: "spices" },
                  { name: "Vegetables", slug: "vegetables" },
                ].map((item) => {
                  const isActive = category === item.slug;

                  return (
                    <button
                      key={item.slug}
                      onClick={() => handleCategoryChange(item.slug)}
                      className={`
                        flex-shrink-0   /* 🔥 important */
                        whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium
                        transition-all duration-200 border
                        ${
                          isActive
                            ? "bg-[#c89b53] text-white border-[#c89b53] shadow"
                            : "bg-white text-gray-600 border-gray-300 hover:bg-blue-50 hover:text-[#c89b53]"
                        }
                      `}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-2">
          {products.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <p className="text-lg font-semibold text-gray-700">
                No products found
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Try selecting a different category
              </p>
            </div>
          ) : (
            products.map((p, i: number) => (
                <ProductCard {...p} />
            ))
          )}
        </div>

        <div className="flex justify-center items-center gap-2 mt-10 flex-wrap">

          {/* Prev */}
          <button
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="px-4 py-2 border rounded-lg text-sm disabled:opacity-50"
          >
            Prev
          </button>

          {/* Nearby Pages */}
          {[page - 1, page, page + 1]
            .filter((p) => p >= 1 && p <= totalPages)
            .map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-4 py-2 rounded-lg text-sm border ${
                  page === p
                    ? "bg-blue-700 text-white border-blue-700"
                    : "bg-white text-gray-600"
                }`}
              >
                {p}
              </button>
            ))}

          {/* Next */}
          <button
            disabled={page === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="px-4 py-2 border rounded-lg text-sm disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>
    </div>
  );
}