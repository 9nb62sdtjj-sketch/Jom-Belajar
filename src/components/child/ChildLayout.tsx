import React from 'react';
import { Sparkles, ArrowLeft, Star, Globe, History, Home } from 'lucide-react';
import { ChildProfile } from '../../types';

interface ChildLayoutProps {
  child: ChildProfile;
  activeNav: 'home' | 'world' | 'exercise' | 'history';
  onNavChange: (nav: 'home' | 'world' | 'history') => void;
  onOpenParent: () => void;
  children: React.ReactNode;
}

export const ChildLayout: React.FC<ChildLayoutProps> = ({
  child,
  activeNav,
  onNavChange,
  onOpenParent,
  children
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-100 to-amber-50 flex flex-col font-sans text-slate-800 relative overflow-hidden">
      {/* Top Header */}
      <header className="bg-white/90 backdrop-blur-md border-b-2 border-sky-200 sticky top-0 z-30 shadow-sm px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          {/* Logo & Home Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavChange('home')}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black px-3.5 py-2 rounded-2xl shadow-sm hover:scale-105 active:scale-95 transition"
            >
              <span className="text-xl">🧮</span>
              <span className="text-sm font-black tracking-tight hidden sm:inline">JOM BELAJAR</span>
            </button>

            {activeNav !== 'home' && (
              <button
                onClick={() => onNavChange('home')}
                className="bg-white hover:bg-slate-100 p-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 transition"
              >
                <Home className="w-4 h-4 text-sky-600" />
                <span className="hidden sm:inline">Main Menu</span>
              </button>
            )}
          </div>

          {/* Child Profile & Star Balance */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-amber-100/80 border-2 border-amber-300 px-3.5 py-1.5 rounded-full shadow-sm">
              <span className="text-xl animate-pulse">⭐</span>
              <span className="text-base font-black text-amber-950">{child.starBalance.toLocaleString()}</span>
            </div>

            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border-2 border-sky-300 shadow-sm">
              <img
                src={child.avatarUrl}
                alt={child.name}
                className="w-7 h-7 rounded-full object-cover border border-amber-400"
              />
              <span className="text-xs font-black text-indigo-950 hidden sm:inline">{child.name}</span>
            </div>

            <button
              onClick={onOpenParent}
              className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-[11px] px-3 py-1.5 rounded-full border border-slate-300 transition"
            >
              Parent Mode
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6">{children}</main>
    </div>
  );
};
