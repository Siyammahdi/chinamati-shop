/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShopProvider, useShop } from "./context/ShopContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProductCard } from "./components/ProductCard";
import { ProductDetailsModal } from "./components/ProductDetailsModal";
import { CheckoutModal } from "./components/CheckoutModal";
import { SslCommerzGateway } from "./components/SslCommerzGateway";
import { DashboardUser } from "./components/DashboardUser";
import { DashboardAdmin } from "./components/DashboardAdmin";
import { LoginModal } from "./components/LoginModal";
import { 
  ShoppingBag, Shield, HelpCircle, Star, Sparkles, Box, Mail, 
  MapPin, Phone, Github, Instagram, Heart, ArrowUpRight 
} from "lucide-react";

const MainContent: React.FC = () => {
  const { products, activeView, setView } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Gadgets", "Kitchen & Home"];
  
  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-slate-100 relative overflow-hidden">
      {/* Decorative ambient glassmorphism backgrounds */}
      <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-indigo-650/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-cyan-650/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[60%] left-[15%] w-[45%] h-[45%] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div>
        {/* Navigation bar */}
        <Navbar />

        {/* View Switcher Routing */}
        {activeView === "home" && (
          <div className="animate-fade-in space-y-20 pb-20 relative z-10">
            {/* Immersive Hero */}
            <Hero />

            {/* Catalog Grid Section */}
            <section id="catalog-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 scroll-mt-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-6 mb-10">
                <div className="space-y-2 text-left">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 tracking-wider uppercase font-mono">
                    <Sparkles className="h-3 w-3" />
                    <span>Curated Inventory</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
                    Everyday Smart Gizmology
                  </h2>
                  <p className="text-xs text-slate-400 font-light leading-relaxed max-w-xl">
                    High-utility, budget-friendly tools engineered to fix small friction points in your kitchen or workspace flow. Tap to order instantly.
                  </p>
                </div>

                {/* Categories filtering bar */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition duration-150 cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                          : "bg-white/5 border border-white/10 text-slate-300 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid cards */}
              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 space-y-4">
                  <span className="text-4xl">📦</span>
                  <p className="text-sm font-semibold text-slate-400 font-mono">No products match selection.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {filteredProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>

            {/* Structured Value Proposition Grid Section */}
            <section className="bg-[#020617]/50 border-y border-white/5 py-20 text-white relative overflow-hidden backdrop-blur-md">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-left">
                <div className="max-w-3xl space-y-3 mb-16">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-black">Friction-Free Philosophy</span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                    Why We Re-Engineered The Checkout Loop
                  </h2>
                  <p className="text-sm text-slate-400 font-light leading-relaxed max-w-xl">
                    Traditional e-commerce is plagued with tedious registration sheets, passwords you constantly forget, and email verification walls. We removed it all.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5 space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 text-white flex items-center justify-center font-bold">1</div>
                    <h3 className="text-base font-bold text-white">Tap 'Order Now'</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      Input your name, telephone, and delivery address. You don't need to specify user details or click verify. Proceed instantly.
                    </p>
                  </div>
                  <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5 space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 text-white flex items-center justify-center font-bold">2</div>
                    <h3 className="text-base font-bold text-white">Select COD or SSLCommerz</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      Pay only when checking the parcel at your home doorway, or checkout cards and mobile wallets instantly through secure SSLCommerz.
                    </p>
                  </div>
                  <div className="p-6 bg-white/[0.02] rounded-3xl border border-white/5 space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 text-white flex items-center justify-center font-bold">3</div>
                    <h3 className="text-base font-bold text-white">Auto-Profile Setup</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      The server configures an account in the background using your email address, allowing you to lookup historical invoice details instantly.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Brand Reviews & Testimonials Section */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-left space-y-12">
              <div className="text-center md:text-left space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#22d3ee] font-extrabold">Validated Feedback</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  What Setup Aficionados Say
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {[
                  { name: "Tahsin K.", rating: 5, role: "Desk Setup Designer", text: "The Mug warmer works like absolute magic. Kept my latte persistent at 55C during long rendering blocks. Arrived in Dhaka inside 18 hours!" },
                  { name: "Farhana S.", rating: 5, role: "Home Maker", text: "The 12-in-1 vegetable chopper cuts prep time in half. Cleanup is insanely fast. Solid ABS container leverage lid feels robust." },
                  { name: "Mahir A.", rating: 4, role: "Programmer", text: "Self-Stirring mug is a neat gadget. High 6400 RPM stirs my mocha perfectly. The background account took me straight to transaction maps with zero keystrokes." }
                ].map((rev, i) => (
                  <div key={i} className="bg-white/[0.02] rounded-3xl border border-white/5 p-6 space-y-4 backdrop-blur-xl">
                    <div className="flex items-center gap-1 text-yellow-400">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-350 leading-relaxed font-light italic">
                      "{rev.text}"
                    </p>
                    <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] uppercase font-mono font-bold">
                      <span className="text-white">{rev.name}</span>
                      <span className="text-slate-450">{rev.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Simple FAQ section */}
            <section className="mx-auto max-w-4xl px-4 sm:px-6 space-y-8 text-left">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight text-center">
                Frequently Asked Gizmology Queries
              </h3>
              
              <div className="space-y-4">
                {[
                  { q: "How do I log in to set a password later?", a: "Simply visit the 'Sign In' page. Enter the email address you typed during checkout. If you don't have a password set up, the portal will grant instant access and prompt a warm secure password field." },
                  { q: "What is SSLCommerz secure checkout?", a: "SSLCommerz is Bangladesh's trademark verified payment gateway. It encrypts and directs transaction layers for cards (Visa, MasterCard) or mobile cash structures (bKash, Nagad) safely." },
                  { q: "Can I cancel/refund my Cash on Delivery order?", a: "Absolutely! Simply contact our desk or decline the packet if it arrives damaged. Admins can update your order registry immediately." }
                ].map((faq, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1.5 shadow-xs">
                    <span className="block font-bold text-xs text-white">Q: {faq.q}</span>
                    <p className="block text-[11px] text-slate-400 leading-relaxed font-light">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeView === "login" && <LoginModal />}
        {activeView === "user-dashboard" && <DashboardUser />}
        {activeView === "admin-dashboard" && <DashboardAdmin />}
      </div>

      {/* Persistent Page Footer */}
      <footer className="bg-[#020617]/40 text-slate-400 border-t border-white/5 text-[11px] font-light backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          
          {/* Col 1 */}
          <div className="space-y-3.5">
            <span className="font-sans text-base font-bold tracking-tight text-white uppercase leading-none">
              Omni<span className="text-indigo-400">Gadget</span>
            </span>
            <p className="text-[10px] text-slate-500 leading-relaxed max-w-[220px]">
              Frictionless, curated workspace tools and kitchen gadgets engineered for automated comfort.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-2.5">
            <h4 className="text-[10px] uppercase font-mono tracking-wider font-bold text-white">Catalog Routes</h4>
            <div className="space-y-1.5 flex flex-col">
              <button onClick={() => setView('home')} className="hover:text-indigo-400 transition cursor-pointer text-left">Shop Catalog</button>
              <button onClick={() => setView('login')} className="hover:text-amber-500 transition cursor-pointer text-left">Sign In Portal</button>
              <button onClick={() => setView('login')} className="hover:text-amber-500 transition cursor-pointer text-left">Admin Console (Seeded)</button>
            </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-2.5">
            <h4 className="text-[10px] uppercase font-mono tracking-wider font-bold text-white">Operational Warranty</h4>
            <div className="space-y-1.5 text-slate-500">
              <span className="block">✈️ 12h Fast Packaging</span>
              <span className="block">💳 SECURED payment simulation</span>
              <span className="block">🛡️ Sealed replacement box</span>
            </div>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-mono tracking-wider font-bold text-white">Contact & Connect</h4>
            <div className="space-y-1 text-slate-500">
              <span className="block flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                <span>support@omnigadget.me</span>
              </span>
              <span className="block flex items-center gap-1.5 mt-1">
                <MapPin className="h-3.5 w-3.5" />
                <span>Banani RD 11, Dhaka, BD</span>
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright ribbon */}
        <div className="border-t border-white/5 py-5 text-center bg-slate-950/60 font-mono text-[9px] text-[#818cf8] flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-3">
          <span>&copy; {new Date().getFullYear()} OmniGadget Inc. All operations secured. Non-production sandbox.</span>
          <span className="flex items-center gap-1 text-slate-500">
            <span>Constructed with and built upon React 19 + Express full-stack</span>
            <Heart className="h-3 w-3 text-red-500 animate-pulse fill-red-500" />
          </span>
        </div>
      </footer>

      {/* Overlay modals */}
      <ProductDetailsModal />
      <CheckoutModal />
      <SslCommerzGateway />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainContent />
    </ShopProvider>
  );
}
