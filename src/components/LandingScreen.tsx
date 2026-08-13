import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield, GraduationCap, Play } from 'lucide-react';

interface LandingScreenProps {
  onStartChild: () => void;
  onOpenParentAuth: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onStartChild, onOpenParentAuth }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-200 to-indigo-100 flex flex-col justify-between p-4 sm:p-6 overflow-hidden relative font-sans">
      {/* Decorative Floating Elements */}
      <div className="absolute top-10 left-10 text-4xl animate-bounce opacity-80 pointer-events-none">⭐</div>
      <div className="absolute top-20 right-12 text-5xl animate-pulse opacity-70 pointer-events-none">🔢</div>
      <div className="absolute bottom-32 left-8 text-4xl opacity-80 pointer-events-none">🎈</div>
      <div className="absolute top-1/3 right-8 text-4xl opacity-75 pointer-events-none">📐</div>

      {/* Header Brand */}
      <header className="pt-6 text-center z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full shadow-lg border border-sky-200 mb-2"
        >
          <Sparkles className="w-5 h-5 text-amber-500 fill-amber-400" />
          <span className="text-xs font-black tracking-widest text-sky-800 uppercase">Matematik Tahun 1</span>
        </motion.div>

        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-4xl sm:text-6xl font-black text-indigo-950 tracking-tight drop-shadow-sm mt-1"
        >
          JOM BELAJAR
        </motion.h1>
        <p className="text-sky-900 font-medium text-sm sm:text-base mt-1">
          Personal Mathematics World for Children
        </p>
      </header>

      {/* Main Center Character & Visual Hero */}
      <main className="flex-1 flex flex-col items-center justify-center my-6 text-center z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative group cursor-pointer"
          onClick={onStartChild}
        >
          {/* Character Background Halo */}
          <div className="absolute -inset-4 bg-gradient-to-r from-amber-300 via-sky-300 to-indigo-300 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition duration-300 animate-pulse"></div>

          {/* Child Character Illustration Container */}
          <div className="relative bg-white/95 p-6 sm:p-8 rounded-full shadow-2xl border-4 border-white flex flex-col items-center justify-center w-56 h-56 sm:w-64 sm:h-64">
            <span className="text-7xl sm:text-8xl select-none transform group-hover:scale-110 transition-transform duration-300">
              👧🏻
            </span>
            <div className="mt-2 bg-amber-100 text-amber-900 font-black text-xs px-3 py-1 rounded-full border border-amber-300 shadow-sm flex items-center gap-1">
              <span>Syifa Afiyah</span>
              <span>⭐ 850</span>
            </div>
          </div>
        </motion.div>

        {/* Start Learning Big Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8 w-full max-w-xs"
        >
          <button
            onClick={onStartChild}
            className="w-full py-4 px-8 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xl rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 border-2 border-emerald-300"
          >
            <Play className="w-6 h-6 fill-white" />
            <span>START LEARNING</span>
          </button>
        </motion.div>
      </main>

      {/* Footer Secondary Button - PARENT */}
      <footer className="pb-4 flex justify-center z-10">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          onClick={onOpenParentAuth}
          className="bg-white/80 hover:bg-white text-indigo-900 hover:text-indigo-950 px-6 py-2.5 rounded-full shadow-md hover:shadow-lg font-bold text-sm flex items-center gap-2 border border-indigo-200 backdrop-blur-sm transition-all"
        >
          <Shield className="w-4 h-4 text-indigo-600" />
          <span>PARENT MODE</span>
        </motion.button>
      </footer>
    </div>
  );
};
