import React from 'react';
import {
  Sparkles,
  PlusCircle,
  CheckSquare,
  Award,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Clock,
  CheckCircle2,
  Brain
} from 'lucide-react';
import { ChildProfile, Exercise, ExerciseSubmission, WeakAreaInsight, MasteryRecord } from '../../types';

interface ParentDashboardProps {
  child: ChildProfile;
  exercises: Exercise[];
  submissions: ExerciseSubmission[];
  weakAreas: WeakAreaInsight[];
  masteryRecords: MasteryRecord[];
  onNavigate: (tab: any) => void;
  onGenerateWeakAreaPractice: (wa: WeakAreaInsight) => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  child,
  exercises,
  submissions,
  weakAreas,
  masteryRecords,
  onNavigate,
  onGenerateWeakAreaPractice
}) => {
  const pendingReviewExercises = exercises.filter(e => e.status === 'needs_review' || e.status === 'draft');
  const assignedExercises = exercises.filter(e => e.status === 'assigned' || e.status === 'in_progress');
  const recentSubmissions = submissions.slice(0, 5);

  // Calculate overall mathematics accuracy
  const totalAttemptedAll = masteryRecords.reduce((acc, curr) => acc + curr.totalAttempted, 0);
  const totalCorrectAll = masteryRecords.reduce((acc, curr) => acc + curr.totalCorrect, 0);
  const overallAccuracy = totalAttemptedAll > 0 ? Math.round((totalCorrectAll / totalAttemptedAll) * 100) : 82;

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Actions */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400 via-indigo-500 to-transparent pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <img
              src={child.avatarUrl}
              alt={child.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-4 border-amber-400 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Child Overview
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black mt-1">{child.name}</h1>
              <p className="text-indigo-200 text-xs sm:text-sm mt-0.5">
                Year 1 Mathematics • Overall Mastery: <span className="text-amber-300 font-bold">{overallAccuracy}%</span>
              </p>
            </div>
          </div>

          {/* Star Balance & Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/15 flex items-center gap-3 shadow-inner">
              <span className="text-3xl">⭐</span>
              <div>
                <p className="text-[10px] text-indigo-200 uppercase font-bold tracking-wider">Current Star Balance</p>
                <p className="text-2xl font-black text-amber-300">{child.starBalance.toLocaleString()}</p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('create')}
              className="py-3 px-5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-2xl shadow-lg transition flex items-center gap-2 border border-amber-300"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Exercise</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Row 1: Weak Area Alerts & Pending Review */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Topics Needing Attention (Weak Areas) - 2 cols */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900 text-base">Topics Needing Attention</h2>
                <p className="text-xs text-slate-500">AI analysis based on recorded child performance data</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('mastery')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>View Full Mastery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {weakAreas.length === 0 ? (
            <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center text-emerald-800 text-xs font-semibold">
              🎉 Syifa is performing well across all evaluated Year 1 Mathematics standards!
            </div>
          ) : (
            <div className="space-y-3">
              {weakAreas.map((wa) => (
                <div
                  key={wa.id}
                  className="p-4 bg-amber-50/70 rounded-2xl border-2 border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-md">
                        {wa.topicName}
                      </span>
                      <span className="text-xs font-bold text-slate-700">{wa.skCode}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-800 leading-relaxed">{wa.message}</p>
                    <p className="text-[11px] text-amber-800 font-semibold">
                      Current Accuracy: <span className="font-black text-amber-950">{wa.accuracy}%</span>
                    </p>
                  </div>

                  <button
                    onClick={() => onGenerateWeakAreaPractice(wa)}
                    className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-sm transition whitespace-nowrap flex items-center justify-center gap-1.5"
                  >
                    <Brain className="w-4 h-4 text-amber-300" />
                    <span>Generate Targeted Practice</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pending Review Exercises - 1 col */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-100 text-indigo-800 rounded-xl">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-900 text-base">Pending Review</h2>
                  <p className="text-xs text-slate-500">Exercises awaiting parent approval</p>
                </div>
              </div>
              <span className="bg-amber-100 text-amber-900 font-black text-xs px-2.5 py-1 rounded-full">
                {pendingReviewExercises.length}
              </span>
            </div>

            {pendingReviewExercises.length === 0 ? (
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs font-medium">
                No generated exercises currently waiting for review.
              </div>
            ) : (
              <div className="space-y-2.5">
                {pendingReviewExercises.slice(0, 3).map((ex) => (
                  <div
                    key={ex.id}
                    onClick={() => onNavigate('review')}
                    className="p-3 bg-slate-50 hover:bg-indigo-50/60 rounded-2xl border border-slate-200 cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900 line-clamp-1">{ex.title}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {ex.questionCount} Questions • {ex.difficulty.toUpperCase()}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 bg-white px-2 py-1 rounded-lg border border-slate-200">
                      Review →
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => onNavigate('create')}
            className="w-full mt-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-2xl transition flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4 text-indigo-600" />
            <span>Create New AI Exercise</span>
          </button>
        </div>
      </div>

      {/* Grid Row 2: Assigned Exercises Queue & Recent Submission History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Active Assigned Exercises */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900 text-base">Child Assignment Queue</h2>
                <p className="text-xs text-slate-500">Assigned exercises waiting for completion</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('assignments')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
            >
              Manage All
            </button>
          </div>

          {assignedExercises.length === 0 ? (
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs">
              No exercises assigned currently. Create & assign one!
            </div>
          ) : (
            <div className="space-y-3">
              {assignedExercises.map((ex) => (
                <div
                  key={ex.id}
                  className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900">{ex.title}</p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500">
                      <span>{ex.topic}</span>
                      <span>•</span>
                      <span>{ex.questionCount} Questions</span>
                    </div>
                  </div>
                  <span className="bg-sky-100 text-sky-800 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase">
                    Assigned
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Results */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 text-blue-800 rounded-xl">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900 text-base">Recent Submission Results</h2>
                <p className="text-xs text-slate-500">History of completed exercises and earned stars</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('progress')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
            >
              View History
            </button>
          </div>

          {recentSubmissions.length === 0 ? (
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs">
              No exercise submissions recorded yet.
            </div>
          ) : (
            <div className="space-y-3">
              {recentSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">{sub.exerciseTitle}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Completed {new Date(sub.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-slate-900">
                      {sub.score} / {sub.totalQuestions}
                    </span>
                    <p className="text-[10px] font-bold text-amber-600">+⭐ {sub.starsAwarded}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
