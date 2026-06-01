"use client";

import { ChevronDown, Heart, MenuIcon, Search, ShoppingCart, User, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// ─── Logo ───────────────────────────────────────────────────────────────────

const RaxonLogo = () => (
  <div className="flex items-center gap-2 select-none">
    {/* Emblem */}
    <div className="relative w-10 h-10 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-[#C9A84C]" />
      <span
        className="text-[#C9A84C] font-bold text-xl leading-none"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic" }}
      >
        R
      </span>
    </div>
    {/* Wordmark */}
    <div className="flex flex-col leading-none">
      <span
        className="text-[#1a1a1a] tracking-[0.18em] text-lg font-bold uppercase"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        RAXON
      </span>
      <span
        className="text-[#C9A84C] tracking-[0.35em] text-[9px] font-medium uppercase text-center"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        — CLEAN —
      </span>
    </div>
  </div>
);

const navlink = [
  {
    id: 1,
    name: "Home",
    url: "/",
  },
  {
    id: 2,
    name: "Products",
    url: "/products",
  },
  {
    id: 3,
    name: "About",
    url: "/about-us",
  },
  {
    id: 4,
    name: "Contact",
    url: "/contact-us",
  },
];

// ─── Main Header ─────────────────────────────────────────────────────────────

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount] = useState(2);
  const router  = useRouter();
  const isLogin = false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  

  return (
    <>
      <header className="sticky top-0 z-50 w-full">

        {/* ── Announcement Bar ── */}
        <div className="bg-[#1a1a1a] text-center py-2.5 px-4">
          <p
            className="text-[11px] md:text-[12px] tracking-[0.15em] uppercase font-semibold"
            style={{ fontFamily: "'Montserrat', sans-serif", color: "#C9A84C" }}
          >
            Free Delivery on all orders above ₹999
            <span className="mx-2 text-[#555]">|</span>
            <span className="text-white">Use code:</span>
            <span className="ml-1.5 text-[#C9A84C] border border-[#C9A84C]/40 px-2 py-0.5 rounded-sm">RAXON10</span>
          </p>
        </div>

        {/* ── Main Nav ── */}
        <nav
          className={`bg-white w-full transition-shadow duration-300 ${
            scrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.08)]" : "border-b border-[#ece6d8]"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 md:h-[72px]">

              {/* ── Logo ── */}
              <a href="/" className="shrink-0">
                <RaxonLogo />
              </a>

              {/* ── Desktop Nav Links ── */}
              <div className="hidden lg:flex items-center gap-7 xl:gap-9">
                {navlink.map((link) => (
                  <Link
                    key={link.id}
                    href={link.url}
                    className="text-[13px] font-semibold tracking-[0.08em] uppercase text-[#1a1a1a] hover:text-[#C9A84C] transition-colors duration-200"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* ── Right Actions ── */}
              <div className="flex items-center gap-1 md:gap-2">

                {/* Search — desktop inline expand */}
                <div className="hidden md:flex items-center">
                  <div
                    className={`flex items-center border transition-all duration-300 rounded-sm overflow-hidden border-[#C9A84C] w-52 bg-[#faf9f6]`}
                  >
                      <input
                        autoFocus
                        type="text"
                        placeholder="Search products…"
                        className="flex-1 pl-3 py-2 text-[12px] bg-transparent outline-none text-[#1a1a1a] placeholder-[#aaa]"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      />
                    <button
                      className="w-10 h-10 flex items-center justify-center text-[#666] hover:text-[#C9A84C] transition-colors"
                    >
                      <Search size={18} />
                    </button>
                  </div>
                </div>

                {/* User */}
                <button onClick={()=>(isLogin ? router.push("/my-account") : router.push("/register"))} className="w-10 h-10 cursor-pointer flex items-center justify-center text-[#444] hover:text-[#C9A84C] transition-colors duration-200 rounded-sm hover:bg-[#faf7f0]">
                  <User size={18} />
                </button>

                {/* Wishlist */}
                <button onClick={()=>router.push('/wishlist')} className="hidden cursor-pointer sm:flex w-10 h-10 items-center justify-center text-[#444] hover:text-[#C9A84C] transition-colors duration-200 rounded-sm hover:bg-[#faf7f0]">
                  <Heart size={18} />
                </button>

                {/* Cart */}
                <button onClick={()=>router.push('/cart')} className="relative cursor-pointer w-10 h-10 flex items-center justify-center text-[#444] hover:text-[#C9A84C] transition-colors duration-200 rounded-sm hover:bg-[#faf7f0]">
                  <ShoppingCart size={18} />
                  {cartCount > 0 && (
                    <span
                      className="absolute top-1 right-1 w-4 h-4 bg-[#C9A84C] text-white text-[9px] font-bold flex items-center justify-center rounded-full"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {cartCount}
                    </span>
                  )}
                </button>

                {/* Mobile menu toggle */}
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="lg:hidden w-10 h-10 flex items-center justify-center text-[#1a1a1a] hover:text-[#C9A84C] transition-colors ml-1"
                >
                  {mobileOpen ? <X size={18} /> : <MenuIcon size={18} />}
                </button>
              </div>
            </div>

            {/* Search bar — mobile */}
            <div className="md:hidden pb-3">
              <div className="flex items-center border border-[#ddd] rounded-sm overflow-hidden bg-[#faf9f6]">
                <input
                  type="text"
                  placeholder="Search products…"
                  className="flex-1 pl-4 py-2.5 text-[12px] bg-transparent outline-none text-[#1a1a1a] placeholder-[#aaa]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
                <button className="w-11 h-10 flex items-center justify-center text-[#666] hover:text-[#C9A84C] transition-colors">
                  <Search size={18} />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* ── Mobile Drawer ── */}
        {/* Overlay */}
        <div
          className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
            mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={`fixed top-0 left-0 h-full w-[300px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] lg:hidden overflow-y-auto ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#ece6d8]">
            <RaxonLogo />
            <button onClick={() => setMobileOpen(false)} className="text-[#666] hover:text-[#C9A84C] transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Drawer links */}
          <nav className="px-2 py-4">
            {[ "Home", "Products", "About Us", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="block px-4 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#1a1a1a] hover:text-[#C9A84C] hover:bg-[#faf7f0] rounded-sm transition-colors"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Bottom CTA */}
          <div className="mx-4 mt-4 mb-6 p-4 bg-[#1a1a1a] rounded-sm text-center">
            <p className="text-[#C9A84C] text-[11px] tracking-widest uppercase font-semibold mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Exclusive Offer
            </p>
            <p className="text-white text-[12px] mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Use code <strong className="text-[#C9A84C]">RAXON10</strong> for free delivery above ₹999
            </p>
          </div>
        </div>
      </header>
    </>
  );
}

// ─── Mobile accordion section ────────────────────────────────────────────────

function MobileSection({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#f0ebe0] mb-1">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#1a1a1a] hover:text-[#C9A84C] transition-colors"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {label}
        <span className={`transition-transform duration-200 text-[#C9A84C] ${open ? "rotate-180" : ""}`}>
          <ChevronDown size={18} />
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${open ? "max-h-64" : "max-h-0"}`}
      >
        <ul className="pb-2">
          {items.map((item) => (
            <li key={item}>
              <a
                href="#"
                className="block pl-8 pr-4 py-2.5 text-[12px] tracking-wide text-[#666] hover:text-[#C9A84C] hover:bg-[#faf7f0] transition-colors"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}