import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Truck, RefreshCw } from "lucide-react";

export const Hero: React.FC = () => {
  const scrollToProducts = () => {
    const el = document.getElementById("catalog-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-[82vh] w-full overflow-hidden bg-transparent text-slate-100 flex items-center">
      {/* Decorative ambient backgrounds matching Frosted Glass specs */}
      <div className="absolute top-[5%] left-[-10%] w-[45%] h-[45%] bg-indigo-600/15 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-[5%] right-[-10%] w-[45%] h-[45%] bg-cyan-600/10 rounded-full blur-[120px] -z-10"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-mono tracking-wider text-indigo-300 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
              <span>Direct-to-Home Frictionless Delivery</span>
            </div>
            
            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] sm:leading-[1.1] md:leading-[1.05]">
              Futuristic <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-300">Workspace</span> & Daily Kitchen Gizmos.
            </h1>
            
            <p className="max-w-[550px] text-base sm:text-lg text-slate-400 font-light leading-relaxed">
              Curated premium tools designed to automate your everyday loops. Order with one single tap. No registrations. No passwords required. Zero friction. Just input delivery details and pay securely using SSLCommerz or direct Cash on Delivery.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={scrollToProducts}
                className="group flex items-center gap-2.5 rounded-2xl bg-white text-slate-950 px-7 py-4 text-sm font-bold tracking-wider hover:bg-indigo-400 hover:text-white transition-all duration-300 hover:scale-[1.01] shadow-xl shadow-white/5 cursor-pointer"
              >
                <span>Browse Curated Gizmology</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={scrollToProducts}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold tracking-wide text-white hover:bg-white/10 hover:border-white/20 transition"
              >
                See Cheap Smart Bestsellers
              </button>
            </div>

            {/* Micro value badges */}
            <div className="grid grid-cols-3 gap-4 xl:gap-6 border-t border-white/10 pt-8 max-w-[620px]">
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300">
                  <Truck className="h-4.5 w-4.5 text-indigo-400" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-white tracking-wide">Nationwide Shipping</span>
                  <span className="block text-[10px] text-slate-500">Flat $5.00 door-to-door</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300">
                  <ShieldCheck className="h-4.5 w-4.5 text-indigo-400" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-white tracking-wide">SSLCommerz Secured</span>
                  <span className="block text-[10px] text-slate-500">100% verified gateway</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300">
                  <RefreshCw className="h-4.5 w-4.5 text-indigo-400" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-white tracking-wide">Satisfying Quality</span>
                  <span className="block text-[10px] text-slate-500">Sealed box replacement</span>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical Right Panel */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 xl:pl-6">
            <div className="relative mx-auto max-w-[420px] aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10 p-3 bg-white/5 backdrop-blur-md">
              <div className="absolute inset-0 bg-linear-to-b from-transparent to-slate-950/80 z-10" />
              <img
                src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop"
                alt="Workspace gadgets banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xl filter brightness-[0.85] contrast-[1.05]"
              />
              
              {/* Overlay Interactive Tag */}
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-slate-950/85 backdrop-blur-md rounded-2xl border border-white/10 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Featured Innovation</h4>
                    <p className="text-sm font-semibold text-white mt-0.5">Gravity-Sensor Thermal Pad</p>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-[#22d3ee] font-mono text-xs font-semibold">
                    $12.99 ONLY
                  </span>
                </div>
              </div>
            </div>
            
            {/* Visual background accents */}
            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-indigo-500/10 blur-3xl -z-10" />
            <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-cyan-500/10 blur-3xl -z-10" />
          </div>

        </div>
      </div>
    </div>
  );
};
