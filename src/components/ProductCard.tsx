import React from "react";
import { Product } from "../types";
import { useShop } from "../context/ShopContext";
import { Star, Truck, ShieldCheck, Zap } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openCheckout, setSelectedProductId } = useShop();

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedProductId(product.id);
  };

  return (
    <div 
      onClick={handleDetailsClick}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-white/[0.03] backdrop-blur-xl hover:border-indigo-500/35 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 cursor-pointer text-left"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-900/50">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        
        {/* Category Pill */}
        <span className="absolute top-3 left-3 bg-slate-950/70 border border-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold tracking-wider text-indigo-300 uppercase shadow-xs">
          {product.category}
        </span>

        {/* Dynamic Static Mock Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-slate-950/80 border border-white/5 backdrop-blur-md px-2 py-0.5 rounded-lg text-white font-mono text-xs font-semibold">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span>{product.rating}</span>
          <span className="text-slate-400 text-[10px]">({product.reviewsCount})</span>
        </div>
      </div>

      {/* Card Content block */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-bold">
          {product.inStock ? "IN STOCK - FAST DEPLOY" : "RESTOCKING"}
        </span>
        
        <h3 className="mt-1 font-sans text-base font-bold text-white line-clamp-1 group-hover:text-indigo-400 transition-colors duration-205">
          {product.name}
        </h3>
        
        <p className="mt-1 text-xs text-slate-400 line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Pricing & Order CTA */}
        <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500 uppercase leading-none">Price Code</span>
            <span className="text-lg font-bold text-white mt-1 leading-none">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              openCheckout(product);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-bold tracking-wider text-white hover:bg-indigo-600 hover:border-indigo-600 transition duration-200 cursor-pointer shadow-xs active:scale-95"
          >
            <Zap className="h-3.5 w-3.5 text-cyan-400 fill-cyan-400 group-hover:text-white" />
            <span>ORDER NOW</span>
          </button>
        </div>
      </div>
    </div>
  );
};
