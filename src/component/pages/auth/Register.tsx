"use client";

import { useState } from "react";

export default function Register() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">

        {/* ── LEFT PANEL ── */}
        <div className="relative w-full lg:w-[45%] bg-gradient-to-br from-gray-50 to-gray-200 p-8 flex flex-col justify-between overflow-hidden">
          {/* Background circle */}
          <div className="absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-gradient-to-br from-yellow-300/40 to-amber-400/30 blur-2xl" />
          <div className="absolute top-20 -left-10 w-40 h-40 rounded-full bg-amber-200/20 blur-xl" />

          {/* Logo */}
          <div className="flex items-center gap-3 z-10">
            <div className="w-12 h-12 rounded-full border-2 border-amber-600 flex items-center justify-center bg-white shadow-md">
              <span className="text-amber-700 font-bold text-xl font-serif">R</span>
            </div>
            <div>
              <p className="text-xl font-bold tracking-widest text-gray-800 leading-none">RAXON</p>
              <p className="text-[10px] tracking-[0.3em] text-amber-600 font-semibold">— CLEAN —</p>
            </div>
          </div>

          {/* Badge */}
          <div className="mt-4 z-10">
            <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-300 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
              A CLEANER HOME. A BETTER LIFE.
            </span>
          </div>

          {/* Headline */}
          <div className="mt-5 z-10">
            <h1 className="text-4xl font-bold text-gray-800 leading-tight">
              Welcome to<br />
              <span className="text-amber-600">Raxon Clean</span>
            </h1>
            <p className="mt-2 text-gray-500 text-sm font-medium">
              Premium Cleaning Solutions<br />for Every Home &amp; Every Need.
            </p>
          </div>

          {/* Features */}
          <ul className="mt-6 space-y-3 z-10">
            {[
              { icon: "🛡️", title: "Premium Quality Products", sub: "Safe, effective & trusted" },
              { icon: "🌿", title: "Eco Friendly Formula", sub: "Better for you & the planet" },
              { icon: "✨", title: "Deep Clean Guarantee", sub: "Visible results, every time" },
              { icon: "🚚", title: "Fast & Reliable Delivery", sub: "At your doorstep, always" },
            ].map((f) => (
              <li key={f.title} className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-base shrink-0">
                  {f.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-700">{f.title}</p>
                  <p className="text-xs text-gray-400">{f.sub}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* 2 section */}

          {/* Social proof */}
          <div className="mt-4 flex items-center gap-6 z-10">
            <div className="flex -space-x-2">
              {["bg-amber-400", "bg-amber-500", "bg-amber-600"].map((c, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white`} />
              ))}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-700">50,000+</p>
              <p className="text-xs text-gray-400">Happy Customers</p>
            </div>
            <div className="ml-auto">
              <p className="text-sm font-bold text-amber-600">⭐ 4.9/5</p>
              <p className="text-xs text-gray-400">From 2.3k+ Reviews</p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-6 pt-4 border-t border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-3 z-10">
            {[
              { icon: "🚚", label: "Free Delivery", sub: "On orders above ₹999" },
              { icon: "🔒", label: "Secure Payments", sub: "100% safe & secure" },
              { icon: "🔄", label: "Easy Returns", sub: "Hassle free returns" },
              { icon: "💬", label: "24/7 Support", sub: "We're here to help" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center text-center">
                <span className="text-lg">{b.icon}</span>
                <p className="text-[10px] font-semibold text-gray-600 mt-0.5">{b.label}</p>
                <p className="text-[9px] text-gray-400">{b.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="w-full lg:w-[55%] p-8 flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-8">
            {(["login", "register"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 cursor-pointer flex items-center justify-center gap-2 pb-3 text-sm font-semibold uppercase tracking-widest transition-colors ${
                  activeTab === tab
                    ? "text-amber-600 border-b-2 border-amber-500"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {tab}
              </button>
            ))}
          </div>

          {/* ── LOGIN FORM ── */}
          {activeTab === "login" && (
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Welcome Back!</h2>
                <p className="text-gray-400 text-sm mt-1">Login to continue to your account</p>
              </div>

              {/* Email */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <input
                  type="text"
                  placeholder="Email or Phone Number"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    onClick={() => setRememberMe(!rememberMe)}
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center transition ${
                      rememberMe ? "bg-amber-500 border-amber-500" : "border-gray-300"
                    }`}
                  >
                    {rememberMe && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button className="text-sm text-amber-600 font-semibold hover:underline">Forgot Password?</button>
              </div>

              {/* Login Button */}
              <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-200 transition-all active:scale-95">
                LOGIN
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              {/* Secure badge */}
              <div className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-xl p-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-700">100% Secure Login</p>
                  <p className="text-xs text-gray-400">Your data is safe with us</p>
                </div>
                <span className="text-2xl">🔐</span>
              </div>

              <p className="text-xs text-center text-gray-400">
                By logging in, you agree to our{" "}
                <a href="#" className="text-amber-600 underline">Terms &amp; Conditions</a>{" "}
                and{" "}
                <a href="#" className="text-amber-600 underline">Privacy Policy</a>
              </p>
            </div>
          )}

          {/* ── REGISTER FORM ── */}
          {activeTab === "register" && (
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
                <p className="text-gray-400 text-sm mt-1">Join 50,000+ happy customers today</p>
              </div>

              {/* Name row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <input type="text" placeholder="First Name" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition" />
                </div>
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <input type="text" placeholder="Last Name" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition" />
                </div>
              </div>

              {/* Email */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input type="email" placeholder="Email Address" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition" />
              </div>

              {/* Phone */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <input type="tel" placeholder="Phone Number" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition" />
              </div>

              {/* Password */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create Password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                />
                <button onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>

              {/* Terms checkbox */}
              <label className="flex items-start gap-2 cursor-pointer">
                <div className="w-4 h-4 mt-0.5 rounded border-2 border-gray-300 flex items-center justify-center shrink-0" />
                <span className="text-xs text-gray-500">
                  I agree to the{" "}
                  <a href="#" className="text-amber-600 underline">Terms &amp; Conditions</a>{" "}
                  and{" "}
                  <a href="#" className="text-amber-600 underline">Privacy Policy</a>
                </span>
              </label>

              {/* Register Button */}
              <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-200 transition-all active:scale-95">
                CREATE ACCOUNT
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <p className="text-xs text-center text-gray-400">
                Already have an account?{" "}
                <button
                  className="text-amber-600 font-semibold hover:underline"
                  onClick={() => setActiveTab("login")}
                >
                  Sign In
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}