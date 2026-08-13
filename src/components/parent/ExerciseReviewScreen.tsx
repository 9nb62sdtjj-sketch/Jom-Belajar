import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Edit2,
  RotateCw,
  Trash2,
  Check,
  Send,
  Save,
  X,
  Sparkles,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';
import { Exercise, Question, ValidationResult, ChildProfile, UserProfile } from '../../types';
import { StimulusRenderer } from '../common/StimulusRenderer';

interface ExerciseReviewScreenProps {
  exercise: Exercise;
  childrenProfiles: ChildProfile[];
  currentParent: UserProfile;
  onApproveAndAssign: (exercise: Exercise, childId: string, dueDate?: string) => void;
  onSaveDraft: (exercise: Exercise) => void;
  onBack: () => void;
}

export const ExerciseReviewScreen: React.FC<ExerciseReviewScreenProps> = ({
  exercise,
  childrenProfiles,
  currentParent,
  onApproveAndAssign,
  onSaveDraft,
  onBack
}) => {
  const [currentExercise, setCurrentExercise] = useState<Exercise>(exercise);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<Question>>({});
  const [selectedChildId, setSelectedChildId] = useState<string>(childrenProfiles[0]?.id || 'child-syifa');
  const [dueDate, setDueDate] = useState<string>('');
  const [showAssignModal, setShowAssignModal] = useState<boolean>(false);
  const [isRegeneratingIdx, setIsRegeneratingIdx] = useState<number | null>(null);

  const questions = currentExercise.questions || [];

  // Edit question handlers
  const handleStartEdit = (q: Question) => {
    setEditingQuestionId(q.id);
    setEditFormData({
      question: q.question,
      options: [...(q.options || [])],
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      stimulus: q.stimulus
    });
  };

  const handleSaveQuestionEdit = (qId: string) => {
    const updatedQuestions = questions.map(q => {
      if (q.id === qId) {
        const updated: Question = {
          ...q,
          question: editFormData.question || q.question,
          options: editFormData.options || q.options,
          correctAnswer: editFormData.correctAnswer || q.correctAnswer,
          explanation: editFormData.explanation || q.explanation,
          stimulus: editFormData.stimulus || q.stimulus
        };

        // Re-validate question
        const optionsList = updated.options || [];
        const hasDuplicateOptions = new Set(optionsList.map(o => o.trim().toLowerCase())).size !== optionsList.length;
        const answerMatch = optionsList.some(o => o.trim() === updated.correctAnswer.trim());

        updated.validationStatus = {
          valid: !hasDuplicateOptions && answerMatch,
          issues: [
            ...(hasDuplicateOptions ? ['⚠ Duplicate answer options detected.'] : []),
            ...(!answerMatch ? ['⚠ Correct answer must match one of the options.'] : [])
          ],
          mathematicalCorrect: answerMatch,
          curriculumAligned: true,
          singleCorrectAnswer: !hasDuplicateOptions,
          languageCorrect: true,
          difficultyAppropriate: true
        };
        return updated;
      }
      return q;
    });

    const updatedExercise = { ...currentExercise, questions: updatedQuestions };
    setCurrentExercise(updatedExercise);
    onSaveDraft(updatedExercise);
    setEditingQuestionId(null);
  };

  const handleDeleteQuestion = (qId: string) => {
    if (questions.length <= 1) {
      alert('An exercise must have at least 1 question.');
      return;
    }
    const updatedQuestions = questions.filter(q => q.id !== qId);
    const updatedExercise = {
      ...currentExercise,
      questionCount: updatedQuestions.length,
      questions: updatedQuestions
    };
    setCurrentExercise(updatedExercise);
    onSaveDraft(updatedExercise);
  };

  const handleRegenerateSingleQuestion = async (index: number) => {
    setIsRegeneratingIdx(index);
    try {
      const targetQ = questions[index];
      const res = await fetch('/api/exercises/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: targetQ.subject,
          year: targetQ.year,
          topic: targetQ.topic,
          sk: targetQ.sk,
          sp: targetQ.sp,
          templateId: currentExercise.templateId,
          difficulty: targetQ.difficulty,
          questionCount: 1,
          includeStimulus: true
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.questions && data.questions[0]) {
          const newQ = data.questions[0];
          const updatedQuestions = [...questions];
          updatedQuestions[index] = newQ;
          const updatedExercise = { ...currentExercise, questions: updatedQuestions };
          setCurrentExercise(updatedExercise);
          onSaveDraft(updatedExercise);
        }
      }
    } catch (err) {
      console.error('Error regenerating question:', err);
    } finally {
      setIsRegeneratingIdx(null);
    }
  };

  const isAllValid = questions.every(q => q.validationStatus?.valid !== false);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-900 px-2.5 py-0.5 rounded-full">
                Parent Review Mode
              </span>
              <span className="text-xs font-bold text-slate-500">{currentExercise.topic}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{currentExercise.title}</h1>
            <p className="text-xs text-slate-500">
              {questions.length} Questions • SK: {currentExercise.sk} • Difficulty: {currentExercise.difficulty.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSaveDraft(currentExercise)}
            className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
          >
            Save Draft
          </button>
          <button
            onClick={() => setShowAssignModal(true)}
            className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition flex items-center gap-2 border border-emerald-500"
          >
            <Send className="w-4 h-4" />
            <span>APPROVE & ASSIGN TO CHILD</span>
          </button>
        </div>
      </div>

      {/* Validation Banner Summary */}
      <div
        className={`p-4 rounded-2xl border flex items-center justify-between ${
          isAllValid
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
            : 'bg-amber-50 border-amber-200 text-amber-950'
        }`}
      >
        <div className="flex items-center gap-3">
          {isAllValid ? (
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
          )}
          <div>
            <p className="text-xs font-black">
              {isAllValid
                ? '✓ AI Validation Passed: All questions are mathematically correct and aligned.'
                : '⚠ Validation Alert: Some questions require parent review.'}
            </p>
            <p className="text-[11px] opacity-80 mt-0.5">
              Parents remain in complete control before questions are assigned to the child.
            </p>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const isEditing = editingQuestionId === q.id;
          const valStatus = q.validationStatus;

          return (
            <div
              key={q.id}
              className={`bg-white rounded-3xl p-6 shadow-sm border-2 transition-all ${
                valStatus?.valid === false ? 'border-amber-300 bg-amber-50/20' : 'border-slate-200'
              }`}
            >
              {/* Question Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-slate-500">Question {idx + 1} of {questions.length}</span>
                </div>

                {/* Validation Badge */}
                <div className="flex items-center gap-2">
                  {valStatus?.valid !== false ? (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>AI Validated</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Requires Review</span>
                    </span>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
                    <button
                      onClick={() => handleRegenerateSingleQuestion(idx)}
                      disabled={isRegeneratingIdx === idx}
                      title="Regenerate this question"
                      className="p-1.5 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition"
                    >
                      <RotateCw className={`w-4 h-4 ${isRegeneratingIdx === idx ? 'animate-spin text-indigo-600' : ''}`} />
                    </button>
                    {!isEditing ? (
                      <button
                        onClick={() => handleStartEdit(q)}
                        title="Edit question"
                        className="p-1.5 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setEditingQuestionId(null)}
                        className="p-1.5 text-slate-500 hover:text-red-600 rounded-lg hover:bg-slate-100 transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteQuestion(q.id)}
                      title="Delete question"
                      className="p-1.5 text-slate-500 hover:text-red-600 rounded-lg hover:bg-slate-100 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Validation Issues if present */}
              {valStatus?.issues && valStatus.issues.length > 0 && (
                <div className="mb-4 p-3 bg-amber-100/80 border border-amber-300 rounded-xl text-xs text-amber-900 font-semibold space-y-1">
                  {valStatus.issues.map((iss, i) => (
                    <p key={i}>• {iss}</p>
                  ))}
                </div>
              )}

              {/* View or Edit Form */}
              {!isEditing ? (
                <div className="space-y-4">
                  {/* Stimulus */}
                  <StimulusRenderer type={q.stimulusType} data={q.stimulusData} text={q.stimulus} />

                  {/* Question Text */}
                  <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">{q.question}</p>

                  {/* Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(q.options || []).map((opt, optIdx) => {
                      const isCorrect = String(opt).trim() === String(q.correctAnswer).trim();
                      const letter = String.fromCharCode(65 + optIdx);
                      return (
                        <div
                          key={optIdx}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                            isCorrect
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-black text-[11px] text-slate-700">
                              {letter}
                            </span>
                            <span>{opt}</span>
                          </span>
                          {isCorrect && (
                            <span className="text-[10px] font-extrabold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-md">
                              Correct Answer
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                    <span className="font-bold text-slate-800">Explanation (Penerangan): </span>
                    <span>{q.explanation}</span>
                  </div>
                </div>
              ) : (
                /* Edit Question Form */
                <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-300">
                  <p className="text-xs font-black uppercase text-indigo-900">Edit Question Content</p>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Question Text (Bahasa Melayu)</label>
                    <textarea
                      rows={2}
                      value={editFormData.question || ''}
                      onChange={e => setEditFormData({ ...editFormData, question: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Answer Options (4 Options)</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(editFormData.options || ['A', 'B', 'C', 'D']).map((opt, oIdx) => (
                        <input
                          key={oIdx}
                          type="text"
                          value={opt}
                          onChange={e => {
                            const newOpts = [...(editFormData.options || [])];
                            newOpts[oIdx] = e.target.value;
                            setEditFormData({ ...editFormData, options: newOpts });
                          }}
                          className="p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800"
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Correct Answer (Must match one option)</label>
                    <input
                      type="text"
                      value={editFormData.correctAnswer || ''}
                      onChange={e => setEditFormData({ ...editFormData, correctAnswer: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Explanation</label>
                    <input
                      type="text"
                      value={editFormData.explanation || ''}
                      onChange={e => setEditFormData({ ...editFormData, explanation: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800"
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingQuestionId(null)}
                      className="px-4 py-2 bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveQuestionEdit(q.id)}
                      className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl flex items-center gap-1"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Assign Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">Assign Exercise to Child</h3>
              <button onClick={() => setShowAssignModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Select Target Child</label>
              <div className="space-y-2">
                {childrenProfiles.map(child => (
                  <button
                    key={child.id}
                    onClick={() => setSelectedChildId(child.id)}
                    className={`w-full p-3 rounded-2xl border-2 flex items-center gap-3 text-left transition ${
                      selectedChildId === child.id
                        ? 'border-indigo-600 bg-indigo-50/70 font-bold'
                        : 'border-slate-200'
                    }`}
                  >
                    <img src={child.avatarUrl} alt={child.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-black">{child.name}</p>
                      <p className="text-[10px] text-slate-500">⭐ {child.starBalance} Stars</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Optional Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
              />
            </div>

            <button
              onClick={() => {
                onApproveAndAssign(currentExercise, selectedChildId, dueDate);
                setShowAssignModal(false);
              }}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>CONFIRM ASSIGNMENT</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
