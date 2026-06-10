import React from "react";
import { useShop } from "../context/ShopContext";
import { Cpu, LogIn, LayoutDashboard, LogOut, Home, Key } from "lucide-react";

export const Navbar: React.FC = () => {
  const { currentUser, logout, activeView, setView } = useShop();

  return (
    <nav className="sticky top-0 z-[40] w-full border-b border-white/5 bg-slate-950/30 backdrop-blur-md transition-all duration-300 text-white">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <button
          onClick={() => setView("home")}
          className="flex items-center gap-2.5 group text-left cursor-pointer transition-transform hover:scale-[1.01]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/20 transition-all duration-300">
            <Cpu className="h-5 w-5 transition-transform group-hover:rotate-12" />
          </div>
          <div>
            <span className="block font-sans text-lg font-bold tracking-tight text-white uppercase">
              Omni<span className="text-indigo-400">Gadget</span>
            </span>
            <span className="block text-[10px] font-mono tracking-widest text-[#a5b4fc] uppercase">
              Curated Glass Setup
            </span>
          </div>
        </button>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* Home Button */}
          <button
            onClick={() => setView("home")}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
              activeView === "home"
                ? "bg-white/10 text-white font-semibold"
                : "text-slate-350 hover:text-white hover:bg-white/5"
            }`}
          >
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">Shop</span>
          </button>

          {currentUser ? (
            <>
              {/* Dashboard Direct Route */}
              <button
                onClick={() => setView(currentUser.isAdmin ? "admin-dashboard" : "user-dashboard")}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeView.includes("dashboard")
                    ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-semibold"
                    : "text-slate-350 hover:text-white hover:bg-white/5"
                }`}
              >
                <LayoutDashboard className="h-4 w-4 text-indigo-450" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>

              {/* User Account Info Tag */}
              <div className="hidden md:flex flex-col items-end border-l border-white/10 pl-4">
                <span className="text-xs font-semibold text-slate-100 leading-tight">
                  {currentUser.name}
                </span>
                <span className="text-[10px] font-mono text-slate-450">
                  {currentUser.isAdmin ? "Administrator" : "Customer Account"}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={logout}
                title="Log Out"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition-all duration-150 hover:border-red-500/30 hover:text-red-400 hover:bg-red-500/5 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            /* Login Entry */
            <button
              onClick={() => setView("login")}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer shadow-xs ${
                activeView === "login"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
              }`}
            >
              <LogIn className="h-4 w-4" />
              <span>Sign In / Profile</span>
            </button>
          )}

        </div>
      </div>
    </nav>
  );
};
