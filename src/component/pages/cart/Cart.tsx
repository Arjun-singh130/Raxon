"use client";

import { useState } from "react";
import Product from "../../../../public/images/products/product.png";
import Image from "next/image";
import FrequentlyBought from "./FrequentlyBought";
import { useRouter } from "next/navigation";

/* ─── Types ─── */
interface CartItem {
  id: number;
  image: any;
  name: string;
  variant: string;
  tagline: string;
  price: number;
  originalPrice: number;
  discount: number;
  qty: number;
  inStock: boolean;
  color: string; // bottle accent color for placeholder
}

interface SuggestedItem {
  id: number;
  name: string;
  variant: string;
  price: number;
  originalPrice: number;
  discount: number;
}

/* ─── Initial data ─── */
const INITIAL_CART: CartItem[] = [
  { id: 1, image: Product, name: "Premium Floor Cleaner", variant: "1L", tagline: "Lemon Fresh", price: 499, originalPrice: 599, discount: 17, qty: 1, inStock: true, color: "#C8A850" },
  { id: 2, image: Product, name: "Kitchen Degreaser Spray", variant: "500ml", tagline: "Tough on Grease", price: 399, originalPrice: 499, discount: 20, qty: 1, inStock: true, color: "#C8A850" },
  { id: 3, image: Product, name: "Bathroom Cleaner", variant: "500ml", tagline: "Kills 99.9% Germs", price: 349, originalPrice: 449, discount: 22, qty: 1, inStock: true, color: "#C8A850" },
];

const SUGGESTED: SuggestedItem[] = [
  { id: 10, name: "Glass Cleaner", variant: "500ml", price: 299, originalPrice: 399, discount: 25 },
  { id: 11, name: "Disinfectant Surface", variant: "1L", price: 299, originalPrice: 399, discount: 25 },
  { id: 12, name: "Home Fragrance", variant: "Lavender • 100ml", price: 249, originalPrice: 299, discount: 17 },
  { id: 13, name: "Microfiber Cloth", variant: "Pack of 2", price: 149, originalPrice: 199, discount: 25 },
];

const FREE_DELIVERY_THRESHOLD = 999;
const SHIPPING = 60;
const PROMO_CODE = "RAXON10";
const PROMO_DISCOUNT = 249;

/* ─── Tiny bottle SVG placeholder ─── */
function BottleSVG({ color = "#C8A850", type = 0 }: { color?: string; type?: number }) {
  if (type === 1) {
    // spray bottle
    return (
      <svg viewBox="0 0 60 100" className="w-full h-full" fill="none">
        <rect x="20" y="30" width="28" height="60" rx="5" fill="#1a1a1a" />
        <rect x="24" y="34" width="20" height="52" rx="3" fill="#222" />
        <path d="M48 45 L56 35 L56 50 Z" fill="#1a1a1a" />
        <rect x="10" y="30" width="12" height="8" rx="2" fill="#333" />
        <rect x="22" y="50" width="16" height="18" rx="2" fill={color} opacity="0.8" />
        <circle cx="30" cy="38" r="4" fill={color} />
        <text x="30" y="42" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">R</text>
      </svg>
    );
  }
  if (type === 2) {
    // pump bottle
    return (
      <svg viewBox="0 0 60 100" className="w-full h-full" fill="none">
        <rect x="15" y="35" width="32" height="58" rx="8" fill="#1a1a1a" />
        <rect x="19" y="39" width="24" height="50" rx="6" fill="#222" />
        <rect x="27" y="10" width="6" height="30" rx="3" fill="#333" />
        <ellipse cx="30" cy="10" rx="8" ry="5" fill="#444" />
        <rect x="22" y="55" width="18" height="20" rx="3" fill={color} opacity="0.8" />
        <circle cx="30" cy="47" r="4" fill={color} />
        <text x="30" y="51" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">R</text>
      </svg>
    );
  }
  // default jug / bottle
  return (
    <svg viewBox="0 0 60 100" className="w-full h-full" fill="none">
      <path d="M18 25 Q15 30 15 40 L15 88 Q15 93 20 93 L40 93 Q45 93 45 88 L45 40 Q45 30 42 25 Z" fill="#1a1a1a" />
      <path d="M20 28 Q18 33 18 40 L18 88 Q18 91 20 91 L40 91 Q42 91 42 88 L42 40 Q42 33 40 28 Z" fill="#222" />
      <path d="M45 45 Q52 45 52 55 Q52 65 45 65" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="22" y="20" width="16" height="10" rx="3" fill="#333" />
      <rect x="20" y="52" width="20" height="22" rx="3" fill={color} opacity="0.8" />
      <circle cx="30" cy="42" r="5" fill={color} />
      <text x="30" y="46" textAnchor="middle" fontSize="5" fill="white" fontWeight="bold">R</text>
    </svg>
  );
}

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(true);
  const [promoOpen, setPromoOpen] = useState(true);
  const [addedItems, setAddedItems] = useState<number[]>([]);
  const router = useRouter();

  /* ─── Cart helpers ─── */
  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  };
  const removeItem = (id: number) => setCart((prev) => prev.filter((i) => i.id !== id));

  /* ─── Totals ─── */
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? PROMO_DISCOUNT : 0;
  const totalBeforeShipping = subtotal - discount;
  const freeDelivery = totalBeforeShipping >= FREE_DELIVERY_THRESHOLD;
  const shipping = freeDelivery ? 0 : SHIPPING;
  const total = totalBeforeShipping + shipping;
  const saved = cart.reduce((s, i) => s + (i.originalPrice - i.price) * i.qty, 0) + discount + (freeDelivery ? SHIPPING : 0);

  const progressPct = Math.min(100, (totalBeforeShipping / FREE_DELIVERY_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - totalBeforeShipping);

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
    }
  };

  const handleAddSuggested = (id: number) => {
    setAddedItems((prev) => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans mt-4">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Your Cart <span className="text-gray-400 font-normal text-lg">({cart.length} Items)</span>
        </h1>
        <button className="text-sm text-gray-500 hover:text-amber-600 flex items-center gap-1 transition">
          <span className="text-lg leading-none">‹</span> Continue Shopping
        </button>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">

        {/* ── LEFT COLUMN ── */}
        <div className="space-y-5">

          {/* Free delivery progress */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
                <span className="text-xl">🚚</span>
              </div>
              <p className="text-sm text-gray-600">
                {remaining > 0 ? (
                  <>You&apos;re <span className="font-bold text-gray-800">₹{remaining}</span> away from <span className="text-amber-500 font-bold">FREE DELIVERY!</span></>
                ) : (
                  <>🎉 You&apos;ve unlocked <span className="text-amber-500 font-bold">FREE DELIVERY!</span></>
                )}
              </p>
            </div>
            <div className="relative h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
              {remaining > 0 && (
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full whitespace-nowrap shadow"
                  style={{ left: `${progressPct}%` }}
                >
                  ₹{remaining} to go
                </div>
              )}
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1.5">
              <span>₹{totalBeforeShipping}</span>
              <span>₹{FREE_DELIVERY_THRESHOLD}</span>
            </div>
          </div>

          {/* Cart items */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
            {cart.map((item, idx) => (
              <div key={item.id} className="flex gap-4 p-5 items-start">
                {/* Bottle illustration */}
                <div className="relative w-20 h-24 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                    <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width:768px) 30vw, 120px"
                        className="object-contain p-2 transition-transform duration-300 hover:scale-105"
                    />
                </div>
                {/* <div className="w-16 h-20 shrink-0">
                  <BottleSVG color={item.color} type={idx} />
                </div> */}

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-sm leading-snug">{item.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{item.variant} • {item.tagline}</p>
                  <span className="inline-block mt-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                    {item.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="text-sm font-bold text-gray-800">₹{item.price}</span>
                    <span className="text-xs text-gray-400 line-through">₹{item.originalPrice}</span>
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{item.discount}% OFF</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-end gap-3 shrink-0">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-300 hover:text-red-400 transition"
                    title="Remove"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                  <div className="flex items-center gap-0 border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition text-lg font-light"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-gray-700">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition text-lg font-light"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-base font-bold text-gray-800">₹{item.price * item.qty}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: "🔒", label: "Secure Payments", sub: "100% Protected" },
                { icon: "🔄", label: "Easy Returns", sub: "Hassle-free returns" },
                { icon: "✅", label: "Genuine Products", sub: "100% Authentic" },
                { icon: "💬", label: "24/7 Support", sub: "We're here to help" },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-2">
                  <span className="text-xl shrink-0">{b.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">{b.label}</p>
                    <p className="text-[10px] text-gray-400">{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently Bought Together */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
              Frequently Bought Together
              <span className="flex-1 h-px bg-amber-200" />
            </h2>
            <FrequentlyBought />
          </div>
        </div>

        {/* ── RIGHT COLUMN (Order Summary) ── */}
        <div className="space-y-4 lg:sticky lg:top-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            <h2 className="text-lg font-bold text-gray-800">Order Summary</h2>

            {/* Line items */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({cart.length} Items)</span>
                <span className="font-semibold text-gray-800">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  Discount
                  <span className="text-amber-500">🏷️</span>
                </span>
                <span className="font-semibold text-red-500">- ₹{discount}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  Shipping Charges
                  <span className="w-3.5 h-3.5 rounded-full border border-gray-300 text-[9px] flex items-center justify-center text-gray-400 cursor-help" title="Free above ₹999">ℹ</span>
                </span>
                <span className="flex items-center gap-1.5">
                  {freeDelivery ? (
                    <>
                      <span className="text-gray-400 line-through text-xs">₹{SHIPPING}</span>
                      <span className="font-bold text-green-600">FREE</span>
                    </>
                  ) : (
                    <span className="font-semibold text-gray-800">₹{SHIPPING}</span>
                  )}
                </span>
              </div>
            </div>

            <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center">
              <span className="text-base font-bold text-gray-800">Total</span>
              <span className="text-xl font-bold text-gray-900">₹{total.toLocaleString()}</span>
            </div>

            {saved > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-green-600">
                <span>🏷️</span>
                <span>You Saved <strong>₹{saved}</strong> on this order</span>
              </div>
            )}

            {/* CTA buttons */}
            <button onClick={()=>router.push('/checkout')} className="w-full cursor-pointer bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-100 transition-all active:scale-95 text-sm tracking-wide">
              PROCEED TO CHECKOUT
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <button className="w-full border-2 border-gray-800 text-gray-800 cursor-pointer hover:bg-gray-800 hover:text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all text-sm tracking-wide">
              BUY NOW ⚡
            </button>

            {/* Promo code */}
            <div className="border border-gray-100 rounded-xl overflow-hidden">
              <button
                onClick={() => setPromoOpen(!promoOpen)}
                className="w-full flex items-center justify-between p-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                <span className="flex items-center gap-2">
                  <span>🏷️</span> Apply Promo Code
                </span>
                <span className={`text-gray-400 transition-transform ${promoOpen ? "rotate-180" : ""}`}>▾</span>
              </button>

              {promoOpen && (
                <div className="p-3 border-t border-gray-100 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Enter promo code"
                      className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-700 placeholder-gray-300"
                    />
                    <button
                      onClick={applyPromo}
                      className="bg-gray-900 hover:bg-gray-700 text-white text-xs font-bold px-4 rounded-lg transition"
                    >
                      APPLY
                    </button>
                  </div>
                  {promoApplied && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-green-600 font-semibold">
                        🏷️ <span className="bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">{PROMO_CODE}</span> Applied
                      </span>
                      <button
                        onClick={() => { setPromoApplied(false); setPromoInput(""); }}
                        className="text-gray-400 hover:text-red-400 font-semibold transition"
                      >
                        REMOVE
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Free delivery unlocked badge */}
            {freeDelivery && (
              <div className="bg-green-50 border border-green-100 rounded-xl p-3 flex items-start gap-2">
                <span className="text-green-500 mt-0.5">🏷️</span>
                <div className="text-xs text-gray-600">
                  <span className="text-green-600 font-bold">Yay! You unlocked FREE DELIVERY</span>
                  <br />
                  You saved ₹{SHIPPING} on shipping
                </div>
              </div>
            )}
          </div>

          {/* We Accept */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
            <p className="text-sm font-semibold text-gray-700">We Accept</p>
            <div className="flex flex-wrap gap-2 items-center">
              {[
                { label: "VISA", bg: "bg-blue-600", text: "text-white", w: "w-12" },
                { label: "MC", bg: "bg-red-500", text: "text-white", w: "w-10" },
                { label: "UPI", bg: "bg-purple-600", text: "text-white", w: "w-10" },
                { label: "Paytm", bg: "bg-blue-400", text: "text-white", w: "w-12" },
                { label: "RuPay", bg: "bg-green-600", text: "text-white", w: "w-12" },
              ].map((p) => (
                <div key={p.label} className={`${p.w} h-7 ${p.bg} ${p.text} rounded flex items-center justify-center text-[10px] font-bold shadow-sm`}>
                  {p.label}
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex -space-x-2">
                {["bg-amber-400", "bg-amber-500", "bg-amber-600"].map((c, i) => (
                  <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-white`} />
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-700">Trusted by</p>
                <p className="text-xs text-gray-400">50,000+ Customers</p>
              </div>
              <div className="ml-auto text-right">
                <div className="flex items-center gap-1 justify-end">
                  <span className="text-amber-400 text-xs">★★★★★</span>
                </div>
                <p className="text-sm font-bold text-gray-800">4.9/5</p>
                <p className="text-[10px] text-gray-400">Based on 2.3K+ reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}