import React, { useState } from "react";
import { useShop } from "../context/ShopContext";
import { ShieldAlert, Mail, Lock, UserCheck, Key, RefreshCw, Sparkles, HelpCircle } from "lucide-react";

export const LoginModal: React.FC = () => {
  const { login, setView } = useShop();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login(email, password || undefined);
      if (result.success) {
        // ShopContext automatically syncs active view based on user status!
      } else {
        setError(result.error || "Autofill check failed. Please review credentials.");
      }
    } catch {
      setError("Network or server connection failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutofill = (type: 'user' | 'admin') => {
    setError("");
    if (type === 'admin') {
      setEmail("admin@example.com");
      setPassword("admin123");
    } else {
      setEmail("muntasir@example.com");
      setPassword("user123");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex justify-center items-center min-h-[75vh]">
      
      {/* Login Card Stage */}
      <div className="w-full max-w-md bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl overflow-hidden text-left text-white animate-fade-in">
        
        {/* Card Header banner */}
        <div className="bg-[#0c1424]/90 p-6 sm:p-8 text-white text-center space-y-1 relative border-b border-white/5">
          <div className="absolute top-4 right-4 animate-pulse">
            <Sparkles className="h-4 w-4 text-cyan-400 fill-cyan-400" />
          </div>
          <span className="block text-[9px] uppercase font-mono tracking-widest text-indigo-300 font-black">Secure Authentication</span>
          <h2 className="text-xl font-bold tracking-tight text-white uppercase mt-1">Authorized Profile Gate</h2>
          <p className="text-[11px] text-slate-400 font-light px-2 mt-2 leading-relaxed">
            Enter your credentials to manage products, adjust admin settings, or review your historical gadget orders.
          </p>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Quick Credential Autofill widget requested by user */}
          <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl space-y-3">
            <div className="flex gap-1.5 items-center">
              <UserCheck className="h-4 w-4 text-indigo-400" />
              <span className="text-[10px] uppercase font-mono font-bold text-indigo-300">Reviewers Credential Autofill</span>
            </div>
            
            <p className="text-[10px] text-slate-350 leading-normal font-light">
              We seeded test accounts. Click below to instantly log in as a User or Store Administrator:
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleAutofill('user')}
                className="py-2 px-3 bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-mono font-bold text-white rounded-xl transition text-center cursor-pointer shadow-xs"
              >
                👤 Customer Test
              </button>
              
              <button
                type="button"
                onClick={() => handleAutofill('admin')}
                className="py-2 px-3 bg-gradient-to-r from-indigo-500 to-cyan-400 hover:brightness-110 text-white border border-transparent text-[10px] font-mono font-bold rounded-xl transition text-center cursor-pointer shadow-xs"
              >
                🔐 Administrator Test
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                <span>Primary Profile Email</span>
              </label>
              <input
                type="email"
                required
                placeholder="name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-indigo-500/50 focus:outline-hidden"
              />
            </div>

            {/* Password field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 justify-between">
                <div className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                  <span>Account Password</span>
                </div>
                <span className="text-[9px] text-slate-500 font-mono italic">Optional if first login</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-indigo-500/50 focus:outline-hidden"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-[11px] text-red-300 font-semibold">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-bold tracking-wider text-xs rounded-xl hover:brightness-110 uppercase transition shadow-md cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Authing record..." : "Secure Account Lock-In"}
            </button>

          </form>

          {/* Background notice footer */}
          <div className="border-t border-white/5 pt-4 text-center">
            <span className="inline-flex gap-1 items-center text-[10px] text-slate-500 font-mono">
              <HelpCircle className="h-3 w-3" />
              <span>Background registry active.</span>
            </span>
            <p className="text-[10px] text-slate-450 mt-1 max-w-[280px] mx-auto leading-normal">
              If checkout was finished, checkout email serves as direct log-in handle. Enter email and click login.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
