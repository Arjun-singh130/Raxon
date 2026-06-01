"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Address {
  id: string;
  label: string;
  tag?: string;
  name: string;
  line1: string;
  line2: string;
  phone: string;
}

interface CartItem {
  id: string;
  name: string;
  variant: string;
  qty: number;
  price: number;
  emoji: string;
}

// ─── Static data ──────────────────────────────────────────────────────────────
const ADDRESSES: Address[] = [
  {
    id: "home",
    label: "Home",
    tag: "Default",
    name: "Rahul Mehta",
    line1: "123, Clean Street, Andheri West,",
    line2: "Mumbai - 400058, Maharashtra",
    phone: "+91 12345 67890",
  },
  {
    id: "office",
    label: "Office",
    name: "Raxon Clean Pvt. Ltd.,",
    line1: "MIDC, Andheri East,",
    line2: "Mumbai - 400093",
    phone: "+91 98765 43210",
  },
];

const CART_ITEMS: CartItem[] = [
  { id: "1", name: "Premium Floor Cleaner", variant: "1L • Lemon Fresh", qty: 1, price: 499, emoji: "🍋" },
  { id: "2", name: "Kitchen Degreaser Spray", variant: "500ml • Tough on Grease", qty: 1, price: 399, emoji: "🧴" },
  { id: "3", name: "Bathroom Cleaner", variant: "500ml • Kills 99.9% Germs", qty: 1, price: 349, emoji: "🚿" },
];

const STEPS = ["Cart", "Address", "Delivery", "Payment", "Review"];

const COUPON_CODE = "RAXON10";
const COUPON_DISCOUNT = 249;
const SHIPPING_STANDARD = 60;

// ─── Sub-components ───────────────────────────────────────────────────────────

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8 overflow-x-auto pb-2">
      {STEPS.map((step, i) => {
        const idx = i + 1;
        const done = idx < current;
        const active = idx === current;
        return (
          <div key={step} className="flex  items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all
                  ${done ? "bg-amber-500 border-amber-500 text-white" : ""}
                  ${active ? "bg-white border-amber-500 text-amber-600 shadow-md shadow-amber-100" : ""}
                  ${!done && !active ? "bg-white border-gray-300 text-gray-400" : ""}
                `}
              >
                {done ? "✓" : idx}
              </div>
              <span
                className={`text-xs mt-1 font-medium whitespace-nowrap
                  ${active ? "text-amber-600" : done ? "text-amber-500" : "text-gray-400"}`}
              >
                {step}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`h-0.5 w-8 sm:w-24 mx-1 mb-4 rounded transition-all
                  ${idx < current ? "bg-amber-500" : "bg-gray-200"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function AddressCard({
  addr,
  selected,
  onSelect,
  onDelete,
}: {
  addr: Address;
  selected: boolean;
  onSelect: () => void;
  onDelete?: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      className={`relative rounded-xl border-2 p-4 cursor-pointer transition-all
        ${selected ? "border-amber-500 bg-amber-50/60" : "border-gray-200 bg-white hover:border-amber-300"}`}
    >
      <div className="flex items-center gap-2 mb-1">
        <div
          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center
            ${selected ? "border-amber-500" : "border-gray-400"}`}
        >
          {selected && <div className="w-2 h-2 rounded-full bg-amber-500" />}
        </div>
        <span className="font-semibold text-gray-800 text-sm">{addr.label}</span>
        {addr.tag && (
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
            {addr.tag}
          </span>
        )}
        <div className="ml-auto flex gap-2">
          <button
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 hover:text-amber-500 transition-colors"
            title="Edit"
          >
            ✏️
          </button>
          {onDelete && (
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="text-gray-400 hover:text-red-400 transition-colors"
              title="Delete"
            >
              🗑️
            </button>
          )}
        </div>
      </div>
      <div className="pl-6 text-sm text-gray-600 space-y-0.5">
        <p className="font-medium text-gray-800">{addr.name}</p>
        <p>{addr.line1}</p>
        <p>{addr.line2}</p>
        <p className="text-gray-500">{addr.phone}</p>
      </div>
    </div>
  );
}

function AddressPanel({
  addresses,
  selected,
  onSelect,
  onDelete,
  instructions,
  setInstructions,
}: {
  addresses: Address[];
  selected: string;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  instructions: string;
  setInstructions: (v: string) => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [newAddr, setNewAddr] = useState({ label: "", name: "", line1: "", line2: "", phone: "" });

  return (
    <div className="space-y-3">
      {addresses.map((addr) => (
        <AddressCard
          key={addr.id}
          addr={addr}
          selected={selected === addr.id}
          onSelect={() => onSelect(addr.id)}
          onDelete={addr.id !== "home" ? () => onDelete(addr.id) : undefined}
        />
      ))}

      {/* Add new address */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full border-2 border-dashed border-gray-300 rounded-xl py-3 text-sm text-gray-500 hover:border-amber-400 hover:text-amber-600 transition-all font-medium"
        >
          + Add New Address
        </button>
      ) : (
        <div className="border-2 border-amber-300 rounded-xl p-4 space-y-3 bg-amber-50/40">
          <p className="font-semibold text-gray-800 text-sm">New Address</p>
          {(["label", "name", "line1", "line2", "phone"] as const).map((field) => (
            <input
              key={field}
              placeholder={field === "label" ? "Label (e.g. Home, Work)" : field === "line1" ? "Address Line 1" : field === "line2" ? "City, State - PIN" : field === "name" ? "Full Name" : "Phone Number"}
              value={newAddr[field]}
              onChange={(e) => setNewAddr((p) => ({ ...p, [field]: e.target.value }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          ))}
          <div className="flex gap-2">
            <button
              onClick={() => {
                if (newAddr.name && newAddr.line1) {
                  addresses.push({ id: Date.now().toString(), ...newAddr });
                  setShowForm(false);
                  setNewAddr({ label: "", name: "", line1: "", line2: "", phone: "" });
                }
              }}
              className="flex-1 bg-amber-500 text-white rounded-lg py-2 text-sm font-semibold hover:bg-amber-600 transition-colors"
            >
              Save Address
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 border border-gray-300 rounded-lg py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Delivery instructions */}
      <div className="mt-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Delivery Instructions <span className="text-gray-400 font-normal">(Optional)</span>
        </label>
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder="E.g. Leave at the door, Call before delivery..."
          rows={2}
          className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
        />
      </div>
    </div>
  );
}

type DeliveryType = "standard" | "express" | "sameday";

function DeliveryPanel({
  delivery,
  setDelivery,
}: {
  delivery: DeliveryType;
  setDelivery: (d: DeliveryType) => void;
}) {
  const options: { id: DeliveryType; icon: string; label: string; sub: string; price: number | null }[] = [
    { id: "standard", icon: "📦", label: "Standard Delivery", sub: "2-3 Business Days", price: null },
    { id: "express", icon: "⚡", label: "Express Delivery", sub: "Next Day Delivery", price: 69 },
    { id: "sameday", icon: "🏎️", label: "Same Day Delivery", sub: "Within 4-6 Hours", price: 149 },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {options.map((o) => (
          <button
            key={o.id}
            onClick={() => setDelivery(o.id)}
            className={`border-2 rounded-xl p-3 text-center transition-all
              ${delivery === o.id ? "border-amber-500 bg-amber-50" : "border-gray-200 bg-white hover:border-amber-300"}`}
          >
            {delivery === o.id && (
              <div className="flex justify-end mb-1">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center">✓</span>
              </div>
            )}
            <div className="text-2xl mb-1">{o.icon}</div>
            <p className="text-sm font-semibold text-gray-800">{o.label}</p>
            <p className="text-xs text-gray-500">{o.sub}</p>
            <p className={`text-sm font-bold mt-1 ${o.price === null ? "text-green-600" : "text-gray-800"}`}>
              {o.price === null ? "FREE" : `₹${o.price}`}
            </p>
          </button>
        ))}
      </div>
      {delivery === "standard" && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-sm text-green-700 font-medium">
          🎉 Great! You've unlocked <strong>FREE Delivery</strong>. You are saving ₹60
        </div>
      )}
    </div>
  );
}

type PaymentType = "upi" | "card" | "netbanking" | "cod";

function PaymentPanel({
  payment,
  setPayment,
  coupon,
  setCoupon,
  couponApplied,
  setCouponApplied,
}: {
  payment: PaymentType;
  setPayment: (p: PaymentType) => void;
  coupon: string;
  setCoupon: (v: string) => void;
  couponApplied: boolean;
  setCouponApplied: (v: boolean) => void;
}) {
  const methods: { id: PaymentType; label: string; logos: string[] }[] = [
    { id: "upi", label: "UPI / QR Code", logos: ["GPay", "PhonePe", "Paytm"] },
    { id: "card", label: "Credit / Debit Card", logos: ["VISA", "MC", "RuPay"] },
    { id: "netbanking", label: "Net Banking", logos: ["SBI", "HDFC", "ICICI", "Axis"] },
    { id: "cod", label: "Cash on Delivery (COD)", logos: ["Available for orders below ₹5,000"] },
  ];

  const [couponError, setCouponError] = useState("");

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === COUPON_CODE) {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code");
    }
  }

  return (
    <div className="space-y-3">
      {methods.map((m) => (
        <div
          key={m.id}
          onClick={() => setPayment(m.id)}
          className={`flex items-center gap-3 border-2 rounded-xl px-4 py-3 cursor-pointer transition-all
            ${payment === m.id ? "border-amber-500 bg-amber-50" : "border-gray-200 bg-white hover:border-amber-300"}`}
        >
          <div
            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0
              ${payment === m.id ? "border-amber-500" : "border-gray-400"}`}
          >
            {payment === m.id && <div className="w-2 h-2 rounded-full bg-amber-500" />}
          </div>
          <span className="text-sm font-medium text-gray-800 flex-1">{m.label}</span>
          <div className="flex gap-1 flex-wrap justify-end">
            {m.logos.map((logo) => (
              <span key={logo} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
                {logo}
              </span>
            ))}
          </div>
        </div>
      ))}

      {/* Card form */}
      {payment === "card" && (
        <div className="border border-amber-200 rounded-xl p-4 space-y-3 bg-amber-50/30">
          <input placeholder="Card Number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
          <div className="flex gap-3">
            <input placeholder="MM / YY" className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
            <input placeholder="CVV" className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
          </div>
          <input placeholder="Name on Card" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
      )}

      {/* Coupon */}
      <div className="border border-amber-200 rounded-xl p-4 bg-amber-50/40">
        <p className="text-sm font-semibold text-gray-700 mb-2">🎁 Apply Coupon & Save More!</p>
        {couponApplied ? (
          <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            <span className="text-sm text-green-700 font-medium">
              <strong>{COUPON_CODE}</strong> Applied — You saved ₹{COUPON_DISCOUNT}!
            </span>
            <button onClick={() => { setCouponApplied(false); setCoupon(""); }} className="text-red-500 text-xs font-semibold hover:underline">
              Remove
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              value={coupon}
              onChange={(e) => { setCoupon(e.target.value); setCouponError(""); }}
              placeholder="Enter coupon code"
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 uppercase"
            />
            <button
              onClick={applyCoupon}
              className="bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-amber-600 transition-colors"
            >
              Apply
            </button>
          </div>
        )}
        {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
      </div>
    </div>
  );
}

function ReviewPanel({
  items,
  selectedAddress,
  delivery,
  payment,
}: {
  items: CartItem[];
  selectedAddress: Address | undefined;
  delivery: DeliveryType;
  payment: PaymentType;
}) {
  const deliveryLabel = { standard: "Standard (2-3 Days)", express: "Express (Next Day)", sameday: "Same Day (4-6 Hours)" }[delivery];
  const paymentLabel = { upi: "UPI / QR Code", card: "Credit / Debit Card", netbanking: "Net Banking", cod: "Cash on Delivery" }[payment];

  return (
    <div className="space-y-4">
      {/* Address */}
      <div className="border border-gray-200 rounded-xl p-4">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Delivery Address</p>
        {selectedAddress ? (
          <div className="text-sm text-gray-700">
            <p className="font-semibold">{selectedAddress.name}</p>
            <p>{selectedAddress.line1} {selectedAddress.line2}</p>
            <p>{selectedAddress.phone}</p>
          </div>
        ) : <p className="text-sm text-red-500">No address selected</p>}
      </div>
      {/* Delivery */}
      <div className="border border-gray-200 rounded-xl p-4">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Delivery Option</p>
        <p className="text-sm text-gray-800 font-medium">{deliveryLabel}</p>
      </div>
      {/* Payment */}
      <div className="border border-gray-200 rounded-xl p-4">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Payment Method</p>
        <p className="text-sm text-gray-800 font-medium">{paymentLabel}</p>
      </div>
      {/* Items */}
      <div className="border border-gray-200 rounded-xl p-4">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Order Items</p>
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <span className="text-2xl">{item.emoji}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">{item.variant} · Qty: {item.qty}</p>
              </div>
              <p className="text-sm font-semibold text-gray-800">₹{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrderSummary({
  items,
  couponApplied,
  deliveryCost,
  step,
  onProceed,
}: {
  items: CartItem[];
  couponApplied: boolean;
  deliveryCost: number;
  step: number;
  onProceed: () => void;
}) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = couponApplied ? COUPON_DISCOUNT : 0;
  const total = subtotal - discount + deliveryCost;
  const totalSavings = discount + (deliveryCost === 0 ? SHIPPING_STANDARD : 0);

  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <span className="font-bold text-gray-800">Order Summary ({items.length} Items)</span>
        <button className="text-sm text-amber-600 font-medium hover:underline">Edit Cart</button>
      </div>

      {/* Items */}
      <div className="px-4 space-y-3 pb-3 border-b border-gray-100">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl shrink-0">
              {item.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
              <p className="text-xs text-gray-500">{item.variant}</p>
              <p className="text-xs text-gray-500">Qty: {item.qty}</p>
            </div>
            <p className="text-sm font-semibold text-gray-800">₹{item.price}</p>
          </div>
        ))}
      </div>

      {/* Breakdown */}
      <div className="px-4 py-3 space-y-2 border-b border-gray-100 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({items.length} Items)</span>
          <span>₹{subtotal}</span>
        </div>
        {couponApplied && (
          <div className="flex justify-between text-green-600 font-medium">
            <span>Discount ({COUPON_CODE})</span>
            <span>-₹{COUPON_DISCOUNT}</span>
          </div>
        )}
        <div className="flex justify-between text-gray-600">
          <span>Shipping Charges</span>
          {deliveryCost === 0 ? (
            <span>
              <span className="line-through text-gray-400 mr-1">₹{SHIPPING_STANDARD}</span>
              <span className="text-green-600 font-semibold">FREE</span>
            </span>
          ) : (
            <span>₹{deliveryCost}</span>
          )}
        </div>
      </div>

      {/* Total */}
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex justify-between font-bold text-gray-900 text-base">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      {/* Savings banner */}
      {totalSavings > 0 && (
        <div
          className="px-4 py-2 bg-green-50 flex items-center justify-between cursor-pointer"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="text-sm text-green-700 font-medium">
            🎉 You Saved ₹{totalSavings} on this order
          </span>
          <span className="text-green-600 text-xs">{expanded ? "▲" : "▼"}</span>
        </div>
      )}

      {/* CTA */}
      <div className="px-4 py-4">
        <button
          onClick={onProceed}
          className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white font-bold rounded-xl py-3 text-base transition-all shadow-md shadow-amber-200 flex items-center justify-center gap-2"
        >
          {step < 5 ? (
            <>Proceed →</>
          ) : (
            <>🔒 PAY ₹{total} →</>
          )}
        </button>
        <p className="text-center text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
          🔒 100% Secure Payments
        </p>
      </div>

      {/* Trust badges */}
      <div className="px-4 pb-4 flex items-center justify-around text-xs text-gray-500">
        <span className="flex items-center gap-1">🛡️ Secure</span>
        <span className="flex items-center gap-1">↩️ Easy Returns</span>
        <span className="flex items-center gap-1">💬 24/7 Support</span>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Checkout() {
  const [step, setStep] = useState(2);
  const [addresses, setAddresses] = useState<Address[]>(ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState("home");
  const [instructions, setInstructions] = useState("");
  const [delivery, setDelivery] = useState<DeliveryType>("standard");
  const [payment, setPayment] = useState<PaymentType>("upi");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const deliveryCost = delivery === "standard" ? 0 : delivery === "express" ? 69 : 149;

  function handleProceed() {
    if (step < 5) setStep((s) => s + 1);
    else setOrderPlaced(true);
  }

  function handleDelete(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    if (selectedAddress === id) setSelectedAddress(addresses[0]?.id ?? "");
  }

  const tabLabels: Record<number, string> = {
    2: "Delivery Address",
    3: "Delivery Options",
    4: "Payment Methods",
    5: "Review Order",
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-500 mb-6">Thank you for choosing Raxon Clean. Your order will arrive in 2-3 business days.</p>
          <button
            onClick={() => { setStep(2); setOrderPlaced(false); }}
            className="bg-amber-500 text-white font-bold rounded-xl px-8 py-3 hover:bg-amber-600 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Step indicator */}
        <StepIndicator current={step} />

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left / main panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Tab navigation (steps 2-5) */}
            <div className="flex gap-1 bg-white rounded-2xl p-1.5 border border-gray-200 shadow-sm overflow-x-auto">
              {([2, 3, 4, 5] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStep(s)}
                  className={`flex-1 whitespace-nowrap py-2 px-3 rounded-xl text-sm font-semibold transition-all
                    ${step === s ? "bg-amber-500 text-white shadow-sm" : "text-gray-500 hover:text-amber-600"}`}
                >
                  {tabLabels[s]}
                </button>
              ))}
            </div>

            {/* Panel card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <h2 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                {step === 2 && "📍"}
                {step === 3 && "🚚"}
                {step === 4 && "💳"}
                {step === 5 && "✅"}
                {tabLabels[step]}
              </h2>

              {step === 2 && (
                <AddressPanel
                  addresses={addresses}
                  selected={selectedAddress}
                  onSelect={setSelectedAddress}
                  onDelete={handleDelete}
                  instructions={instructions}
                  setInstructions={setInstructions}
                />
              )}
              {step === 3 && (
                <DeliveryPanel delivery={delivery} setDelivery={setDelivery} />
              )}
              {step === 4 && (
                <PaymentPanel
                  payment={payment}
                  setPayment={setPayment}
                  coupon={coupon}
                  setCoupon={setCoupon}
                  couponApplied={couponApplied}
                  setCouponApplied={setCouponApplied}
                />
              )}
              {step === 5 && (
                <ReviewPanel
                  items={CART_ITEMS}
                  selectedAddress={addresses.find((a) => a.id === selectedAddress)}
                  delivery={delivery}
                  payment={payment}
                />
              )}
            </div>

            {/* Navigation buttons */}
            <div className="flex gap-3">
              {step > 2 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 rounded-xl py-3 font-semibold text-sm hover:border-amber-400 hover:text-amber-600 transition-all"
                >
                  ← Back
                </button>
              )}
              <button
                onClick={handleProceed}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl py-3 text-sm transition-all shadow-md shadow-amber-200 active:scale-[0.98]"
              >
                {step < 5 ? "Continue →" : "Place Order 🎉"}
              </button>
            </div>
          </div>

          {/* Right — order summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <OrderSummary
                items={CART_ITEMS}
                couponApplied={couponApplied}
                deliveryCost={deliveryCost}
                step={step}
                onProceed={handleProceed}
              />
            </div>
          </div>
        </div>

        {/* Footer trust bar */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white rounded-2xl border border-gray-200 p-5">
          {[
            { icon: "🔒", title: "100% Secure Payments", sub: "Your information is safe and encrypted" },
            { icon: "🚚", title: "Free Delivery on ₹999+", sub: "Fast & reliable delivery" },
            { icon: "↩️", title: "Easy Returns", sub: "Within 7 Days, Hassle-free" },
            { icon: "🏆", title: "100% Satisfaction", sub: "50,000+ happy customers" },
          ].map((b) => (
            <div key={b.title} className="flex items-start gap-3">
              <span className="text-2xl">{b.icon}</span>
              <div>
                <p className="text-xs font-bold text-gray-800">{b.title}</p>
                <p className="text-xs text-gray-500">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}