import React from "react";
import { useShop } from "../context/ShopContext";
import { X, Star, Zap, Truck, ShieldCheck, CornerDownLeft, Box } from "lucide-react";

export const ProductDetailsModal: React.FC = () => {
  const { products, selectedProductId, setSelectedProductId, openCheckout } = useShop();

  if (!selectedProductId) return null;

  const product = products.find((p) => p.id === selectedProductId);
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[50] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md animate-fade-in text-left text-white">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c1424]/90 backdrop-blur-xl shadow-2xl border border-white/10 p-6 md:p-8">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProductId(null)}
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 mt-4">
          
          {/* Image Stage */}
          <div className="md:col-span-5 space-y-4">
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/5">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Flat Rate Shipping Info widget */}
            <div className="rounded-xl border border-white/5 p-4 bg-white/[0.01] space-y-3.5">
              <div className="flex gap-3">
                <Truck className="h-5 w-5 text-indigo-400 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white">Doorstep Delivery</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">Flat $5 shipping nationwide. Orders are prepared instantly inside 12 hours.</p>
                </div>
              </div>
              <div className="flex gap-3 border-t border-white/5 pt-3.5">
                <ShieldCheck className="h-5 w-5 text-indigo-400 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white">COD Guarantee</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">Pay Cash on Delivery or complete secure card/mobile bills through SSLCommerz.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details Specification Stage */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div className="space-y-5">
              
              {/* Categories & Stock */}
              <div className="flex items-center gap-3">
                <span className="bg-white/5 border border-white/5 px-3 py-1 rounded-lg text-xs font-mono font-medium tracking-wide text-slate-300 uppercase">
                  {product.category}
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                  <Box className="h-3.5 w-3.5" />
                  <span>IN STOCK</span>
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
                {product.name}
              </h2>

              {/* Ratings */}
              <div className="flex items-center gap-2">
                <div className="flex items-center text-yellow-405">
                  <Star className="h-4.5 w-4.5 fill-current" />
                  <span className="ml-1 text-sm font-bold text-white text-mono">{product.rating}</span>
                </div>
                <span className="text-slate-600">|</span>
                <span className="text-xs text-slate-450 font-semibold">{product.reviewsCount} Satisfied Customers</span>
              </div>

              <div className="border-t border-white/5 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 text-mono">About the gadget</h4>
                <p className="text-sm text-slate-300 leading-relaxed mt-2 font-light">
                  {product.details}
                </p>
              </div>

              {/* Key Features Bullet list */}
              {product.keyFeatures && product.keyFeatures.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 text-mono">Key Highlights</h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {product.keyFeatures.map((kf, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                        <span className="leading-relaxed">{kf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Specs bullet list */}
              {product.specifications && product.specifications.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 text-mono">Technical specs</h4>
                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="text-[11px] font-mono text-slate-400 flex flex-col">
                        <span className="text-[9px] uppercase tracking-wider text-slate-500">Parameter</span>
                        <span className="text-slate-200 leading-normal mt-0.5">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions Frame */}
            <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-between gap-6">
              <div className="flex flex-col">
                <span className="text-xs font-mono text-slate-500 uppercase">Unit Price</span>
                <span className="text-2xl md:text-3xl font-black text-white mt-1">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedProductId(null)}
                  className="hidden sm:flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/10 text-xs font-bold tracking-wider text-slate-300 hover:bg-white/5 cursor-pointer animate-transition"
                >
                  <CornerDownLeft className="h-4 w-4" />
                  <span>BACK TO SHOP</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedProductId(null);
                    openCheckout(product);
                  }}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3.5 text-sm font-bold tracking-wider text-white hover:brightness-110 transition shadow-lg shadow-indigo-500/10 active:scale-95 cursor-pointer"
                >
                  <Zap className="h-4 w-4 text-cyan-300 fill-cyan-300" />
                  <span>INSTANT ORDER NOW</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
