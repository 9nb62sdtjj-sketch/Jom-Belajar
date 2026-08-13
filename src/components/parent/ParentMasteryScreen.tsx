import React from 'react';
import { Target, Brain, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';
import { MasteryRecord, WeakAreaInsight } from '../../types';

interface ParentMasteryScreenProps {
  masteryRecords: MasteryRecord[];
  weakAreas: WeakAreaInsight[];
  onGeneratePractice: (wa: WeakAreaInsight) => void;
}

export const ParentMasteryScreen: React.FC<ParentMasteryScreenProps> = ({
  masteryRecords,
  weakAreas,
  onGeneratePractice
}) => {
  const strongRecords = masteryRecords.filter(m => m.status === 'STRONG');
  const developingRecords = masteryRecords.filter(m => m.status === 'DEVELOPING');
  const needsAttentionRecords = masteryRecords.filter(m => m.status === 'NEEDS_ATTENTION');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Mathematics Mastery Matrix</h1>
          <p className="text-xs text-slate-500">
            Automated performance classification and data-backed weak area detection
          </p>
        </div>
      </div>

      {/* Weak Areas Recommendation Card */}
      {weakAreas.length > 0 && (
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 rounded-3xl p-6 shadow-md border border-amber-300 text-slate-950 space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-slate-950" />
            <h2 className="text-base font-black">Weak Areas & Recommended Practice</h2>
          </div>

          <div className="space-y-3">
            {weakAreas.map(wa => (
              <div
                key={wa.id}
                className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-white/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-black text-indigo-950">{wa.topicName} ({wa.skCode})</p>
                  <p className="text-xs text-slate-800 mt-1">{wa.message}</p>
                </div>
                <button
                  onClick={() => onGeneratePractice(wa)}
                  className="py-2.5 px-5 bg-indigo-900 hover:bg-indigo-950 text-white font-extrabold text-xs rounded-xl shadow transition whitespace-nowrap flex items-center justify-center gap-1.5"
                >
                  <Brain className="w-4 h-4 text-amber-300" />
                  <span>Generate Practice Now</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mastery Classification Grids */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Strong */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              STRONG (≥80%)
            </span>
            <span className="font-black text-slate-900">{strongRecords.length}</span>
          </div>

          {strongRecords.map((m, i) => (
            <div key={i} className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200 text-xs space-y-1">
              <p className="font-bold text-emerald-950">{m.topicName}</p>
              <p className="text-[11px] text-emerald-800">SK {m.skCode} • Accuracy: {m.percentage}%</p>
            </div>
          ))}
        </div>

        {/* Developing */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-sky-800 bg-sky-100 px-3 py-1 rounded-full">
              DEVELOPING (50-79%)
            </span>
            <span className="font-black text-slate-900">{developingRecords.length}</span>
          </div>

          {developingRecords.map((m, i) => (
            <div key={i} className="p-3 bg-sky-50/60 rounded-xl border border-sky-200 text-xs space-y-1">
              <p className="font-bold text-sky-950">{m.topicName}</p>
              <p className="text-[11px] text-sky-800">SK {m.skCode} • Accuracy: {m.percentage}%</p>
            </div>
          ))}
        </div>

        {/* Needs Attention */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
              NEEDS ATTENTION (&lt;50%)
            </span>
            <span className="font-black text-slate-900">{needsAttentionRecords.length}</span>
          </div>

          {needsAttentionRecords.map((m, i) => (
            <div key={i} className="p-3 bg-amber-50/80 rounded-xl border border-amber-300 text-xs space-y-1">
              <p className="font-bold text-amber-950">{m.topicName}</p>
              <p className="text-[11px] text-amber-900">SK {m.skCode} • Accuracy: {m.percentage}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
