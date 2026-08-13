import React, { useState } from 'react';
import { BookOpen, ChevronRight, ChevronDown } from 'lucide-react';
import { CurriculumDomain } from '../../types';

interface CurriculumViewerProps {
  curriculum: CurriculumDomain[];
  onCreateForSp?: (domain: string, topicId: string, skCode: string, spCode: string) => void;
}

export const CurriculumViewer: React.FC<CurriculumViewerProps> = ({ curriculum, onCreateForSp }) => {
  const [expandedTopicId, setExpandedTopicId] = useState<string>('topic-1');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Curriculum Standards Explorer</h1>
        <p className="text-xs text-slate-500">
          Official Malaysian Year 1 Mathematics (KSSR Semakan Matematik Tahun 1) Curriculum Standards
        </p>
      </div>

      <div className="space-y-6">
        {curriculum.map(domain => (
          <div key={domain.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full">
              Domain: {domain.name}
            </span>

            <div className="space-y-3">
              {domain.topics.map(topic => {
                const isExpanded = expandedTopicId === topic.id;
                return (
                  <div key={topic.id} className="border border-slate-200 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setExpandedTopicId(isExpanded ? '' : topic.id)}
                      className="w-full p-4 bg-slate-50 hover:bg-slate-100/80 font-bold text-left text-xs text-slate-900 flex items-center justify-between transition"
                    >
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-600 text-white font-black text-[10px] px-2 py-0.5 rounded">
                          Topic {topic.code}
                        </span>
                        <span className="font-extrabold text-sm">{topic.name}</span>
                      </div>
                      {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
                    </button>

                    {isExpanded && (
                      <div className="p-4 bg-white space-y-4 text-xs">
                        {topic.skList.map(sk => (
                          <div key={sk.id} className="p-3 bg-slate-50 rounded-xl space-y-2 border border-slate-100">
                            <p className="font-black text-indigo-900">SK {sk.code}: {sk.name}</p>
                            <div className="space-y-1.5 pl-2">
                              {sk.spList.map(sp => (
                                <div key={sp.id} className="p-2 bg-white rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                  <div>
                                    <span className="font-extrabold text-amber-900 mr-2">SP {sp.code}</span>
                                    <span className="font-medium text-slate-800">{sp.name}</span>
                                  </div>
                                  {onCreateForSp && (
                                    <button
                                      onClick={() => onCreateForSp(domain.name, topic.id, sk.code, sp.code)}
                                      className="py-1 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold rounded-lg shadow-sm whitespace-nowrap"
                                    >
                                      Generate Exercise →
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
