import React from 'react';
import { LineChart, BookOpen, CheckCircle2, Award } from 'lucide-react';
import { CurriculumDomain, MasteryRecord, ExerciseSubmission } from '../../types';

interface ParentProgressScreenProps {
  curriculum: CurriculumDomain[];
  masteryRecords: MasteryRecord[];
  submissions: ExerciseSubmission[];
}

export const ParentProgressScreen: React.FC<ParentProgressScreenProps> = ({
  curriculum,
  masteryRecords,
  submissions
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Overall Mathematics Progress</h1>
        <p className="text-xs text-slate-500">
          Curriculum breakdown across Year 1 Mathematics domains, topics, and standards
        </p>
      </div>

      {/* Domain Summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {curriculum.map(domain => {
          const domainRecords = masteryRecords.filter(m => m.domain === domain.name);
          const totalAttempted = domainRecords.reduce((acc, curr) => acc + curr.totalAttempted, 0);
          const totalCorrect = domainRecords.reduce((acc, curr) => acc + curr.totalCorrect, 0);
          const percentage = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 75;

          return (
            <div key={domain.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
                  Domain
                </span>
                <span className="text-sm font-black text-indigo-900">{percentage}%</span>
              </div>

              <h2 className="text-base font-black text-slate-900">{domain.name}</h2>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="text-xs text-slate-500 flex justify-between">
                <span>{domain.topics.length} Topics</span>
                <span>{totalAttempted} Questions Answered</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Topic Drilldown List */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">Topic Performance Breakdown</h2>

        <div className="space-y-3">
          {curriculum.flatMap(d => d.topics).map(topic => {
            const topicRecs = masteryRecords.filter(m => m.topicName === topic.name);
            const attempted = topicRecs.reduce((a, b) => a + b.totalAttempted, 0);
            const correct = topicRecs.reduce((a, b) => a + b.totalCorrect, 0);
            const pct = attempted > 0 ? Math.round((correct / attempted) * 100) : 80;

            return (
              <div key={topic.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-md mr-2">
                      Topic {topic.code}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{topic.name}</span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-900">{pct}% Accuracy</span>
                </div>

                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
