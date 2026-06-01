"use client";

import Image from "next/image";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
const categories = ["Bathroom", "Kitchen", "Floor", "Glass", "Laundry", "Disinfect", "Fragrance", "Other"];
import Subscribe from "../../../../public/images/other/subscribe.png";

const features = [
  "Premium Quality Ingredients",
  "Kills 99.9% Germs & Bacteria",
  "Safe For Your Family & Pets",
  "Eco Friendly & Biodegradable",
  "Long Lasting Fragrance",
];

// ─── Icons ────────────────────────────────────────────────────────────────────
const SparkleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill="#C9A84C" />
    <path d="M5 3L5.75 5.5L8 6.25L5.75 7L5 9.5L4.25 7L2 6.25L4.25 5.5L5 3Z" fill="#C9A84C" opacity="0.7" />
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="10" fill="#C9A84C" />
    <path d="M5.5 10.5L8.5 13.5L14.5 7.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);

// ─── Product Placeholder ──────────────────────────────────────────────────────
const ProductBoxPlaceholder = () => (
  <div className="relative w-[130px] h-[150px] flex-shrink-0">
    {/* Box */}
    <div
      className="absolute bottom-0 left-0 w-[90px] h-[80px] rounded-sm flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #C9A84C 0%, #a07828 100%)" }}
    >
      <div className="text-center">
        <p className="text-white text-[10px] font-bold tracking-widest uppercase" style={{ fontFamily: "'Montserrat',sans-serif" }}>RAXON</p>
        <p className="text-white/80 text-[7px] tracking-[0.2em] uppercase" style={{ fontFamily: "'Montserrat',sans-serif" }}>— CLEAN —</p>
      </div>
    </div>
    {/* Bottle 1 */}
    <div className="absolute bottom-[76px] left-[10px] w-[30px] h-[80px] bg-[#1a1a1a] rounded-t-full flex items-end pb-1 justify-center shadow-lg">
      <div className="absolute -top-2 w-4 h-3 rounded-t-full bg-[#C9A84C]" />
      <span className="text-[5px] text-[#C9A84C] font-bold" style={{ fontFamily: "'Montserrat',sans-serif" }}>R</span>
    </div>
    {/* Bottle 2 */}
    <div className="absolute bottom-[76px] left-[46px] w-[34px] h-[90px] bg-[#1a1a1a] rounded-t-full flex items-end pb-1 justify-center shadow-lg">
      <div className="absolute -top-2 w-5 h-3 rounded-t-full bg-[#C9A84C]" />
      <span className="text-[5px] text-[#C9A84C] font-bold" style={{ fontFamily: "'Montserrat',sans-serif" }}>R</span>
    </div>
    {/* Bottle 3 small */}
    <div className="absolute bottom-[76px] right-0 w-[24px] h-[60px] bg-[#1a1a1a] rounded-t-full flex items-end pb-1 justify-center shadow-lg">
      <div className="absolute -top-1.5 w-3 h-2 rounded-t-full bg-[#C9A84C]" />
    </div>
  </div>
);

// ─── Shield SVG ───────────────────────────────────────────────────────────────
const GermShield = () => (
  <div className="relative flex-shrink-0 w-[110px] h-[120px]">
    {/* Glow ring */}
    <div
      className="absolute inset-0 rounded-full opacity-30"
      style={{ background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)", transform: "scale(1.1)" }}
    />
    <svg viewBox="0 0 110 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
      {/* Shield shape */}
      <path
        d="M55 8L12 26V62C12 86 32 106 55 114C78 106 98 86 98 62V26L55 8Z"
        fill="url(#shieldGrad)"
        stroke="#C9A84C"
        strokeWidth="2"
      />
      {/* Inner shield */}
      <path
        d="M55 18L20 33V62C20 82 36 99 55 106C74 99 90 82 90 62V33L55 18Z"
        fill="url(#shieldInner)"
      />
      {/* Text */}
      <text x="55" y="58" textAnchor="middle" fill="#C9A84C" fontSize="22" fontWeight="800" fontFamily="Montserrat,sans-serif">99.9%</text>
      <text x="55" y="74" textAnchor="middle" fill="white" fontSize="9" fontWeight="600" fontFamily="Montserrat,sans-serif" letterSpacing="1">GERM</text>
      <text x="55" y="86" textAnchor="middle" fill="white" fontSize="8" fontWeight="500" fontFamily="Montserrat,sans-serif" letterSpacing="1.5">PROTECTION</text>
      <defs>
        <linearGradient id="shieldGrad" x1="55" y1="8" x2="55" y2="114" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2a2a2a" />
          <stop offset="100%" stopColor="#111" />
        </linearGradient>
        <linearGradient id="shieldInner" x1="55" y1="18" x2="55" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
export default function PromoFeatures() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (cat: string) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <section className="w-full bg-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">

          {/* ── Panel 1: AI Product Finder ── */}
          <div
            className="relative rounded-xl border border-[#e8e0cc] bg-white p-6 flex flex-col gap-4 overflow-hidden"
            style={{ boxShadow: "0 2px 20px rgba(201,168,76,0.08)" }}
          >
            {/* Top label */}
            <div className="flex items-center gap-2">
              <SparkleIcon />
              <span
                className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1a1a1a]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                AI Product Finder
              </span>
            </div>

            {/* Question */}
            <p
              className="text-[14px] text-[#555] text-center"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              What are you cleaning today?
            </p>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggle(cat)}
                  className={`px-4 py-1.5 rounded-full border text-[12px] font-medium transition-all duration-200 ${
                    selected.includes(cat)
                      ? "border-[#C9A84C] bg-[#C9A84C] text-white shadow-sm"
                      : "border-[#ddd] bg-white text-[#444] hover:border-[#C9A84C] hover:text-[#C9A84C]"
                  }`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* CTA */}
            <button
              className="mt-auto w-full flex items-center justify-between px-6 py-3.5 text-[12px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a] transition-all duration-200 hover:opacity-90 hover:shadow-lg rounded-sm"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                background: "linear-gradient(135deg, #C9A84C 0%, #e8c96a 50%, #C9A84C 100%)",
              }}
            >
              Find My Product
              <ArrowRight />
            </button>
          </div>

          {/* ── Panel 2: Why Choose Raxon ── */}
          <div
            className="relative rounded-xl border border-[#e8e0cc] bg-white p-6 flex flex-col gap-4 overflow-hidden"
            style={{ boxShadow: "0 2px 20px rgba(201,168,76,0.08)" }}
          >
            {/* Heading */}
            <h2
              className="text-[15px] font-bold tracking-[0.12em] uppercase text-[#1a1a1a] text-center"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Why Choose Raxon Clean?
            </h2>

            {/* Content: features + shield */}
            <div className="flex items-center gap-4">
              {/* Feature list */}
              <ul className="flex flex-col gap-3 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <CheckIcon />
                    <span
                      className="text-[12.5px] font-medium text-[#333]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Shield */}
              <GermShield />
            </div>
          </div>

          {/* ── Panel 3: Subscribe & Save ── */}
          <div
            className="relative rounded-xl border border-[#e8e0cc] bg-white p-6 flex flex-col gap-4 overflow-hidden"
            style={{ boxShadow: "0 2px 20px rgba(201,168,76,0.08)" }}
          >
            {/* Heading */}
            <h2
              className="text-[15px] font-bold tracking-[0.12em] uppercase text-[#1a1a1a]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Subscribe &amp; Save
            </h2>

            {/* Body + product image side by side */}
            <div className="flex items-end justify-between gap-3 flex-1">
              <div className="flex flex-col gap-3">
                <p
                  className="text-[13px] text-[#555] leading-relaxed"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Never run out of your favorite products.
                </p>
                <p
                  className="text-[15px] font-bold text-[#C9A84C] leading-snug"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Save up to 20%
                  <br />
                  <span className="text-[12px] font-medium text-[#666]">on subscription orders.</span>
                </p>

                {/* CTA */}
                <button
                  className="flex items-center justify-between px-5 py-3 text-[11px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a] transition-all duration-200 hover:opacity-90 hover:shadow-lg rounded-sm w-fit"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    background: "linear-gradient(135deg, #C9A84C 0%, #e8c96a 50%, #C9A84C 100%)",
                    minWidth: "160px",
                  }}
                >
                  Subscribe Now
                  <span className="ml-2"><ArrowRight /></span>
                </button>
              </div>

              {/* Product box illustration */}
              <div className="relative h-full w-full">
                  <Image
                    src={Subscribe}
                    alt={"subscribe"}
                    fill
                    priority
                    className="object-contain"
                  />
              </div>
              {/* <ProductBoxPlaceholder /> */}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}