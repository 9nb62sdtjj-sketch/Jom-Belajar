import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Play, Award, BookOpen, Clock, DollarSign, Shapes, RotateCcw } from 'lucide-react';
import { ChildProfile, Exercise } from '../../types';

interface MathematicsWorldProps {
  child: ChildProfile;
  assignedExercises: Exercise[];
  onStartExercise: (ex: Exercise) => void;
  onSelectPracticeTopic: (topicCode: string) => void;
}

export const MathematicsWorld: React.FC<MathematicsWorldProps> = ({
  child,
  assignedExercises,
  onStartExercise,
  onSelectPracticeTopic
}) => {
  const worldTopics = [
    { code: '1.0', name: 'Nombor Hingga 100', icon: '🔢', color: 'bg-amber-400 text-amber-950 border-amber-500' },
    { code: '2.0', name: 'Tambah & Tolak', icon: '➕', color: 'bg-emerald-400 text-emerald-950 border-emerald-500' },
    { code: '3.0', name: 'Pecahan (Half/Quarter)', icon: '🍕', color: 'bg-rose-400 text-rose-950 border-rose-500' },
    { code: '4.0', name: 'Wang Ringgit & Sen', icon: '🪙', color: 'bg-yellow-400 text-yellow-950 border-yellow-500' },
    { code: '5.0', name: 'Masa & Waktu (Jam)', icon: '⏰', color: 'bg-indigo-400 text-indigo-950 border-indigo-500' },
    { code: '7.0', name: 'Bentuk 2D & 3D', icon: '🔷', color: 'bg-sky-400 text-sky-950 border-sky-500' }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Mathematics World Title Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-sky-800 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden text-center">
        <span className="text-5xl animate-bounce inline-block mb-2">🪐</span>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">DUNIA MATEMATIK</h1>
        <p className="text-sky-200 font-bold text-xs sm:text-sm mt-1 max-w-md mx-auto">
          Pilih topik kegemaran anda dan kumpul lebih banyak bintang!
        </p>
      </div>

      {/* World Topics Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-indigo-950 flex items-center gap-2">
          <span>🌟</span>
          <span>Pilih Topik Matematik</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {worldTopics.map(t => (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              key={t.code}
              onClick={() => onSelectPracticeTopic(t.code)}
              className={`p-6 rounded-3xl border-4 shadow-lg flex flex-col items-center text-center cursor-pointer transition-all ${t.color}`}
            >
              <span className="text-5xl mb-2">{t.icon}</span>
              <span className="text-xs font-black uppercase tracking-wider opacity-80">Topik {t.code}</span>
              <h3 className="text-lg font-black mt-1 leading-snug">{t.name}</h3>
              <div className="mt-4 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-extrabold text-slate-900 shadow-sm flex items-center gap-1">
                <span>Mula Latihan</span>
                <span>→</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
