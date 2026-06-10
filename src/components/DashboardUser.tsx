import React, { useState, useEffect } from "react";
import { useShop } from "../context/ShopContext";
import { Order } from "../types";
import { User, Phone, MapPin, ClipboardList, ShieldAlert, Key, RefreshCw, AlertCircle, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";

export const DashboardUser: React.FC = () => {
  const { currentUser, setupPassword, resetPassword } = useShop();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');

  // Password Setup States (when passwordSet is false)
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [setupError, setSetupError] = useState("");
  const [setupSuccess, setSetupSuccess] = useState("");

  // Control Reset Password State
  const [isResetting, setIsResetting] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirm, setResetConfirm] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetSuccess, setResetSuccess] = useState("");

  const fetchUserOrders = async () => {
    if (!currentUser) return;
    setLoadingOrders(true);
    try {
      const res = await fetch(`/api/orders/user/${currentUser.email}`);
      if (res.ok) {
        const data = await res.json();
        // Sort newest first
        data.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setOrders(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    fetchUserOrders();
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="text-center py-20 bg-stone-50 min-h-[60vh] flex items-center justify-center">
        <p className="text-stone-500">Sign in to view your dashboard.</p>
      </div>
    );
  }

  const handleSetupPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSetupError("");
    setSetupSuccess("");

    if (!newPassword || newPassword.length < 4) {
      setSetupError("Password must be at least 4 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setSetupError("Passwords do not match.");
      return;
    }

    const success = await setupPassword(currentUser.id, newPassword);
    if (success) {
      setSetupSuccess("Your account is now secured! The options to init passwords has been disabled.");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      setSetupError("Failed to configure password. Please retry.");
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError("");
    setResetSuccess("");

    if (!oldPassword || !resetNewPassword) {
      setResetError("Please fill out all fields.");
      return;
    }
    if (resetNewPassword.length < 4) {
      setResetError("New password must be at least 4 characters.");
      return;
    }
    if (resetNewPassword !== resetConfirm) {
      setResetError("New passwords do not match.");
      return;
    }

    const result = await resetPassword(currentUser.id, oldPassword, resetNewPassword);
    if (result.success) {
      setResetSuccess("Password updated successfully! Redirecting you to login...");
      setOldPassword("");
      setResetNewPassword("");
      setResetConfirm("");
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } else {
      setResetError(result.error || "Password reset failed.");
    }
  };

  // Helper payment classes
  const getPayStatusStyle = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      default: return 'bg-yellow-50 text-yellow-750 border-yellow-100';
    }
  };

  const getOrderStatusStyle = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-emerald-500 text-white';
      case 'shipped': return 'bg-indigo-500 text-white';
      case 'processing': return 'bg-blue-500 text-white';
      case 'cancelled': return 'bg-red-500 text-white';
      default: return 'bg-amber-500 text-white';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 font-sans text-left">
      
      {/* Upper Branded welcome space */}
      <div className="bg-[#0c1424]/90 border border-white/10 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl mb-10">
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-black">Authorized Access Portal</span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Greetings, {currentUser.name}!
          </h1>
          <p className="text-xs text-slate-400 font-light font-sans">
            Check your verified orders, delivery progress tracks, and secure your credentials here.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
              activeTab === 'orders' 
                ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-white" 
                : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
            }`}
          >
            Orders Activity
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
              activeTab === 'profile' 
                ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-white" 
                : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
            }`}
          >
            My Profile Spec
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-white">
        
        {/* Left main pane */}
        <div className="lg:col-span-8 space-y-6">
          
          {activeTab === 'orders' ? (
            /* Orders history view */
            <div className="space-y-5">
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-indigo-400" />
                <span>My Historical Purchases</span>
              </h2>

              {loadingOrders ? (
                <div className="py-12 text-center bg-white/[0.02] border border-white/10 rounded-2xl text-xs text-slate-400 font-mono">
                  Loading order records...
                </div>
              ) : orders.length === 0 ? (
                <div className="py-16 text-center bg-white/[0.02] rounded-3xl border border-white/10 p-8 space-y-4">
                  <span className="block text-4xl">🛒</span>
                  <p className="text-sm font-semibold text-white">No active purchases found</p>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    You haven't ordered any gadgets yet. Explore our home and kitchen collection, click Order Now, and see records here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/10 hover:border-white/15 transition duration-200 overflow-hidden">
                      
                      {/* Order Banner */}
                      <div className="bg-slate-900/60 px-5 py-4 border-b border-white/5 flex flex-wrap justify-between items-center gap-3">
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-1 bg-white/10 text-white font-mono text-xs font-bold rounded-lg uppercase border border-white/5">
                            {order.id}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${order.paymentStatus === 'paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                            {order.paymentStatus === 'paid' ? "Paid SECURED" : "COD PENDING"}
                          </span>
                          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-indigo-600 text-white">
                            {order.orderStatus}
                          </span>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="p-5 space-y-4">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex gap-4 items-center">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="h-12 w-12 rounded-lg object-cover bg-slate-900 border border-white/10"
                            />
                            <div className="flex-1 truncate text-left">
                              <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                              <p className="text-[10px] font-mono text-slate-400 font-semibold mt-0.5">Quantity: {item.quantity}</p>
                            </div>
                            <span className="text-xs font-bold font-mono text-cyan-400">${item.price.toFixed(2)}</span>
                          </div>
                        ))}

                        {/* Order Address & totals summary */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-4 mt-4 text-xs items-end">
                          <div className="space-y-1">
                            <span className="block text-[10px] font-mono text-slate-500 uppercase leading-none">Shipment coordinates</span>
                            <p className="text-slate-300 leading-relaxed font-light mt-1 flex items-start gap-1">
                              <MapPin className="h-3 w-3 mt-0.5 text-indigo-400 shrink-0" />
                              <span className="line-clamp-2">{order.address}</span>
                            </p>
                          </div>

                          <div className="space-y-1.5 text-right sm:border-l sm:border-white/5 sm:pl-4">
                            <div className="flex text-[11px] text-slate-400 justify-between">
                              <span>Shipping Charge</span>
                              <span className="font-mono">${order.shippingFee.toFixed(2)}</span>
                            </div>
                            <div className="flex text-xs text-white font-bold justify-between">
                              <span>Invoiced Grand Total</span>
                              <span className="font-mono text-sm text-cyan-400">${order.total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* User profile view */
            <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-sm space-y-6 text-white text-left">
              <h2 className="text-lg font-extrabold text-white">Account Specifications</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono text-[#a5b4fc] uppercase leading-none">Authorized Email</span>
                  <span className="block text-sm font-semibold text-white mt-1">{currentUser.email}</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono text-[#a5b4fc] uppercase leading-none">Client Id Code</span>
                  <span className="block text-sm font-mono text-slate-400 mt-1 leading-none">{currentUser.id}</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono text-[#a5b4fc] uppercase leading-none">Courier Telephone</span>
                  <span className="block text-sm font-semibold text-white mt-1 flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-slate-550" />
                    <span>{currentUser.phone || "Not configured"}</span>
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono text-[#a5b4fc] uppercase leading-none">Shipping Registry</span>
                  <span className="block text-sm font-semibold text-white mt-1 flex items-start gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-550 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{currentUser.address || "Not configured"}</span>
                  </span>
                </div>
              </div>

              {/* Reset Password block */}
              {currentUser.passwordSet && (
                <div className="border-t border-white/5 pt-6">
                  {!isResetting ? (
                    <button
                      onClick={() => setIsResetting(true)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 text-xs font-bold text-slate-300 tracking-wider uppercase rounded-xl hover:bg-white/10 cursor-pointer transition-colors"
                    >
                      <Key className="h-4 w-4 text-indigo-400" />
                      <span>Request Password Update</span>
                    </button>
                  ) : (
                    <form onSubmit={handleResetPassword} className="space-y-4 max-w-md bg-slate-900/40 rounded-2xl border border-white/10 p-5 mt-2 text-left">
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <span className="text-xs font-bold text-white font-mono">Password reset workflow</span>
                        <button
                          type="button"
                          onClick={() => { setIsResetting(false); setResetError(""); setResetSuccess(""); }}
                          className="text-[10px] font-semibold text-slate-400 hover:text-white uppercase transition-colors"
                        >
                          Hide Form
                        </button>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-300">Old Assigned Password</label>
                        <input
                          type="password"
                          required
                          value={oldPassword}
                          onChange={(e) => setOldPassword(e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white focus:border-indigo-500/50 focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-300">Enter New Password</label>
                        <input
                          type="password"
                          required
                          value={resetNewPassword}
                          onChange={(e) => setResetNewPassword(e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white focus:border-indigo-500/50 focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-300">Revalidate New Password</label>
                        <input
                          type="password"
                          required
                          value={resetConfirm}
                          onChange={(e) => setResetConfirm(e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white focus:border-indigo-500/50 focus:outline-hidden"
                        />
                      </div>

                      {resetError && (
                        <p className="text-xs text-red-400 font-semibold">{resetError}</p>
                      )}
                      
                      {resetSuccess && (
                        <p className="text-xs text-emerald-400 font-semibold">{resetSuccess}</p>
                      )}

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-400 hover:brightness-110 text-white rounded-lg text-xs font-bold tracking-wider uppercase transition cursor-pointer"
                      >
                        Re-assign Secret Credentials
                      </button>
                    </form>
                  )}
                </div>
              )}

            </div>
          )}

        </div>

        {/* Right side background action panel */}
        <div className="lg:col-span-4 space-y-6 text-left">
          
          {/* Welcome Background account explanation block */}
          <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-3xl space-y-4">
            <h3 className="font-extrabold text-sm text-indigo-300 flex items-center gap-1.5">
              <CheckCircle2 className="h-5 w-5 text-indigo-400" />
              <span>Background Registry</span>
            </h3>
            <p className="text-xs text-slate-300 font-light leading-relaxed">
              We care deeply about frictionless commerce. When you completed your first purchase, our automated micro-engine generated this credentials panel for you under <strong>{currentUser.email}</strong>.
            </p>
          </div>

          {/* First time set password setup! Hidden if user passwordSet is true */}
          {!currentUser.passwordSet && (
            <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 border border-indigo-550/30 shadow-md space-y-4">
              <div className="flex gap-2 text-indigo-400 items-start">
                <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-mono text-white">Secure Your Profile</h3>
                  <p className="text-[11px] text-slate-400 mt-1 font-light leading-relaxed">
                    Set up your secret log-in password. Note that this step will <strong>completely disappear</strong> once initialized.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSetupPassword} className="space-y-3.5 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-300">Assign Secret Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Min 4 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white focus:border-indigo-500/50 focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-300">Confirm Assigned Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Repeat password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white focus:border-indigo-500/50 focus:outline-hidden"
                  />
                </div>

                {setupError && (
                  <p className="text-xs text-red-500 font-semibold">{setupError}</p>
                )}

                {setupSuccess && (
                  <p className="text-xs text-emerald-400 font-semibold">{setupSuccess}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-bold uppercase tracking-wider text-[10px] rounded-xl hover:brightness-110 transition shadow-md cursor-pointer"
                >
                  Activate Secret Password
                </button>
              </form>
            </div>
          )}

          {/* Quick FAQ info panel */}
          <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-5">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-widest font-mono">Customer FAQ</h4>
            <div className="space-y-3.5 mt-4 text-[11px] text-slate-300">
              <div className="space-y-1">
                <span className="block font-bold text-indigo-300">What is my login email?</span>
                <span className="block text-slate-400 leading-normal">Your login email has been set to the exact email address you entered during checkout: <strong>{currentUser.email}</strong>.</span>
              </div>
              <div className="space-y-1 border-t border-white/5 pt-3">
                <span className="block font-bold text-indigo-300">Is cash on delivery safe?</span>
                <span className="block text-slate-400 leading-normal">Yes! You only hand over the payment once you inspect the sealed parcel package.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
