import React from 'react';
import { motion } from 'motion/react';
import { Play, Globe, Sparkles, Star, ChevronRight, Award } from 'lucide-react';
import { ChildProfile, Exercise } from '../../types';

interface ChildHomeProps {
  child: ChildProfile;
  assignedExercises: Exercise[];
  onStartExercise: (ex: Exercise) => void;
  onOpenMathWorld: () => void;
}

export const ChildHome: React.FC<ChildHomeProps> = ({
  child,
  assignedExercises,
  onStartExercise,
  onOpenMathWorld
}) => {
  const currentAssignment = assignedExercises[0];

  return (
    <div className="space-y-8 max-w-3xl mx-auto py-4">
      {/* Welcome Hero Header */}
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-sky-500 via-indigo-600 to-indigo-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-5">
          <div className="relative">
            <img
              src={child.avatarUrl}
              alt={child.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-amber-300 shadow-lg"
            />
            <span className="absolute -bottom-2 -right-2 text-3xl">⭐</span>
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-amber-300 mb-1 border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Matematik Tahun 1</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">Selamat Datang, {child.name}!</h1>
            <p className="text-sky-100 font-bold text-sm mt-1">Mari belajar Matematik bersama hari ini!</p>
          </div>
        </div>

        {/* Big Star Badge */}
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center shrink-0">
          <p className="text-xs font-bold text-sky-200 uppercase tracking-wider">Bintang Saya</p>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-3xl">⭐</span>
            <span className="text-3xl font-black text-amber-300">{child.starBalance.toLocaleString()}</span>
          </div>
        </div>
      </motion.div>

      {/* Main Hero Card: MY ASSIGNMENTS */}
      <motion.section
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-4 border-amber-300 relative space-y-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🧮</span>
            <div>
              <h2 className="text-2xl font-black text-indigo-950 uppercase tracking-wide">MY ASSIGNMENTS</h2>
              <p className="text-xs font-bold text-slate-500">Latihan khas daripada Ibu Bapa</p>
            </div>
          </div>

          {assignedExercises.length > 0 && (
            <span className="bg-amber-100 text-amber-950 font-black text-xs px-3 py-1 rounded-full border border-amber-300">
              {assignedExercises.length} Tugasan
            </span>
          )}
        </div>

        {/* Active Hero Assignment Card */}
        {currentAssignment ? (
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-200 shadow-sm space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-black text-amber-900 bg-amber-200 px-3 py-1 rounded-md inline-block mb-2">
                  {currentAssignment.topic}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">{currentAssignment.title}</h3>
                <p className="text-xs font-bold text-slate-600 mt-1">
                  {currentAssignment.questionCount} Soalan • {currentAssignment.difficulty.toUpperCase()}
                </p>
              </div>
            </div>

            <button
              onClick={() => onStartExercise(currentAssignment)}
              className="w-full py-4 px-8 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xl rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 border-2 border-emerald-300 cursor-pointer"
            >
              <Play className="w-6 h-6 fill-white" />
              <span>CONTINUE / MULA LATIHAN</span>
            </button>
          </div>
        ) : (
          <div className="p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 text-center space-y-2">
            <span className="text-4xl">🎉</span>
            <p className="text-base font-black text-slate-800">Semua Tugasan Telah Selesai!</p>
            <p className="text-xs text-slate-500 font-medium">Syifa boleh menerokai Dunia Matematik di bawah!</p>
          </div>
        )}
      </motion.section>

      {/* MATHEMATICS WORLD Portal Card */}
      <motion.section
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <button
          onClick={onOpenMathWorld}
          className="w-full p-6 sm:p-8 bg-gradient-to-r from-sky-600 to-indigo-700 hover:from-sky-700 hover:to-indigo-800 text-white rounded-3xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-between border-4 border-sky-300 text-left group"
        >
          <div className="flex items-center gap-4">
            <span className="text-5xl group-hover:rotate-12 transition-transform duration-300">🪐</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-sky-400/30 text-sky-200 font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                  Explore Learning World
                </span>
              </div>
              <h2 className="text-2xl font-black mt-1">MATHEMATICS WORLD</h2>
              <p className="text-xs text-sky-100 font-medium mt-0.5">
                Nombor • Bentuk • Wang • Jam • Permainan
              </p>
            </div>
          </div>

          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white font-black group-hover:translate-x-1 transition-transform">
            <ChevronRight className="w-6 h-6" />
          </div>
        </button>
      </motion.section>
    </div>
  );
};
