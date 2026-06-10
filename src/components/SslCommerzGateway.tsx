import React, { useState } from "react";
import { useShop } from "../context/ShopContext";
import { CreditCard, Shield, AlertTriangle, CheckCircle, Smartphone, ArrowRight, ArrowLeft } from "lucide-react";

export const SslCommerzGateway: React.FC = () => {
  const { isSslActive, sslPayload, setSslActive, checkout, setView } = useShop();
  
  const [activeTab, setActiveTab] = useState<'card' | 'mobile'>('card');
  const [formError, setFormError] = useState("");
  const [step, setStep] = useState<'info' | 'otp' | 'success' | 'fail'>('info');
  
  // Card Fields simulation
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  
  // Mobile Fields simulation
  const [mobileNum, setMobileNum] = useState("");
  const [simulatedOtp, setSimulatedOtp] = useState("");
  const [pinNumber, setPinNumber] = useState("");

  if (!isSslActive || !sslPayload) return null;

  const productPrice = sslPayload.product.price;
  const shippingFee = 5.00;
  const totalUSD = productPrice + shippingFee;
  // Convert dollars to approximate BDT for a realistic SSLCommerz feel (e.g. 1 USD = 118 BDT)
  const rate = 118;
  const totalBDT = Math.ceil(totalUSD * rate);

  const handlePayNow = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (activeTab === "card") {
      if (cardNumber.replace(/\s/g, "").length < 16) {
        setFormError("Please enter a valid 16-digit Card Number.");
        return;
      }
      if (!expiry || cvv.length < 3) {
        setFormError("Complete expiry date and security CVV.");
        return;
      }
    } else {
      if (mobileNum.length < 11) {
        setFormError("Enter a valid 11-digit mobile wallet account.");
        return;
      }
      setStep('otp');
      return;
    }

    // Direct checkout with Paid status
    completeCheckoutPurchase();
  };

  const handleMobileOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (simulatedOtp !== "1234" && simulatedOtp.trim() !== "") {
      setFormError("Invalid one-time verification password. (Enter 1234 or leave blank)");
      return;
    }
    if (!pinNumber) {
      setFormError("Enter your secure PIN to proceed.");
      return;
    }
    completeCheckoutPurchase();
  };

  const completeCheckoutPurchase = async () => {
    try {
      const result = await checkout({
        name: sslPayload.name,
        email: sslPayload.email,
        phone: sslPayload.phone,
        address: sslPayload.address,
        paymentMethod: "sslcommerz",
        paymentStatus: "paid" as any // Will save order as paid
      });

      if (result && result.success) {
        setStep('success');
      } else {
        setStep('fail');
      }
    } catch {
      setStep('fail');
    }
  };

  const cancelTransaction = () => {
    setSslActive(false);
    // Restart state
    setStep('info');
    setCardNumber("");
    setExpiry("");
    setCvv("");
    setMobileNum("");
    setSimulatedOtp("");
    setPinNumber("");
    setFormError("");
  };

  const finishGatewayClose = () => {
    setSslActive(false);
    setStep('info');
    setView('user-dashboard');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col justify-start overflow-y-auto text-left font-sans text-white">
      
      {/* Top trademark SSLCommerz header */}
      <header className="bg-slate-900/60 backdrop-blur-md text-slate-100 py-3.5 px-6 shadow-md border-b border-white/5">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-white font-extrabold text-xl tracking-tight uppercase">
              SSL<span className="text-[#22d3ee]">Commerz</span>
            </span>
            <div className="hidden sm:inline-flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded text-[10px] font-mono tracking-wider font-semibold text-[#a5b4fc]">
              <Shield className="h-3 w-3 text-indigo-400" />
              <span>SECURED GATEWAY</span>
            </div>
          </div>
          <button 
            onClick={cancelTransaction}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-semibold underline cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Cancel & Go Back</span>
          </button>
        </div>
      </header>

      {/* Main viewport */}
      <main className="mx-auto max-w-5xl w-full p-4 sm:p-6 lg:p-8 flex-1 flex flex-col justify-center">
        
        {step === "success" && (
          <div className="mx-auto max-w-xl w-full bg-white/[0.03] backdrop-blur-xl rounded-3xl p-8 border border-white/10 text-center space-y-6 shadow-2xl">
            <div className="mx-auto h-16 w-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/20">
              <CheckCircle className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white tracking-tight">Payment Approved!</h2>
              <p className="text-sm text-slate-400 font-light max-w-md mx-auto">
                Thank you for your transaction. We set up an automatic account in the background for your invoice lookup. Check your order logs instantly.
              </p>
            </div>

            <div className="bg-white/[0.01] rounded-2xl p-5 border border-white/5 space-y-2.5 text-left text-xs max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-slate-450">Merchant</span>
                <span className="font-semibold text-slate-200">OmniGadget LTD.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-450">Amount Charged</span>
                <span className="font-semibold text-cyan-400">${totalUSD.toFixed(2)} ({totalBDT} BDT)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-455">Customer Registered</span>
                <span className="font-semibold text-slate-200 font-mono truncate max-w-[180px]">{sslPayload.email}</span>
              </div>
            </div>

            <button
              onClick={finishGatewayClose}
              className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white text-xs font-bold tracking-wider uppercase rounded-xl hover:brightness-110 transition tracking-wide cursor-pointer w-full"
            >
              Enter Dashboard
            </button>
          </div>
        )}

        {step === "fail" && (
          <div className="mx-auto max-w-xl w-full bg-white/[0.03] backdrop-blur-xl rounded-3xl p-8 border border-white/10 text-center space-y-6 shadow-2xl">
            <div className="mx-auto h-16 w-16 bg-red-500/10 text-red-400 rounded-full flex items-center justify-center border border-red-500/20">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">Transaction Refused</h2>
              <p className="text-sm text-slate-400 font-light max-w-md mx-auto">
                We're sorry! The payment simulator received a fault code. Ensure mock parameters are entered and try again.
              </p>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={cancelTransaction}
                className="px-6 py-3 border border-white/10 rounded-xl text-slate-300 text-xs font-bold hover:bg-white/5 cursor-pointer"
              >
                Go Back to Checkout
              </button>
              <button
                onClick={() => setStep('info')}
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-500 cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {step === "otp" && (
          <div className="mx-auto max-w-md w-full bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-lg space-y-6">
            <div className="flex items-center gap-3 border-b border-white/5 pb-4">
              <div className="h-9 w-9 bg-indigo-650 rounded-lg flex items-center justify-center text-white font-black text-[10px]">
                OTP
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Mobile Wallet Secure PIN</h3>
                <p className="text-[10px] text-slate-400">Verifying {mobileNum}</p>
              </div>
            </div>

            <form onSubmit={handleMobileOtpSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Enter mock OTP verification</label>
                <input
                  type="text"
                  placeholder="Enter 1234 (Seeded mock OTP)"
                  value={simulatedOtp}
                  onChange={(e) => setSimulatedOtp(e.target.value)}
                  className="w-full text-center tracking-widest font-mono rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-indigo-500/50 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Enter secure account PIN</label>
                <input
                  type="password"
                  placeholder="****"
                  required
                  value={pinNumber}
                  onChange={(e) => setPinNumber(e.target.value)}
                  className="w-full text-center tracking-widest font-mono rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-indigo-500/50 focus:outline-hidden"
                />
              </div>

              {formError && (
                <p className="text-xs text-red-400 font-semibold">{formError}</p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('info')}
                  className="w-1/2 py-3 border border-white/10 rounded-xl text-xs font-bold text-slate-300 cursor-pointer hover:bg-white/5"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Verify & Pay
                </button>
              </div>
            </form>
          </div>
        )}

        {step === "info" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Payment detail controls */}
            <div className="lg:col-span-7 bg-white/[0.03] backdrop-blur-xl rounded-3xl p-5 sm:p-6 border border-white/10 shadow-xl space-y-6">
              
              {/* Payment selector tabs */}
              <div className="flex border-b border-white/5">
                <button
                  onClick={() => { setActiveTab('card'); setFormError(""); }}
                  className={`flex-1 pb-3 text-sm font-bold border-b-2 text-center transition cursor-pointer ${
                    activeTab === 'card' 
                      ? "border-indigo-400 text-indigo-300" 
                      : "border-transparent text-slate-550 hover:text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <CreditCard className="h-4 w-4" />
                    <span>Credit / Debit Board</span>
                  </div>
                </button>
                <button
                  onClick={() => { setActiveTab('mobile'); setFormError(""); }}
                  className={`flex-1 pb-3 text-sm font-bold border-b-2 text-center transition cursor-pointer ${
                    activeTab === 'mobile' 
                      ? "border-indigo-400 text-indigo-300" 
                      : "border-transparent text-slate-550 hover:text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <Smartphone className="h-4 w-4" />
                    <span>Mobile Banking</span>
                  </div>
                </button>
              </div>

              <form onSubmit={handlePayNow} className="space-y-4">
                
                {activeTab === 'card' ? (
                  /* Cards inputs fields */
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300 font-sans">Secure Visa/MasterCard Number</label>
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim().slice(0, 19))}
                        className="w-full tracking-wider font-mono rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-300">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="12/28"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
                          className="w-full text-center font-mono rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-300">CVV / CVN Code</label>
                        <input
                          type="password"
                          placeholder="3-digit pin"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                          className="w-full text-center font-mono rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Mobile wallet input fields */
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-300">Select Wallet Operator</label>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 border border-pink-500/20 rounded-xl bg-pink-500/10 text-center font-extrabold text-pink-400 text-[10px] uppercase shadow-xs">
                          bKash
                        </div>
                        <div className="p-3 border border-orange-500/20 rounded-xl bg-orange-500/10 text-center font-extrabold text-orange-400 text-[10px] uppercase shadow-xs">
                          Nagad
                        </div>
                        <div className="p-3 border border-white/10 rounded-xl bg-white/5 text-center text-slate-400 font-extrabold text-[10px] uppercase shadow-xs">
                          Upay / Rocket
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300">Wallet Phone Number</label>
                      <input
                        type="tel"
                        placeholder="01711XXXXXX"
                        value={mobileNum}
                        onChange={(e) => setMobileNum(e.target.value.replace(/\D/g, "").slice(0, 11))}
                        className="w-full tracking-widest font-mono rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500/50 focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}

                {formError && (
                  <p className="text-xs text-red-400 font-semibold">{formError}</p>
                )}

                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-extrabold tracking-widest text-xs rounded-xl shadow-lg uppercase transition-all duration-150 transform hover:translate-y-[-1px] cursor-pointer"
                  >
                    Authorize Payment (Success Simulation)
                  </button>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStep('fail')}
                      className="w-1/2 py-2 border border-red-500/25 hover:bg-red-500/5 text-red-400 text-[10px] font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      🧪 Simulate Error Code
                    </button>
                    <button
                      type="button"
                      onClick={cancelTransaction}
                      className="w-1/2 py-2 border border-white/10 hover:bg-white/5 text-slate-400 text-[10px] font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      Abandon Gateway
                    </button>
                  </div>
                </div>

              </form>
            </div>

            {/* Invoicing detail panel */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#0c1424]/90 rounded-3xl p-5 border border-white/10 shadow-md">
                <h3 className="text-xs font-bold tracking-wider uppercase font-mono text-slate-450">Checkout Summary</h3>
                
                {/* Product spec summary */}
                <div className="flex gap-3.5 mt-4 items-center">
                  <img
                    src={sslPayload.product.image}
                    alt={sslPayload.product.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-lg object-cover border border-white/5 bg-slate-900"
                  />
                  <div className="flex-1 truncate">
                    <span className="block text-xs font-extrabold text-white truncate">{sslPayload.product.name}</span>
                    <span className="block text-[10px] font-mono text-slate-450">Qty: 1</span>
                  </div>
                  <span className="text-xs font-bold text-white font-mono">${productPrice.toFixed(2)}</span>
                </div>

                <div className="border-t border-white/5 pt-4 mt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Base Amount</span>
                    <span className="font-mono">${productPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Flat shipping fee</span>
                    <span className="font-mono">${shippingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold border-t border-white/5 pt-2 text-sm">
                    <span>Total USD</span>
                    <span className="font-mono text-cyan-400">${totalUSD.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#22d3ee] font-bold bg-[#22d3ee]/10 p-2 rounded-lg border border-[#22d3ee]/10">
                    <span>Convergent BDT ({rate}x)</span>
                    <span className="font-mono">{totalBDT} BDT</span>
                  </div>
                </div>
              </div>

              {/* Security info disclaimer badge */}
              <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-[11px] text-yellow-350 leading-relaxed">
                🛡️ **Simulator Notice:** This payment stream operates securely inside sandbox environment. Enter any card details or simulated mobile wallet pin safely. Click **Authorize** to successfully place the order.
              </div>
            </div>

          </div>
        )}

      </main>

      {/* SSLCommerz small branded footer */}
      <footer className="text-center py-6 text-[10px] text-slate-500 font-mono border-t border-white/5 bg-slate-950 mt-12 w-full">
        SSLCommerz Secure Engine v4.81. All operations encrypted. Dhaka, Bangladesh.
      </footer>

    </div>
  );
};
