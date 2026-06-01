"use client";

import { Box, Check, Handshake, Heart, Leaf, Lightbulb, Map, Shield, Star, Users } from "lucide-react";
import About1 from "../../../../public/images/other/about1.jpg"
import About2 from "../../../../public/images/other/about2.jpg"
import subscribe from "../../../../public/images/other/subscribe.png"
import ContactBanner from "../../../../public/images/other/conatctbanner.png"
import Image from "next/image";

const ArrowRight = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);

const trustBadges = [
  { icon: <Star size={18}/>,   label: "Premium Quality\nProducts" },
  { icon: <Leaf size={18} />,   label: "Safe & Eco\nFriendly" },
  { icon: <Users size={18}/>,  label: "Trusted by\nThousands" },
  { icon: <Heart size={18}/>,  label: "Made with Care\nin India" },
];

const stats = [
  { icon: <Users size={18}/>, value: "50,000+", label: "Happy Customers" },
  { icon: <Box  size={18}/>,       value: "150+",    label: "Premium Products" },
  { icon: <Check size={18}/>,     value: "98%",     label: "Customer Satisfaction" },
  { icon: <Map size={18}/>,       value: "25+",     label: "Cities Pan India" },
];

const values = [
  { icon: <Shield size={18}/>,    title: "Quality First",       body: "We never compromise on quality. Every product is tested to deliver the best results." },
  { icon: <Leaf size={18}/>,      title: "Safe & Responsible",  body: "We use safe ingredients and eco-friendly practices to protect you and the environment." },
  { icon: <Users size={18}/>,     title: "Customer Focused",    body: "Our customers are at the heart of everything we do. Your trust drives us forward." },
  { icon: <Lightbulb size={18}/>,      title: "Innovation",          body: "We constantly innovate to create smarter and effective cleaning solutions." },
  { icon: <Handshake size={18}/> , title: "Integrity",           body: "Honest ingredients, transparent practices, and true commitment to our promise." },
];

// ─────────────────────────────────────────────────────────────────────────────
//  SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

/** Signature SVG */
function Signature() {
  return (
    <svg viewBox="0 0 160 50" className="w-36 h-10 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 35 Q30 10 50 25 T90 20 Q110 15 130 30 T155 25" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M20 40 Q60 38 100 36 T150 38" stroke="#1a1a1a" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.4"/>
    </svg>
  );
}

/** Small product box for CTA strip */
function ProductBox() {
  return (
    <div className="flex items-end gap-1.5 h-16">
      {[40, 52, 36].map((h, i) => (
        <div key={i} style={{ height: h }} className="w-8 bg-[#1a1a1a] rounded-t-full flex items-end justify-center pb-0.5 shadow-lg">
          <span className="text-[5px] text-[#C9A84C] font-bold italic" style={{ fontFamily: "'Cormorant Garamond',serif" }}>R</span>
        </div>
      ))}
      <div className="w-14 h-10 rounded-sm flex items-center justify-center" style={{ background: "linear-gradient(135deg,#C9A84C,#a07828)" }}>
        <div className="text-center">
          <p className="text-white text-[6px] font-bold tracking-widest uppercase" style={{ fontFamily: "'Montserrat',sans-serif" }}>RAXON</p>
          <p className="text-white/70 text-[5px] tracking-[0.2em]" style={{ fontFamily: "'Montserrat',sans-serif" }}>CLEAN</p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  MAIN PAGE COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function About() {
  const font = { fontFamily: "'Montserrat', sans-serif" };
  const serif = { fontFamily: "'Cormorant Garamond', Georgia, serif" };

  return (
    <>
      <main className="w-full bg-white">
        {/* ══════════════════════════════════════════
            SECTION 1 — HERO SPLIT
        ══════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 items-stretch min-h-[420px]">

            {/* Left — copy */}
            <div className="flex flex-col justify-center gap-5 py-8 lg:pr-12">
              {/* Eyebrow */}
              <div className="fade-up delay-1 flex items-center gap-2">
                <span className="h-px w-8 bg-[#C9A84C]" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C9A84C]" style={font}>
                  About Raxon Clean
                </span>
              </div>

              {/* Headline */}
              <h1 className="fade-up delay-2 leading-[1.1] text-[36px] sm:text-[44px] lg:text-[52px]" style={serif}>
                <span className="block text-[#1a1a1a] font-bold">A Cleaner Home.</span>
                <span className="block text-[#C9A84C] font-bold">A Better Life.</span>
              </h1>

              {/* Body */}
              <div className="fade-up delay-3 flex flex-col gap-3">
                <p className="text-[14px] font-semibold text-[#1a1a1a] leading-relaxed" style={font}>
                  At Raxon Clean, we believe a clean space leads to a happy mind and a healthy life.
                </p>
                <p className="text-[13px] text-[#666] leading-relaxed" style={font}>
                  We are committed to delivering premium cleaning solutions that combine advanced technology, safe ingredients, and long-lasting freshness.
                </p>
              </div>

              {/* CTA */}
              <div className="fade-up delay-4">
                <button
                  className="inline-flex items-center gap-3 bg-[#1a1a1a] text-white px-7 py-3 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-[#333] transition-colors duration-200"
                  style={font}
                >
                  Our Story <ArrowRight />
                </button>
              </div>

              {/* Trust badges */}
              <div className="fade-up delay-5 flex flex-wrap gap-5 pt-2 border-t border-[#f0ebe0]">
                {trustBadges.map((b) => (
                  <div key={b.label} className="flex items-center gap-2">
                    <div className="text-[#C9A84C]">{b.icon}</div>
                    <span className="text-[10px] font-semibold text-[#444] leading-snug whitespace-pre-line" style={font}>
                      {b.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — product visual */}
            <div className="fade-up delay-2 relative min-h-[300px] lg:min-h-0 rounded-2xl overflow-hidden">
              <div className="relative h-full  w-full">
                <Image
                    src={ContactBanner}
                    alt="ContactBanner"
                    fill
                    priority
                    className="object-cover rounded-xl"
                />
            </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 2 — OUR STORY
        ══════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_0.9fr] gap-10 lg:gap-12 items-start">

            {/* Left — heading + images */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-[#C9A84C]" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C9A84C]" style={font}>Our Story</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold text-[#1a1a1a] leading-tight" style={serif}>
                Built on Passion.<br />Driven by Purpose.
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative h-30  w-full">
                    <Image
                        src={About1}
                        alt="about1"
                        fill
                        priority
                        className="object-cover rounded-xl"
                    />
                </div>
                <div className="relative h-30  w-full">
                    <Image
                        src={About2}
                        alt="about2"
                        fill
                        priority
                        className="object-cover rounded-xl"
                    />
                </div>
              </div>
            </div>

            {/* Center — text + signature */}
            <div className="flex flex-col gap-5 lg:pt-8">
              <p className="text-[14px] text-[#333] leading-relaxed" style={font}>
                Raxon Clean was born out of a simple idea — cleaning products should be{" "}
                <strong className="text-[#1a1a1a]">effective, safe, and trustworthy.</strong>
              </p>
              <p className="text-[13px] text-[#666] leading-relaxed" style={font}>
                What started as a small mission to create better cleaning solutions for homes has grown into a brand that thousands of families trust every day.
              </p>
              <p className="text-[13px] text-[#666] leading-relaxed" style={font}>
                We continuously innovate to bring you products that deliver powerful results while{" "}
                <strong className="text-[#1a1a1a]">being gentle on you and the planet.</strong>
              </p>
              <div className="pt-2">
                <Signature />
                <p className="text-[13px] font-bold text-[#1a1a1a] mt-1" style={font}>Rahul Mehta</p>
                <p className="text-[11px] text-[#999]" style={font}>Founder, Raxon Clean</p>
              </div>
            </div>

            {/* Right — dark stats card */}
            <div className="bg-[#1a1a1a] rounded-xl p-6 flex flex-col gap-5">
              {stats.map((s) => (
                <div key={s.value} className="flex items-center gap-4 pb-5 border-b border-white/10 last:border-0 last:pb-0">
                  <div className="w-10 h-10 rounded-full border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] flex-shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-[22px] font-bold text-[#C9A84C] leading-none" style={serif}>{s.value}</p>
                    <p className="text-[11px] text-white/70 mt-0.5" style={font}>{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 3 — OUR VALUES (dark)
        ══════════════════════════════════════════ */}
        <section className="w-full bg-[#111] py-14 px-6 sm:px-10 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* Heading */}
            <div className="text-center mb-10">
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="h-px w-8 bg-[#C9A84C]" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C9A84C]" style={font}>Our Values</span>
                <span className="h-px w-8 bg-[#C9A84C]" />
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-bold text-white leading-tight" style={serif}>
                The Principles That Guide Us
              </h2>
            </div>

            {/* Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="group bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-3 hover:border-[#C9A84C]/50 hover:bg-white/8 transition-all duration-300"
                >
                  {/* Icon */}
                  <div className="w-11 h-11 rounded-full border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] group-hover:bg-[#C9A84C]/10 transition-colors">
                    {v.icon}
                  </div>
                  <h3 className="text-[13px] font-bold text-white" style={font}>{v.title}</h3>
                  <p className="text-[11px] text-white/55 leading-relaxed" style={font}>{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 4 — CTA STRIP
        ══════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-8">
          <div
            className="rounded-2xl border border-[#e8e0cc] flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-7 overflow-hidden relative bg-white"
          >
            <div className="relative h-30  w-30">
                <Image
                    src={subscribe}
                    alt="subscribe"
                    fill
                    priority
                    className="object-cover rounded-xl"
                />
            </div>

            {/* Text */}
            <div className="text-center">
              <h3 className="text-4xl font-heading font-bold text-slate-900">
                Join Thousands of Happy Homes
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Experience the Raxon Clean difference.
              </p>
            </div>

            {/* CTA */}
            <button
              className="flex-shrink-0 flex items-center gap-3 px-8 py-4 text-[12px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a] hover:opacity-90 hover:shadow-[0_6px_24px_rgba(201,168,76,0.4)] transition-all duration-200 rounded-sm"
              style={{ fontFamily: "'Montserrat',sans-serif", background: "linear-gradient(135deg,#C9A84C 0%,#e8c96a 50%,#C9A84C 100%)" }}
            >
              Shop Now <ArrowRight />
            </button>
          </div>
        </section>

      </main>
    </>
  );
}