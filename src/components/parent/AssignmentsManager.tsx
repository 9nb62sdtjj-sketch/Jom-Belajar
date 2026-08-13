import React from 'react';
import { Clock, CheckCircle2, Trash2, Calendar, FileText } from 'lucide-react';
import { Exercise, ChildProfile } from '../../types';

interface AssignmentsManagerProps {
  exercises: Exercise[];
  children: ChildProfile[];
  onDeleteExercise: (id: string) => void;
}

export const AssignmentsManager: React.FC<AssignmentsManagerProps> = ({ exercises, children, onDeleteExercise }) => {
  const assignedList = exercises.filter(e => e.status === 'assigned' || e.status === 'in_progress' || e.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Assignments Manager</h1>
          <p className="text-xs text-slate-500">View and track assigned mathematics exercises for your children</p>
        </div>
      </div>

      {assignedList.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500 space-y-3">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <p className="text-sm font-bold">No active or past assignments found.</p>
          <p className="text-xs text-slate-400">Generate an exercise and assign it to your child!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assignedList.map(ex => {
            const isCompleted = ex.status === 'completed';
            const childObj = children.find(c => c.id === ex.assignedToChildId) || children[0];

            return (
              <div key={ex.id} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        isCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'
                      }`}
                    >
                      {isCompleted ? 'Completed' : 'Assigned / In Progress'}
                    </span>
                    <h3 className="text-base font-black text-slate-900">{ex.title}</h3>
                    <p className="text-xs text-slate-500">{ex.topic} • {ex.sk}</p>
                  </div>

                  <button
                    onClick={() => onDeleteExercise(ex.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition"
                    title="Delete assignment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <img src={childObj?.avatarUrl} alt={childObj?.name} className="w-6 h-6 rounded-full object-cover" />
                    <span className="font-bold text-slate-700">{childObj?.name}</span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-500 font-medium">
                    <span>{ex.questionCount} Qs</span>
                    <span>•</span>
                    <span className="font-bold uppercase text-indigo-700">{ex.difficulty}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
