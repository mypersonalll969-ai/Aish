import React, { useState } from 'react';
import { Store, Sparkles, Copy, Check, Bell, Smartphone, Monitor, ShieldCheck, Sun, Moon, ArrowUpRight, Zap } from 'lucide-react';
import { CreatorProfile } from '../types';

interface HeaderProps {
  profile: CreatorProfile;
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  onOpenOnboarding: () => void;
  onOpenStorePreview: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  isMobileFrame,
  setIsMobileFrame,
  isDarkMode,
  setIsDarkMode,
  onOpenOnboarding,
  onOpenStorePreview
}) => {
  const [copied, setCopied] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);

  const storeUrl = `creatorkart.in/${profile.handle}`;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(`https://${storeUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-purple-500/10 bg-slate-950/80 backdrop-blur-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Logo & Store Link */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 font-syne font-extrabold text-xl tracking-wider">
              CK
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-syne font-bold text-lg text-white tracking-tight">CreatorKart</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30">
                  INDIA
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">India's #1 Creator Commerce</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 ml-4 pl-4 border-l border-slate-800">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:border-purple-500/40 transition">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-mono text-purple-300">{storeUrl}</span>
              <button 
                onClick={handleCopyUrl} 
                className="ml-1 text-slate-400 hover:text-white p-1 rounded transition"
                title="Copy Store Link"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <button
              onClick={onOpenStorePreview}
              className="flex items-center gap-1 text-xs font-medium text-purple-400 hover:text-purple-300 transition px-2 py-1"
            >
              Live Bio Store <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Device Frame Switcher */}
          <div className="hidden md:flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setIsMobileFrame(false)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                !isMobileFrame 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setIsMobileFrame(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                isMobileFrame 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile View</span>
            </button>
          </div>

          {/* Quick Onboarding / Add Product */}
          <button
            onClick={onOpenOnboarding}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-purple-600/25 transition active:scale-95"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">Creator Setup</span>
          </button>

          {/* Notifications Dropdown Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-purple-500/30 transition"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-purple-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-bounce">
                3
              </span>
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel p-4 shadow-2xl border border-purple-500/20 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" /> Live Sales Activity
                  </h4>
                  <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full font-semibold">
                    UPI Instant
                  </span>
                </div>
                <div className="space-y-3 mt-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <p className="font-semibold text-emerald-400">🎉 New UPI Sale! +₹499</p>
                    <p className="text-slate-300 mt-0.5">Vikramaditya bought Notion OS 2.0</p>
                    <p className="text-[10px] text-slate-500 mt-1">12 minutes ago • GPay</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <p className="font-semibold text-purple-400">🗓️ 1:1 Call Booked! +₹1,499</p>
                    <p className="text-slate-300 mt-0.5">Ananya booked Strategy Audit Call</p>
                    <p className="text-[10px] text-slate-500 mt-1">45 minutes ago • PhonePe</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <p className="font-semibold text-indigo-400">📄 GST Invoice Generated</p>
                    <p className="text-slate-300 mt-0.5">CK-INV-2026-88194 sent via email</p>
                    <p className="text-[10px] text-slate-500 mt-1">2 hours ago</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Badge */}
          <div className="flex items-center gap-2 pl-1">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-8 h-8 rounded-full object-cover border-2 border-purple-500/50"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
