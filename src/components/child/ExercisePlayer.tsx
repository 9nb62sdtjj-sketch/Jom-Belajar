import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, ArrowRight, ArrowLeft, CheckCircle2, Shield, AlertCircle } from 'lucide-react';
import { Exercise, Question, QuestionAnswer } from '../../types';
import { StimulusRenderer } from '../common/StimulusRenderer';

interface ExercisePlayerProps {
  exercise: Exercise;
  childId: string;
  onFinishSubmission: (submission: any) => void;
  onCancel: () => void;
}

export const ExercisePlayer: React.FC<ExercisePlayerProps> = ({
  exercise,
  childId,
  onFinishSubmission,
  onCancel
}) => {
  const questions: Question[] = exercise.questions || [];
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showAskParentModal, setShowAskParentModal] = useState<boolean>(false);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const currentQ = questions[currentIndex];
  const totalQ = questions.length;

  const handleSelectAnswer = (qId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [qId]: answer }));
  };

  const handleNext = () => {
    if (currentIndex < totalQ - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowConfirmModal(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmitFinal = async () => {
    setIsSubmitting(true);
    setShowConfirmModal(false);

    const submissionAnswers: QuestionAnswer[] = questions.map(q => {
      const selected = userAnswers[q.id] || '';
      const isCorrect = String(selected).trim() === String(q.correctAnswer).trim();
      return {
        questionId: q.id,
        childAnswer: selected,
        correctAnswer: q.correctAnswer,
        isCorrect,
        timeSpentSeconds: 15,
        sk: q.sk || exercise.sk,
        sp: q.sp || exercise.sp,
        topic: q.topic || exercise.topic
      };
    });

    try {
      const res = await fetch(`/api/exercises/${exercise.id}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId,
          answers: submissionAnswers,
          timeSpentSeconds: 120
        })
      });

      if (res.ok) {
        const submissionResult = await res.json();
        onFinishSubmission(submissionResult);
      } else {
        alert('Error submitting exercise. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!currentQ) return null;

  const progressPct = Math.round(((currentIndex + 1) / totalQ) * 100);
  const currentAnswer = userAnswers[currentQ.id] || '';

  return (
    <div className="max-w-3xl mx-auto py-2 space-y-6">
      {/* Top Header & Progress */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md border-2 border-sky-200 space-y-3">
        <div className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 px-3 py-1.5 rounded-xl"
          >
            ← Keluar
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-indigo-900 bg-indigo-100 px-3 py-1 rounded-full">
              Soalan {currentIndex + 1} daripada {totalQ}
            </span>
          </div>

          <button
            onClick={() => setShowAskParentModal(true)}
            className="bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-xs px-3.5 py-1.5 rounded-full shadow transition flex items-center gap-1 border border-amber-300 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Minta Bantuan</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-amber-300 space-y-6"
        >
          {/* Visual Stimulus Renderer */}
          <StimulusRenderer
            type={currentQ.stimulusType}
            data={currentQ.stimulusData}
            text={currentQ.stimulus}
          />

          {/* Question Text */}
          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
              {currentQ.question}
            </h2>
          </div>

          {/* Answer Options */}
          {currentQ.options && currentQ.options.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {currentQ.options.map((opt, idx) => {
                const isSelected = String(currentAnswer).trim() === String(opt).trim();
                const letter = String.fromCharCode(65 + idx);

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectAnswer(currentQ.id, opt)}
                    className={`p-5 rounded-2xl border-4 font-black text-left transition-all flex items-center gap-4 cursor-pointer text-base sm:text-lg ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-100 text-emerald-950 shadow-lg scale-[1.02]'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg ${
                        isSelected
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white border-2 border-slate-300 text-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {isSelected && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                  </button>
                );
              })}
            </div>
          ) : (
            /* Text or Number Input Question */
            <div className="pt-2">
              <input
                type="text"
                value={currentAnswer}
                onChange={e => handleSelectAnswer(currentQ.id, e.target.value)}
                placeholder="Taip jawapan anda di sini..."
                className="w-full p-4 bg-slate-50 border-4 border-slate-300 rounded-2xl text-xl font-black text-center text-slate-900 focus:border-indigo-600 focus:bg-white"
              />
            </div>
          )}

          {/* Player Navigation Bar */}
          <div className="pt-4 border-t-2 border-slate-100 flex items-center justify-between">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className="py-3 px-5 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 text-slate-700 font-bold text-sm rounded-2xl transition flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="py-3.5 px-8 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-base rounded-2xl shadow-lg transition flex items-center gap-2 border-2 border-emerald-300"
            >
              <span>{currentIndex === totalQ - 1 ? 'SELESAI (FINISH)' : 'Seterusnya'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Ask Parent Modal */}
      {showAskParentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border-4 border-amber-300 space-y-4">
            <span className="text-5xl">👨‍👩‍👧</span>
            <h3 className="text-xl font-black text-indigo-950">Minta Bantuan Ibu Bapa!</h3>
            <p className="text-xs font-semibold text-slate-600 leading-relaxed">
              Adakah anda memerlukan panduan? Panggil Ibu atau Bapa untuk menerangkan soalan ini bersama-sama!
            </p>
            <button
              onClick={() => setShowAskParentModal(false)}
              className="w-full py-3 bg-indigo-600 text-white font-extrabold text-xs rounded-xl shadow"
            >
              Faham, Terima Kasih!
            </button>
          </div>
        </div>
      )}

      {/* Confirm Submission Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-2xl border-4 border-emerald-400 space-y-5">
            <span className="text-6xl">🎉</span>
            <h3 className="text-2xl font-black text-slate-900">Hantar Jawapan?</h3>
            <p className="text-xs font-bold text-slate-600">
              Syifa telah menjawab soalan! Adakah Syifa yakin mahu menyelesaikan latihan ini sekarang?
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
              >
                Semak Semula
              </button>
              <button
                onClick={handleSubmitFinal}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md"
              >
                {isSubmitting ? 'Penghantaran...' : 'Ya, Hantar Sekarang!'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
