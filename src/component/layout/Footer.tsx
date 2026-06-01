"use client";

import Image from "next/image";
import Link from "next/link";

import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";


// payment icons
import Payment from "../../../public/images/other/payment.jpg";


const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Categories", href: "/categories" },
  { name: "About Us", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const customerLinks = [
  { name: "Contact Us", href: "/contact" },
  { name: "Shipping Policy", href: "/shipping-policy" },
  { name: "Return Policy", href: "/return-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "FAQs", href: "/faqs" },
];

const accountLinks = [
  { name: "My Orders", href: "/account/orders" },
  { name: "Wishlist", href: "/wishlist" },
  { name: "Track Order", href: "/track-order" },
  { name: "Account Details", href: "/account" },
  { name: "Logout", href: "/logout" },
];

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

export default function Footer() {
  return (
    <footer className="bg-white shadow-2xl border border-gray-200">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-4">
        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Logo & Social */}
          <div className="lg:col-span-1">
            {/* Logo */}
            {/* <Link href="/" className="inline-block">
              <Image
                src={Logo}
                alt="Raxon Clean"
                width={220}
                height={80}
                className="h-auto w-auto"
                priority
              />
            </Link> */}

            <a href="/" className="shrink-0">
                <RaxonLogo />
            </a>

            {/* Description */}
            <p className="mt-4 max-w-[260px] text-[15px] leading-7 text-slate-700">
              A Cleaner Home. A Better Life.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-4">
              {[
                {
                  icon: Mail,
                  href: "#",
                },
                {
                  icon: Mail,
                  href: "#",
                },
                {
                  icon: Mail,
                  href: "#",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={index}
                    href={item.href}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8dccb] bg-white text-[#444] transition-all duration-300 hover:border-[#d4a24c] hover:bg-[#d4a24c] hover:text-white"
                  >
                    <Icon size={18} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[17px] font-heading font-semibold uppercase tracking-wide text-black">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-2">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-[#555] transition-colors duration-300 hover:text-[#d4a24c]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-[17px] font-heading font-semibold uppercase tracking-wide text-black">
              Customer Service
            </h3>

            <ul className="mt-6 space-y-2">
              {customerLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-[#555] transition-colors duration-300 hover:text-[#d4a24c]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* My Account */}
          <div>
            <h3 className="text-[17px] font-heading font-semibold uppercase tracking-wide text-black">
              My Account
            </h3>

            <ul className="mt-6 space-y-2">
              {accountLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-[#555] transition-colors duration-300 hover:text-[#d4a24c]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Payments */}
          <div>
            <h3 className="text-[17px] font-heading font-semibold uppercase tracking-wide text-black">
              Contact Us
            </h3>

            {/* Contact */}
            <div className="mt-6 space-y-2">
              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-[#d4a24c]"
                />

                <p className="text-[15px] leading-7 text-[#555]">
                  +91 12345 67890
                </p>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-1 shrink-0 text-[#d4a24c]"
                />

                <p className="text-[15px] leading-7 text-[#555]">
                  support@raxonclean.com
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-[#d4a24c]"
                />

                <p className="text-[15px] leading-7 text-[#555]">
                  123, Clean Street,
                  <br />
                  Mumbai, India - 400001
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-[#ece7df] pt-6 flex items-center justify-between">
          <p className="text-[14px] text-[#666]">
            © 2026 Raxon Clean. All Rights Reserved.
          </p>
          <div>
            <Image
                src={Payment}
                alt="Payment"
                width={200}
                height={20}
                className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}