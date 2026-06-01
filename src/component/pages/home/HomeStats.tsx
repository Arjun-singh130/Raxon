"use client";

import {
  Truck,
  ShieldCheck,
  RotateCcw,
  BadgeCheck,
  CreditCard,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "FREE SHIPPING",
    subtitle: "On orders above ₹999",
  },
  {
    icon: Truck,
    title: "FAST DELIVERY",
    subtitle: "Across India",
  },
  {
    icon: BadgeCheck,
    title: "100% AUTHENTIC",
    subtitle: "Original Products",
  },
  {
    icon: RotateCcw,
    title: "EASY RETURNS",
    subtitle: "Hassle Free Returns",
  },
  {
    icon: CreditCard,
    title: "SECURE PAYMENTS",
    subtitle: "100% Protected",
  },
];

export default function HomeStats() {
  return (
    <section className="w-full py-6">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-2xl border border-[#ece7df] bg-white shadow-sm">
          <div className="grid grid-cols-2 divide-y divide-[#f1ede7] sm:grid-cols-2 md:grid-cols-3 md:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group flex items-center gap-4 p-5 transition-all duration-300 hover:bg-[#faf7f2]"
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e8d8bd] bg-[#fffaf2] transition-all duration-300 group-hover:scale-105">
                    <Icon
                      size={24}
                      className="text-[#c89b53]"
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <h4 className="text-[13px] font-semibold tracking-wide text-[#222]">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ); 
            })}
          </div>
        </div>
      </div>
    </section>
  );
}