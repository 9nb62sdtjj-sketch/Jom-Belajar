import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Award, CheckCircle2, XCircle, Home, RotateCcw } from 'lucide-react';
import { ExerciseSubmission } from '../../types';

interface ChildResultsScreenProps {
  submission: ExerciseSubmission;
  onHome: () => void;
}

export const ChildResultsScreen: React.FC<ChildResultsScreenProps> = ({ submission, onHome }) => {
  const percentage = Math.round((submission.score / submission.totalQuestions) * 100);

  return (
    <div className="max-w-2xl mx-auto py-4 space-y-6">
      {/* Celebratory Banner */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 rounded-3xl p-6 sm:p-8 text-center text-amber-950 shadow-xl border-4 border-amber-200 space-y-4"
      >
        <div className="text-6xl animate-bounce">🎉</div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight uppercase">
          {percentage >= 80 ? 'SYABAS & TAHNIAH!' : 'SYABAS! TERUSKAN USAHA!'}
        </h1>
        <p className="text-sm font-bold text-amber-900 max-w-md mx-auto">
          {submission.feedbackText || 'Latihan yang sangat baik! Anda telah belajar sesuatu yang baharu hari ini.'}
        </p>

        {/* Score & Stars Earned */}
        <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto pt-2">
          <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-sm">
            <p className="text-[10px] font-black uppercase text-slate-500">Markah Soalan</p>
            <p className="text-3xl font-black text-slate-900 mt-1">
              {submission.score} / {submission.totalQuestions}
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-sm">
            <p className="text-[10px] font-black uppercase text-amber-800">Bintang Diperoleh</p>
            <div className="flex items-center justify-center gap-1 mt-1">
              <span className="text-2xl">⭐</span>
              <span className="text-3xl font-black text-amber-600">+{submission.starsAwarded}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Answer Review Section */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">Semakan Jawapan & Penerangan</h2>

        <div className="space-y-3">
          {submission.answers.map((ans, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border-2 text-xs space-y-1.5 ${
                ans.isCorrect
                  ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/80 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-[10px] flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span>Soalan {idx + 1}</span>
                </span>
                {ans.isCorrect ? (
                  <span className="text-emerald-700 font-extrabold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Betul
                  </span>
                ) : (
                  <span className="text-amber-800 font-extrabold flex items-center gap-1">
                    <XCircle className="w-4 h-4 text-amber-600" /> Jawapan Tepat: {ans.correctAnswer}
                  </span>
                )}
              </div>

              <p className="font-semibold text-slate-800">Jawapan Anda: {ans.childAnswer || 'Tiada'}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Return to Home Button */}
      <button
        onClick={onHome}
        className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-base rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
      >
        <Home className="w-5 h-5" />
        <span>KEMBALI KE UTAMA</span>
      </button>
    </div>
  );
};
