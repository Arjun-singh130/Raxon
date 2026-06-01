"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Order {
  id: string; items: number; date: string; amount: number;
  status: "Delivered" | "Shipped" | "Processing" | "Cancelled";
}
interface Address {
  id: string; label: string; name: string; line1: string; line2?: string;
  city: string; state: string; pin: string; phone: string; isDefault: boolean;
}
interface PaymentMethod {
  id: string; type: "visa" | "mastercard" | "upi" | "cod";
  last4?: string; expiry?: string; upiId?: string; label: string;
}
interface Subscription { id: string; name: string; frequency: string; nextDate: string; price: number; status: "Active" | "Paused"; }
interface WishlistItem { id: string; name: string; variant: string; price: number; originalPrice: number; image: string; inStock: boolean; }
interface Review { id: string; product: string; rating: number; date: string; comment: string; helpful: number; }
interface RecentlyViewed { id: string; name: string; price: number; image: string; }
interface SupportTicket { id: string; subject: string; status: "Open" | "Resolved" | "Pending"; date: string; lastReply: string; }

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ORDERS: Order[] = [
  { id: "RC12456", items: 3, date: "May 12, 2024", amount: 998, status: "Delivered" },
  { id: "RC12422", items: 2, date: "Apr 28, 2024", amount: 598, status: "Delivered" },
  { id: "RC12310", items: 1, date: "Apr 10, 2024", amount: 349, status: "Shipped" },
  { id: "RC12205", items: 4, date: "Mar 25, 2024", amount: 1247, status: "Processing" },
  { id: "RC12098", items: 2, date: "Mar 10, 2024", amount: 699, status: "Cancelled" },
];

const ADDRESSES: Address[] = [
  { id: "a1", label: "Home", name: "Rahul Mehta", line1: "123, Clean Street, Andheri West", city: "Mumbai", state: "Maharashtra", pin: "400053", phone: "+91 98765 43210", isDefault: true },
  { id: "a2", label: "Office", name: "Rahul Mehta", line1: "456, Business Park, BKC", line2: "Tower B, Floor 12", city: "Mumbai", state: "Maharashtra", pin: "400051", phone: "+91 98765 43210", isDefault: false },
];

const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "pm1", type: "visa", last4: "4242", expiry: "12/27", label: "Visa •••• 4242" },
  { id: "pm2", type: "mastercard", last4: "7865", expiry: "09/28", label: "Mastercard •••• 7865" },
  { id: "pm3", type: "upi", upiId: "rahul@upi", label: "rahul@upi" },
];

const SUBSCRIPTIONS: Subscription[] = [
  { id: "s1", name: "Floor Cleaner 2L", frequency: "Monthly", nextDate: "Jun 12, 2024", price: 299, status: "Active" },
  { id: "s2", name: "Dish Wash Gel 500ml", frequency: "Bi-Weekly", nextDate: "Jun 5, 2024", price: 149, status: "Paused" },
];

const WISHLIST: WishlistItem[] = [
  { id: "w1", name: "Raxon Toilet Cleaner", variant: "Rose 500ml", price: 199, originalPrice: 249, image: "🧴", inStock: true },
  { id: "w2", name: "Raxon Fabric Softener", variant: "Jasmine 1L", price: 349, originalPrice: 399, image: "🫧", inStock: true },
  { id: "w3", name: "Raxon Glass Cleaner", variant: "Crystal 750ml", price: 179, originalPrice: 229, image: "🪟", inStock: false },
];

const REVIEWS: Review[] = [
  { id: "r1", product: "Raxon Floor Cleaner 2L", rating: 5, date: "May 14, 2024", comment: "Amazing product! My floors have never been cleaner. The lavender fragrance is long-lasting.", helpful: 12 },
  { id: "r2", product: "Raxon Dish Wash Gel", rating: 4, date: "Apr 30, 2024", comment: "Works really well on grease. Lemon scent is refreshing. Would love a bigger pack.", helpful: 7 },
];

const RECENTLY_VIEWED: RecentlyViewed[] = [
  { id: "rv1", name: "Multi-Surface Spray", price: 249, image: "🧹" },
  { id: "rv2", name: "Bathroom Cleaner", price: 189, image: "🚿" },
  { id: "rv3", name: "Kitchen Degreaser", price: 219, image: "🍳" },
  { id: "rv4", name: "Air Freshener Set", price: 399, image: "🌸" },
];

const TICKETS: SupportTicket[] = [
  { id: "T-1042", subject: "Order RC12310 – package delayed", status: "Open", date: "Apr 12, 2024", lastReply: "We're looking into it." },
  { id: "T-0987", subject: "Wrong item received in RC12205", status: "Resolved", date: "Mar 27, 2024", lastReply: "Replacement dispatched." },
];

// ─── Nav Items ────────────────────────────────────────────────────────────────
type TabId =
  | "dashboard" | "orders" | "subscriptions" | "wishlist"
  | "addresses" | "payments" | "rewards" | "refer"
  | "reviews" | "recentlyViewed" | "settings" | "notifications" | "support";

const NAV_ITEMS: { id: TabId; label: string; icon: string; badge?: number }[] = [
  { id: "dashboard",       label: "My Dashboard",           icon: "🏠" },
  { id: "orders",          label: "My Orders",              icon: "📦", badge: 3 },
  { id: "subscriptions",   label: "My Subscriptions",       icon: "🔄" },
  { id: "wishlist",        label: "Wishlist",               icon: "❤️" },
  { id: "addresses",       label: "My Addresses",           icon: "📍" },
  { id: "payments",        label: "Payment Methods",        icon: "💳" },
  { id: "rewards",         label: "Raxon Rewards",          icon: "⭐", badge: 360 },
  { id: "refer",           label: "Refer & Earn",           icon: "🎁" },
  { id: "reviews",         label: "My Reviews",             icon: "✍️" },
  { id: "recentlyViewed",  label: "Recently Viewed",        icon: "👁️" },
  { id: "settings",        label: "Account Settings",       icon: "⚙️" },
  { id: "notifications",   label: "Notification Preferences", icon: "🔔" },
  { id: "support",         label: "Support Tickets",        icon: "🎧" },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Delivered: "bg-green-500/15 text-green-400 border-green-500/30",
    Shipped:   "bg-blue-500/15 text-blue-400 border-blue-500/30",
    Processing:"bg-amber-500/15 text-amber-400 border-amber-500/30",
    Cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
    Active:    "bg-green-500/15 text-green-400 border-green-500/30",
    Paused:    "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
    Open:      "bg-amber-500/15 text-amber-400 border-amber-500/30",
    Resolved:  "bg-green-500/15 text-green-400 border-green-500/30",
    Pending:   "bg-blue-500/15 text-blue-400 border-blue-500/30",
  };
  return (
    <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${map[status] ?? "bg-zinc-800 text-zinc-400"}`}>
      {status}
    </span>
  );
}

function Stars({ n }: { n: number }) {
  return <span className="text-amber-400 text-sm">{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;
}

// ─── Card Icon ────────────────────────────────────────────────────────────────
function CardIcon({ type }: { type: PaymentMethod["type"] }) {
  if (type === "visa") return <span className="font-black text-[10px] tracking-wider bg-blue-700 text-white px-1.5 py-0.5 rounded">VISA</span>;
  if (type === "mastercard") return <span className="flex items-center gap-0.5"><span className="w-4 h-4 rounded-full bg-red-500 inline-block" /><span className="w-4 h-4 rounded-full bg-yellow-400 -ml-2 inline-block" /></span>;
  if (type === "upi") return <span className="text-purple-400 font-black text-xs">UPI</span>;
  return <span className="text-xs">💵</span>;
}

// ─── Address Form ─────────────────────────────────────────────────────────────
function AddressForm({ initial, onSave, onCancel }: { initial?: Partial<Address>; onSave: (a: Address) => void; onCancel: () => void }) {
  const [f, setF] = useState({ label: "Home", name: "", line1: "", line2: "", city: "", state: "", pin: "", phone: "", ...initial });
  const inp = (key: keyof typeof f, ph: string, span?: string) => (
    <div className={span}>
      <label className="text-xs text-zinc-500 mb-1 block capitalize">{key === "line1" ? "Address Line 1" : key === "line2" ? "Address Line 2" : key}</label>
      <input value={f[key] as string} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))} placeholder={ph}
        className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-500 focus:outline-none transition-colors" />
    </div>
  );
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 space-y-4 mt-4">
      <p className="text-amber-400 font-bold text-sm">{initial?.id ? "Edit Address" : "Add New Address"}</p>
      <div className="flex gap-2">{["Home","Office","Other"].map(l => (
        <button key={l} onClick={() => setF(p => ({ ...p, label: l }))}
          className={`text-xs px-3 py-1.5 rounded-full border transition-all ${f.label === l ? "border-amber-500 bg-amber-500/10 text-amber-400" : "border-zinc-700 text-zinc-500 hover:border-zinc-500"}`}>{l}</button>
      ))}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {inp("name", "Full Name", "sm:col-span-2")}
        {inp("line1", "Address Line 1", "sm:col-span-2")}
        {inp("line2", "Apt / Floor (optional)", "sm:col-span-2")}
        {inp("city", "City")} {inp("state", "State")}
        {inp("pin", "PIN Code")} {inp("phone", "+91 XXXXX XXXXX")}
      </div>
      <div className="flex gap-2 pt-1">
        <button onClick={() => onSave({ ...f, id: initial?.id ?? `a${Date.now()}`, isDefault: false })}
          className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm py-2.5 rounded-xl transition-colors">Save</button>
        <button onClick={onCancel} className="px-5 border border-zinc-700 text-zinc-400 text-sm rounded-xl hover:border-zinc-500 transition-colors">Cancel</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// TAB PANELS
// ═══════════════════════════════════════════════════════

function Dashboard({ setTab }: { setTab: (t: TabId) => void }) {
  const stats = [
    { label: "Total Orders", value: "24", icon: "📦" },
    { label: "Total Spent", value: "₹24,560", icon: "💰" },
    { label: "Reward Points", value: "360", icon: "⭐" },
    { label: "Member Since", value: "Jan 2024", icon: "📅" },
  ];
  const shortcuts = [
    { label: "Easy Returns", sub: "Hassle-free returns", icon: "↩️", tab: "orders" as TabId },
    { label: "Subscriptions", sub: "Manage your plans", icon: "🔄", tab: "subscriptions" as TabId },
    { label: "Refer & Earn", sub: "Invite & earn rewards", icon: "🎁", tab: "refer" as TabId },
    { label: "Reward Store", sub: "Redeem your points", icon: "🏆", tab: "rewards" as TabId },
    { label: "Support Center", sub: "We're here to help", icon: "🎧", tab: "support" as TabId },
  ];
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-zinc-800 border-2 border-amber-500 rounded-full flex items-center justify-center text-2xl font-black text-amber-400">R</div>
          <div>
            <p className="text-amber-500 text-sm font-semibold">Welcome back,</p>
            <h2 className="text-white font-black text-2xl">Rahul Mehta</h2>
            <p className="text-zinc-500 text-xs mt-0.5">Clean Home. Better Life.</p>
          </div>
        </div>
        {/* Gold Club Card */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-amber-500/40 rounded-2xl p-4 min-w-[220px]">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2"><span className="text-amber-400">👑</span><span className="text-white text-sm font-bold">Raxon Club Member</span></div>
            <span className="text-[10px] font-black bg-amber-500 text-black px-2 py-0.5 rounded">GOLD</span>
          </div>
          <p className="text-zinc-400 text-xs mb-2">You are saving more with Raxon Club!</p>
          <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-1">
            <div className="bg-gradient-to-r from-amber-500 to-amber-300 h-1.5 rounded-full" style={{ width: "62%" }} />
          </div>
          <p className="text-zinc-500 text-[11px]">Spend ₹4,440 more to reach Platinum</p>
          <button className="mt-2 w-full bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-xs font-bold py-1.5 rounded-lg transition-colors">VIEW BENEFITS</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map(s => (
          <div key={s.label} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="text-white font-black text-xl">{s.value}</p>
            <p className="text-zinc-500 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {shortcuts.map(s => (
          <button key={s.label} onClick={() => setTab(s.tab)}
            className="bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 rounded-2xl p-4 text-center transition-all hover:bg-zinc-900/80 group">
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{s.icon}</div>
            <p className="text-white text-xs font-semibold">{s.label}</p>
            <p className="text-zinc-600 text-[10px] mt-0.5">{s.sub}</p>
          </button>
        ))}
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-bold">Recent Orders</h3>
          <button onClick={() => setTab("orders")} className="text-amber-500 text-xs hover:text-amber-400 transition-colors">View All Orders →</button>
        </div>
        <div className="space-y-2">
          {ORDERS.slice(0, 4).map(o => (
            <div key={o.id} className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl p-3">
              <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-xl flex-shrink-0">🧴</div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold">Order #{o.id}</p>
                <p className="text-zinc-500 text-xs">{o.items} item{o.items > 1 ? "s" : ""} · {o.date}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-white font-bold text-sm">₹{o.amount}</span>
                <StatusBadge status={o.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Default Address + Payment in a grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold text-sm">Default Address</h3>
            <button onClick={() => setTab("addresses")} className="text-amber-500 text-xs">Edit</button>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-center justify-center text-sm flex-shrink-0">🏠</div>
            <div>
              <p className="text-amber-500 text-xs font-bold">Home (Default)</p>
              <p className="text-white text-sm font-semibold">Rahul Mehta</p>
              <p className="text-zinc-500 text-xs mt-0.5">123, Clean Street, Andheri West,<br/>Mumbai, Maharashtra – 400053</p>
              <p className="text-zinc-600 text-xs mt-1">+91 98765 43210</p>
            </div>
          </div>
          <button onClick={() => setTab("addresses")} className="mt-3 text-amber-500 text-xs hover:text-amber-400">View All Addresses →</button>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-bold text-sm">Payment Methods</h3>
            <button onClick={() => setTab("payments")} className="text-amber-500 text-xs">Manage</button>
          </div>
          <div className="space-y-2">
            {PAYMENT_METHODS.slice(0, 2).map(pm => (
              <div key={pm.id} className="flex items-center gap-3 bg-zinc-800 rounded-lg p-2.5">
                <CardIcon type={pm.type} />
                <span className="text-zinc-300 text-sm flex-1">{pm.label}</span>
                {pm.expiry && <span className="text-zinc-600 text-xs">Exp {pm.expiry}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Orders() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Delivered", "Shipped", "Processing", "Cancelled"];
  const filtered = filter === "All" ? ORDERS : ORDERS.filter(o => o.status === filter);
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 flex-wrap">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${filter === f ? "border-amber-500 bg-amber-500/10 text-amber-400" : "border-zinc-700 text-zinc-500 hover:border-zinc-500"}`}>{f}</button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map(o => (
          <div key={o.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🧴</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-white font-bold text-sm">Order #{o.id}</p>
                <StatusBadge status={o.status} />
              </div>
              <p className="text-zinc-500 text-xs mt-1">{o.items} item{o.items > 1 ? "s" : ""} · {o.date}</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="text-white font-black text-lg">₹{o.amount}</span>
              <button className="text-xs bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 px-3 py-1.5 rounded-lg transition-colors">View Details</button>
              {o.status === "Delivered" && <button className="text-xs bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 px-3 py-1.5 rounded-lg transition-colors">Reorder</button>}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center py-16 text-zinc-600"><p className="text-4xl mb-3">📭</p><p>No {filter.toLowerCase()} orders</p></div>}
      </div>
    </div>
  );
}

function Subscriptions() {
  const [subs, setSubs] = useState(SUBSCRIPTIONS);
  const toggle = (id: string) => setSubs(s => s.map(x => x.id === id ? { ...x, status: x.status === "Active" ? "Paused" : "Active" } : x));
  return (
    <div className="space-y-4">
      {subs.map(s => (
        <div key={s.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-2xl">🧴</div>
              <div>
                <p className="text-white font-bold text-sm">{s.name}</p>
                <p className="text-zinc-500 text-xs">{s.frequency} · Next: {s.nextDate}</p>
                <p className="text-amber-400 text-sm font-bold mt-1">₹{s.price}/cycle</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <StatusBadge status={s.status} />
              <button onClick={() => toggle(s.id)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${s.status === "Active" ? "border-zinc-700 text-zinc-400 hover:border-red-500/50 hover:text-red-400" : "border-amber-500/40 text-amber-400 hover:bg-amber-500/10"}`}>
                {s.status === "Active" ? "Pause" : "Resume"}
              </button>
              <button className="text-xs px-3 py-1.5 rounded-lg border border-zinc-700 text-zinc-400 hover:border-zinc-500 transition-colors">Edit</button>
            </div>
          </div>
        </div>
      ))}
      <button className="w-full border-2 border-dashed border-zinc-700 hover:border-amber-500/50 text-zinc-500 hover:text-amber-400 rounded-2xl py-4 text-sm font-semibold transition-all">+ Add Subscription</button>
    </div>
  );
}

function Wishlist() {
  const [items, setItems] = useState(WISHLIST);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(item => (
        <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col">
          <div className="w-full aspect-square bg-zinc-800 rounded-xl flex items-center justify-center text-5xl mb-3">{item.image}</div>
          <p className="text-white font-semibold text-sm">{item.name}</p>
          <p className="text-zinc-500 text-xs mb-2">{item.variant}</p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-white font-black">₹{item.price}</span>
            <span className="text-zinc-600 text-xs line-through">₹{item.originalPrice}</span>
            <span className="text-green-400 text-xs font-bold ml-auto">{Math.round((1 - item.price / item.originalPrice) * 100)}% off</span>
          </div>
          <div className="flex gap-2 mt-auto">
            <button disabled={!item.inStock}
              className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-bold text-xs py-2 rounded-lg transition-colors">
              {item.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
            <button onClick={() => setItems(p => p.filter(x => x.id !== item.id))}
              className="px-3 border border-zinc-700 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm">✕</button>
          </div>
        </div>
      ))}
      {items.length === 0 && <div className="col-span-full text-center py-16 text-zinc-600"><p className="text-5xl mb-3">❤️</p><p>Your wishlist is empty</p></div>}
    </div>
  );
}

function Addresses() {
  const [addrs, setAddrs] = useState(ADDRESSES);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const save = (a: Address) => { setAddrs(p => p.find(x => x.id === a.id) ? p.map(x => x.id === a.id ? a : x) : [...p, a]); setShowForm(false); setEditId(null); };
  const setDefault = (id: string) => setAddrs(p => p.map(a => ({ ...a, isDefault: a.id === id })));
  return (
    <div className="space-y-4">
      {addrs.map(a => (
        <div key={a.id} className={`bg-zinc-900 border-2 rounded-2xl p-5 transition-colors ${a.isDefault ? "border-amber-500/50" : "border-zinc-800"}`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                {a.label === "Home" ? "🏠" : a.label === "Office" ? "🏢" : "📍"}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${a.isDefault ? "bg-amber-500 text-black" : "bg-zinc-800 text-zinc-300"}`}>{a.label}</span>
                  {a.isDefault && <span className="text-xs text-amber-500 border border-amber-500/40 px-1.5 py-0.5 rounded">Default</span>}
                </div>
                <p className="text-white font-semibold text-sm">{a.name}</p>
                <p className="text-zinc-500 text-xs mt-0.5">{a.line1}{a.line2 && `, ${a.line2}`}</p>
                <p className="text-zinc-500 text-xs">{a.city}, {a.state} – {a.pin}</p>
                <p className="text-zinc-600 text-xs mt-1">{a.phone}</p>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => { setEditId(a.id); setShowForm(false); }}
                className="text-xs border border-zinc-700 text-zinc-400 hover:border-amber-500/50 hover:text-amber-400 px-3 py-1.5 rounded-lg transition-colors">Edit</button>
              {!a.isDefault && (
                <>
                  <button onClick={() => setDefault(a.id)} className="text-xs border border-zinc-700 text-zinc-400 hover:border-green-500/50 hover:text-green-400 px-3 py-1.5 rounded-lg transition-colors">Set Default</button>
                  <button onClick={() => setAddrs(p => p.filter(x => x.id !== a.id))} className="text-xs border border-zinc-700 text-red-500 hover:bg-red-500/10 px-2 py-1.5 rounded-lg transition-colors">✕</button>
                </>
              )}
            </div>
          </div>
          {editId === a.id && <AddressForm initial={a} onSave={save} onCancel={() => setEditId(null)} />}
        </div>
      ))}
      {showForm ? <AddressForm onSave={save} onCancel={() => setShowForm(false)} /> : (
        <button onClick={() => setShowForm(true)}
          className="w-full border-2 border-dashed border-zinc-700 hover:border-amber-500/50 text-zinc-500 hover:text-amber-400 rounded-2xl py-4 text-sm font-semibold transition-all">
          + Add New Address
        </button>
      )}
    </div>
  );
}

function Payments() {
  return (
    <div className="space-y-4">
      {PAYMENT_METHODS.map(pm => (
        <div key={pm.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center flex-shrink-0"><CardIcon type={pm.type} /></div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">{pm.label}</p>
            {pm.expiry && <p className="text-zinc-500 text-xs">Expires {pm.expiry}</p>}
            {pm.upiId && <p className="text-zinc-500 text-xs">{pm.upiId}</p>}
          </div>
          <button className="text-xs border border-zinc-700 text-red-400 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-colors">Remove</button>
        </div>
      ))}
      <button className="w-full border-2 border-dashed border-zinc-700 hover:border-amber-500/50 text-zinc-500 hover:text-amber-400 rounded-2xl py-4 text-sm font-semibold transition-all">+ Add Payment Method</button>
    </div>
  );
}

function Rewards() {
  const history = [
    { desc: "Order #RC12456 – Earned", points: "+45", date: "May 12" },
    { desc: "Refer a Friend – Bonus", points: "+100", date: "May 1" },
    { desc: "Order #RC12310 – Redeemed", points: "-50", date: "Apr 10" },
  ];
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-amber-500/10 to-amber-900/5 border border-amber-500/30 rounded-2xl p-6 text-center">
        <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Your Points Balance</p>
        <p className="text-white font-black text-5xl">360</p>
        <p className="text-zinc-500 text-sm mt-1">≈ ₹36 off your next order</p>
        <button className="mt-4 bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-2.5 rounded-xl text-sm transition-colors">Redeem Points</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[["Gold Member","👑","Current tier"],["1,640 pts to Platinum","🚀","Keep earning!"],["10% bonus","🎁","On subscriptions"]].map(([a,b,c]) => (
          <div key={a} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center">
            <div className="text-2xl mb-1">{b}</div>
            <p className="text-white text-sm font-bold">{a}</p>
            <p className="text-zinc-600 text-xs mt-0.5">{c}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="text-white font-bold mb-3">Transaction History</h3>
        <div className="space-y-2">
          {history.map(h => (
            <div key={h.desc} className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl p-3">
              <div><p className="text-zinc-300 text-sm">{h.desc}</p><p className="text-zinc-600 text-xs">{h.date}</p></div>
              <span className={`font-bold text-sm ${h.points.startsWith("+") ? "text-green-400" : "text-red-400"}`}>{h.points}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Refer() {
  const [copied, setCopied] = useState(false);
  const code = "RAHUL50";
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-amber-500/10 to-zinc-900 border border-amber-500/30 rounded-2xl p-6 text-center">
        <div className="text-5xl mb-3">🎁</div>
        <h3 className="text-white font-black text-xl mb-1">Refer & Earn ₹50</h3>
        <p className="text-zinc-400 text-sm">Share your code. Your friend gets ₹50 off. You earn 100 points.</p>
        <div className="flex gap-2 mt-5 max-w-xs mx-auto">
          <div className="flex-1 bg-zinc-900 border border-amber-500/40 rounded-xl px-4 py-3 text-amber-400 font-black tracking-widest text-lg text-center">{code}</div>
          <button onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
            className="px-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-colors text-sm">
            {copied ? "✓" : "Copy"}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[["3 Friends Referred","🤝"],["300 Points Earned","⭐"],["₹150 Saved by Friends","💸"]].map(([l,i]) => (
          <div key={l} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center">
            <div className="text-2xl mb-1">{i}</div>
            <p className="text-white text-sm font-bold">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Reviews() {
  return (
    <div className="space-y-4">
      {REVIEWS.map(r => (
        <div key={r.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-white font-bold text-sm">{r.product}</p>
              <div className="flex items-center gap-2 mt-1"><Stars n={r.rating} /><span className="text-zinc-600 text-xs">{r.date}</span></div>
              <p className="text-zinc-400 text-sm mt-2">{r.comment}</p>
              <p className="text-zinc-600 text-xs mt-2">👍 {r.helpful} found this helpful</p>
            </div>
            <button className="text-xs border border-zinc-700 text-zinc-400 hover:border-amber-500/50 hover:text-amber-400 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0">Edit</button>
          </div>
        </div>
      ))}
      <div className="bg-zinc-900 border border-dashed border-zinc-700 rounded-2xl p-5 text-center">
        <p className="text-zinc-500 text-sm">Have a recent purchase to review?</p>
        <button className="mt-3 text-xs bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-2 rounded-lg hover:bg-amber-500/20 transition-colors">Write a Review</button>
      </div>
    </div>
  );
}

function RecentlyViewed() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {RECENTLY_VIEWED.map(item => (
        <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center text-center">
          <div className="w-full aspect-square bg-zinc-800 rounded-xl flex items-center justify-center text-4xl mb-3">{item.image}</div>
          <p className="text-white text-xs font-semibold">{item.name}</p>
          <p className="text-amber-400 font-bold text-sm mt-1">₹{item.price}</p>
          <button className="mt-3 w-full bg-zinc-800 hover:bg-amber-500/10 border border-zinc-700 hover:border-amber-500/40 text-zinc-300 hover:text-amber-400 text-xs py-1.5 rounded-lg transition-all">Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

function Settings() {
  const [f, setF] = useState({ firstName: "Rahul", lastName: "Mehta", email: "rahul@example.com", phone: "+91 98765 43210", dob: "1990-05-15" });
  const inp = (key: keyof typeof f, label: string, type = "text") => (
    <div>
      <label className="text-xs text-zinc-500 mb-1 block">{label}</label>
      <input type={type} value={f[key]} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))}
        className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none transition-colors" />
    </div>
  );
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 bg-zinc-800 border-2 border-amber-500 rounded-full flex items-center justify-center text-3xl font-black text-amber-400 relative">R
          <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center text-black text-xs">✏️</button>
        </div>
        <div><p className="text-white font-bold">Profile Photo</p><p className="text-zinc-500 text-xs">JPG or PNG, max 2MB</p></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {inp("firstName", "First Name")}
        {inp("lastName", "Last Name")}
        {inp("email", "Email Address", "email")}
        {inp("phone", "Phone Number", "tel")}
        {inp("dob", "Date of Birth", "date")}
      </div>
      <div className="flex gap-3 pt-2">
        <button className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-2.5 rounded-xl text-sm transition-colors">Save Changes</button>
        <button className="border border-zinc-700 text-zinc-400 hover:border-zinc-500 px-6 py-2.5 rounded-xl text-sm transition-colors">Cancel</button>
      </div>
      <div className="border-t border-zinc-800 pt-5">
        <h3 className="text-white font-bold text-sm mb-4">Change Password</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[["Current Password","current"],["New Password","new"],["Confirm Password","confirm"]].map(([label]) => (
            <div key={label}>
              <label className="text-xs text-zinc-500 mb-1 block">{label}</label>
              <input type="password" placeholder="••••••••"
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none transition-colors" />
            </div>
          ))}
        </div>
        <button className="mt-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">Update Password</button>
      </div>
      <div className="border-t border-zinc-800 pt-5">
        <h3 className="text-red-400 font-bold text-sm mb-2">Danger Zone</h3>
        <button className="text-sm border border-red-500/30 text-red-400 hover:bg-red-500/10 px-4 py-2 rounded-xl transition-colors">Delete Account</button>
      </div>
    </div>
  );
}

function Notifications() {
  type PrefKey = "orderUpdates" | "promotions" | "subscriptionReminders" | "rewardAlerts" | "newsletter";
  const [prefs, setPrefs] = useState<Record<PrefKey, { email: boolean; sms: boolean; push: boolean }>>({
    orderUpdates:           { email: true,  sms: true,  push: true  },
    promotions:             { email: true,  sms: false, push: true  },
    subscriptionReminders:  { email: true,  sms: true,  push: false },
    rewardAlerts:           { email: false, sms: false, push: true  },
    newsletter:             { email: true,  sms: false, push: false },
  });
  const labels: Record<PrefKey, string> = {
    orderUpdates: "Order Updates", promotions: "Promotions & Offers",
    subscriptionReminders: "Subscription Reminders", rewardAlerts: "Reward Alerts", newsletter: "Newsletter",
  };
  const toggle = (key: PrefKey, channel: "email" | "sms" | "push") =>
    setPrefs(p => ({ ...p, [key]: { ...p[key], [channel]: !p[key][channel] } }));
  const Toggle = ({ on, onClick }: { on: boolean; onClick: () => void }) => (
    <button onClick={onClick} className={`relative w-10 h-5 rounded-full transition-colors flex-shrink-0 ${on ? "bg-amber-500" : "bg-zinc-700"}`}>
      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-4 gap-2 mb-4 text-xs text-zinc-500 font-bold uppercase tracking-wider">
        <div>Notification</div><div className="text-center">Email</div><div className="text-center">SMS</div><div className="text-center">Push</div>
      </div>
      {(Object.keys(prefs) as PrefKey[]).map(key => (
        <div key={key} className="grid grid-cols-4 gap-2 items-center bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-white text-sm font-medium">{labels[key]}</p>
          {(["email","sms","push"] as const).map(ch => (
            <div key={ch} className="flex justify-center"><Toggle on={prefs[key][ch]} onClick={() => toggle(key, ch)} /></div>
          ))}
        </div>
      ))}
      <button className="mt-4 bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-2.5 rounded-xl text-sm transition-colors">Save Preferences</button>
    </div>
  );
}

function Support() {
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-white font-bold">My Tickets</h3>
        <button onClick={() => setShowForm(p => !p)} className="text-xs bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2 rounded-xl transition-colors">+ New Ticket</button>
      </div>
      {showForm && (
        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 space-y-3">
          <p className="text-amber-400 font-bold text-sm">New Support Ticket</p>
          <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject"
            className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-500 focus:outline-none transition-colors" />
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Describe your issue..." rows={4}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-500 focus:outline-none transition-colors resize-none" />
          <div className="flex gap-2">
            <button onClick={() => { setShowForm(false); setSubject(""); setMessage(""); }}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm py-2.5 rounded-xl transition-colors">Submit</button>
            <button onClick={() => setShowForm(false)} className="px-5 border border-zinc-700 text-zinc-400 rounded-xl text-sm hover:border-zinc-500 transition-colors">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-3">
        {TICKETS.map(t => (
          <div key={t.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-zinc-500 text-xs font-bold">{t.id}</span>
                  <StatusBadge status={t.status} />
                </div>
                <p className="text-white font-semibold text-sm">{t.subject}</p>
                <p className="text-zinc-500 text-xs mt-1">{t.date}</p>
                <p className="text-zinc-400 text-xs mt-2 italic">"{t.lastReply}"</p>
              </div>
              <button className="text-xs border border-zinc-700 text-zinc-400 hover:border-amber-500/50 hover:text-amber-400 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0">View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Account() {
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentNav = NAV_ITEMS.find(n => n.id === activeTab)!;

  const switchTab = (id: TabId) => { setActiveTab(id); setSidebarOpen(false); };

  const renderPanel = () => {
    switch (activeTab) {
      case "dashboard":      return <Dashboard setTab={switchTab} />;
      case "orders":         return <Orders />;
      case "subscriptions":  return <Subscriptions />;
      case "wishlist":       return <Wishlist />;
      case "addresses":      return <Addresses />;
      case "payments":       return <Payments />;
      case "rewards":        return <Rewards />;
      case "refer":          return <Refer />;
      case "reviews":        return <Reviews />;
      case "recentlyViewed": return <RecentlyViewed />;
      case "settings":       return <Settings />;
      case "notifications":  return <Notifications />;
      case "support":        return <Support />;
      default:               return null;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(p => !p)} className="lg:hidden p-2 rounded-lg hover:bg-zinc-800 transition-colors">
              <div className="space-y-1.5">
                <span className={`block w-5 h-0.5 bg-white transition-transform ${sidebarOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block w-5 h-0.5 bg-white transition-opacity ${sidebarOpen ? "opacity-0" : ""}`} />
                <span className={`block w-5 h-0.5 bg-white transition-transform ${sidebarOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-black font-black text-sm">R</span>
              </div>
              <span className="font-black text-white text-lg tracking-tight">RAXON</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-zinc-400 text-sm hidden sm:block">Hi, Rahul</span>
            <div className="w-8 h-8 bg-amber-500/20 border border-amber-500/40 rounded-full flex items-center justify-center text-amber-400 font-bold text-sm">R</div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex relative">
        {/* Backdrop */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed lg:sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto z-40
          w-64 bg-zinc-950 border-r border-zinc-800 flex-shrink-0
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}>
          {/* User summary */}
          <div className="p-4 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-zinc-800 border-2 border-amber-500 rounded-full flex items-center justify-center text-amber-400 font-black text-sm">R</div>
              <div className="min-w-0">
                <p className="text-white font-bold text-sm truncate">Rahul Mehta</p>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black bg-amber-500 text-black px-1.5 py-0.5 rounded">GOLD</span>
                  <span className="text-zinc-500 text-xs">⭐ 360 pts</span>
                </div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="p-3 space-y-0.5">
            {NAV_ITEMS.map(item => (
              <button key={item.id} onClick={() => switchTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                  activeTab === item.id
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold"
                    : "text-zinc-400 hover:bg-zinc-800/80 hover:text-white"
                }`}>
                <span className="text-base w-5 text-center flex-shrink-0">{item.icon}</span>
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${activeTab === item.id ? "bg-amber-500 text-black" : "bg-zinc-700 text-zinc-300"}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
            <div className="pt-2 mt-2 border-t border-zinc-800">
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-zinc-500 hover:bg-red-500/10 hover:text-red-400 transition-all">
                <span className="text-base w-5 text-center">↪️</span>
                <span>Logout</span>
              </button>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-xs text-zinc-600">
            <span>Account</span>
            <span>/</span>
            <span className="text-amber-400 font-semibold">{currentNav.label}</span>
          </div>
          {/* Panel header */}
          <div className="mb-6">
            <h1 className="text-white font-black text-2xl flex items-center gap-2">
              <span>{currentNav.icon}</span> {currentNav.label}
            </h1>
          </div>
          {/* Panel content */}
          {renderPanel()}
        </main>
      </div>
    </div>
  );
}