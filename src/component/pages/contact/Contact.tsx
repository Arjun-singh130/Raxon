"use client";

import { useState } from "react";
import ContactBanner from "../../../../public/images/other/conatctbanner.png"
import Image from "next/image";
import { ChevronDown, Clock, Headphones, Mail, Map, MessageCircle, MessageCircleMore, Phone, Repeat, Send, Shield, Truck, User } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you within 24 hours.");
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 items-stretch min-h-[420px]">

          {/* Left — copy */}
          <div className="flex flex-col justify-center gap-5 py-8 lg:pr-12">
            {/* Eyebrow */}
            <div className="fade-up delay-1 flex items-center gap-2">
              <span className="h-px w-8 bg-[#C9A84C]" />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C9A84C]"  >
                Get In Touch
              </span>
            </div>

            {/* Headline */}
            <h1 className="fade-up delay-2 leading-[1.1] text-[36px] sm:text-[44px] lg:text-[52px]"  >
              <span className="block text-[#1a1a1a] font-bold">We'd Love To</span>
              <span className="block text-[#C9A84C] font-bold">Hear From You!</span>
            </h1>

            {/* Body */}
            <div className="fade-up delay-3 flex flex-col">
              <p className="text-[14px] font-semibold text-slate-600 leading-relaxed"  >
                Have a question, feedback or need help with your order?
              </p>
              <p className="text-[14px] font-semibold text-slate-600 leading-relaxed"  >
                Our Team is here to assist you.
              </p>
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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_380px] gap-8">
          {/* Form Card */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 sm:p-8 lg:p-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-1">Send Us a Message</h2>
            <div className="w-10 h-0.5 bg-[#c8972a] mb-7" />

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Your Name
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">
                      <User size={16}/>
                    </span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8972a]/30 focus:border-[#c8972a] transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">
                      <Mail size={16}/>
                    </span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8972a]/30 focus:border-[#c8972a] transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">
                      <Phone size={16}/>
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8972a]/30 focus:border-[#c8972a] transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Subject
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">
                      <MessageCircleMore size={16}/>
                    </span>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full pl-9 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8972a]/30 focus:border-[#c8972a] transition-all appearance-none bg-white"
                    >
                      <option value="" disabled>Select a subject</option>
                      <option value="order">Order Issue</option>
                      <option value="product">Product Inquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="return">Return / Refund</option>
                      <option value="other">Other</option>
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <ChevronDown />
                    </span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Message
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-gray-600">
                    <MessageCircle size={16}/>
                  </span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Type your message here..."
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8972a]/30 focus:border-[#c8972a] transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3.5 rounded-lg text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2.5 transition-all duration-200 active:scale-[0.99]"
              >
                <span className="text-white tracking-widest">SEND MESSAGE</span>
                <Send size={18}/>
              </button>
            </form>
          </div>

          {/* Contact Info Card */}
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 sm:p-8 h-fit">
            <h2 className="text-2xl font-semibold text-gray-900 mb-1">Contact Information</h2>
            <div className="w-10 h-0.5 bg-[#c8972a] mb-7" />

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center shrink-0 text-white">
                  <Map size={18}/>
                </div>
                <div>
                  <p className="text-[#c8972a] font-semibold text-sm mb-1">Address</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    123, Clean Street, Mumbai,<br />
                    Maharashtra - 400001, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center shrink-0 text-white">
                  <Phone size={18}/>
                </div>
                <div>
                  <p className="text-[#c8972a] font-semibold text-sm mb-1">Phone Number</p>
                  <p className="text-gray-800 text-sm font-medium">+91 12345 67890</p>
                  <p className="text-gray-500 text-xs mt-0.5">Mon - Sat: 9:00 AM to 7:00 PM</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center shrink-0 text-white">
                  <Mail size={18}/>
                </div>
                <div>
                  <p className="text-[#c8972a] font-semibold text-sm mb-1">Email Address</p>
                  <p className="text-gray-800 text-sm font-medium">support@raxonclean.com</p>
                  <p className="text-gray-500 text-xs mt-0.5">We reply within 24 hours</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center shrink-0 text-white">
                  <Clock size={18}/>
                </div>
                <div>
                  <p className="text-[#c8972a] font-semibold text-sm mb-1">Working Hours</p>
                  <p className="text-gray-800 text-sm">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p className="text-gray-500 text-xs mt-0.5">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Strip */}
      <div className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: <Truck />,
                title: "Fast Delivery",
                desc: "On all orders above ₹999",
              },
              {
                icon: <Shield />,
                title: "100% Secure",
                desc: "Safe & secure payments",
              },
              {
                icon: <Headphones />,
                title: "24/7 Support",
                desc: "We're here to help",
              },
              {
                icon: <Repeat />,
                title: "Easy Returns",
                desc: "Hassle-free returns",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="text-[#c8972a] shrink-0">{item.icon}</div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{item.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}