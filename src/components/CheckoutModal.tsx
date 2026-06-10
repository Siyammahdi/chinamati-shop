import React, { useState, useEffect } from "react";
import { useShop } from "../context/ShopContext";
import { X, User, Mail, Phone, MapPin, CreditCard, Truck, AlertCircle, Sparkles } from "lucide-react";

export const CheckoutModal: React.FC = () => {
  const { 
    currentCheckoutProduct, 
    isCheckoutOpen, 
    closeCheckout, 
    checkout,
    currentUser,
    triggerSslCommerz,
    setView
  } = useShop();

  // Express Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'sslcommerz'>('cod');
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Autofill if logged in
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || "");
      setEmail(currentUser.email || "");
      setPhone(currentUser.phone || "");
      setAddress(currentUser.address || "");
    } else {
      setName("");
      setEmail("");
      setPhone("");
      setAddress("");
    }
    setError("");
  }, [currentUser, isCheckoutOpen]);

  if (!isCheckoutOpen || !currentCheckoutProduct) return null;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !phone.trim() || !address.trim()) {
      setError("Please complete all delivery fields.");
      return;
    }

    if (paymentMethod === "sslcommerz") {
      // Trigger SSLCommerz gateway layout simulator
      const payload = {
        name,
        email,
        phone,
        address,
        product: currentCheckoutProduct,
        paymentMethod: "sslcommerz"
      };
      closeCheckout();
      triggerSslCommerz(payload);
    } else {
      // Place Cash on Delivery order immediately
      setIsSubmitting(true);
      try {
        const result = await checkout({
          name,
          email,
          phone,
          address,
          paymentMethod: "cod"
        });

        if (result && result.success) {
          closeCheckout();
          setView("user-dashboard");
        } else {
          setError("Failed to process order. Please try again.");
        }
      } catch (err) {
        setError("Network connection failure.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const productPrice = currentCheckoutProduct.price;
  const shippingFee = 5.00;
  const total = Number((productPrice + shippingFee).toFixed(2));

  return (
    <div className="fixed inset-0 z-[50] flex items-center justify-end bg-slate-950/60 backdrop-blur-sm animate-fade-in text-left">
      {/* Sliding Dialog Drawer */}
      <div className="h-full w-full max-w-lg bg-[#0c1424] shadow-2xl flex flex-col justify-between border-l border-white/10 animate-slide-in text-white">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-slate-900/40 backdrop-blur-md">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400 font-bold">Checkout Pipeline</span>
            <h2 className="text-lg font-bold text-white mt-0.5">Express Order Checkout</h2>
          </div>
          <button
            onClick={closeCheckout}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Item Summarized Info Box */}
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex gap-4">
            <img
              src={currentCheckoutProduct.image}
              alt={currentCheckoutProduct.name}
              referrerPolicy="no-referrer"
              className="h-16 w-16 object-cover rounded-lg border border-white/10 bg-slate-900"
            />
            <div className="flex-1 flex flex-col justify-center">
              <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400">Buying item</span>
              <h4 className="text-sm font-bold text-white truncate">{currentCheckoutProduct.name}</h4>
              <span className="text-xs font-semibold text-cyan-400 mt-1">${currentCheckoutProduct.price.toFixed(2)}</span>
            </div>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#a5b4fc] font-mono">1. Delivery Address</h3>
            
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-slate-400" />
                <span>Receiver's Full Name</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Siyam Mahdi"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                <span>Email Address (For auto-updates)</span>
              </label>
              <input
                type="email"
                required
                placeholder="name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden"
              />
              <span className="block text-[10px] font-mono text-slate-450 mt-1">
                📧 No account? An account is created in background to save history.
              </span>
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                <span>Active Courier Phone Number</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +88017XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden"
              />
            </div>

            {/* Delivery address */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                <span>Exact Shipping Destination</span>
              </label>
              <textarea
                rows={3}
                required
                placeholder="House no, Flat, Street, Area name, City"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden resize-none"
              />
            </div>

            <div className="border-t border-white/5 pt-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#a5b4fc] font-mono">2. Secure Payment Gateway</h3>
              
              <div className="grid grid-cols-2 gap-3.5">
                {/* Cash on Delivery */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cod")}
                  className={`flex flex-col p-4 rounded-2xl text-left border cursor-pointer transition ${
                    paymentMethod === "cod"
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 hover:bg-white/5 text-slate-300"
                  }`}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 text-indigo-400 border border-white/10 mb-2">
                    <Truck className="h-4 w-4" />
                  </div>
                  <span className="block font-bold text-xs">Cash on Delivery</span>
                  <span className={`block text-[10px] mt-0.5 leading-tight ${paymentMethod === 'cod' ? 'text-slate-300' : 'text-slate-400'}`}>
                    Pay when checking packet at your door
                  </span>
                </button>

                {/* SSLCommerz Gateway */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod("sslcommerz")}
                  className={`flex flex-col p-4 rounded-2xl text-left border cursor-pointer transition ${
                    paymentMethod === "sslcommerz"
                      ? "border-cyan-500 bg-cyan-500/15 text-cyan-300"
                      : "border-white/10 hover:bg-white/5 text-slate-300"
                  }`}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500 text-slate-950 mb-2 font-bold text-[10px] uppercase">
                    SSL
                  </div>
                  <span className="block font-bold text-xs flex items-center gap-1">
                    <span>SSLCommerz</span>
                    <Sparkles className="h-3 w-3 text-cyan-400 fill-cyan-400 animate-pulse" />
                  </span>
                  <span className="block text-[10px] text-slate-400 mt-0.5 leading-tight">
                    Instant credit cards / bKash gateway
                  </span>
                </button>
              </div>
            </div>

            {error && (
              <div className="flex gap-2 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-300 font-semibold items-center">
                <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </form>

        </div>

        {/* Footer Checkout Summary */}
        <div className="p-6 border-t border-white/5 bg-slate-900/40 space-y-4">
          <div className="space-y-1.5">
            <div className="flex text-xs text-slate-400 justify-between">
              <span>Subtotal</span>
              <span className="font-mono font-semibold">${productPrice.toFixed(2)}</span>
            </div>
            <div className="flex text-xs text-slate-400 justify-between">
              <span>Flat Shipping Fee</span>
              <span className="font-mono font-semibold">${shippingFee.toFixed(2)}</span>
            </div>
            <div className="flex text-sm text-white border-t border-white/5 pt-2 font-bold justify-between">
              <span>Grand Total</span>
              <span className="font-mono text-base text-cyan-400">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-bold tracking-wider text-xs rounded-2xl hover:brightness-110 uppercase transition shadow-xl cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? "PROCESSING TRANSACTION..." : paymentMethod === "sslcommerz" ? "PROCEED TO SSLCOMMERZ PAY" : "CONFIRM CASH ON DELIVERY ORDER"}
          </button>
        </div>

      </div>
    </div>
  );
};
