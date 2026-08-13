import React from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  CheckSquare,
  FileSpreadsheet,
  LineChart,
  Target,
  Award,
  BookOpen,
  Settings,
  LogOut,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { UserProfile, ChildProfile } from '../../types';

export type ParentTab =
  | 'overview'
  | 'create'
  | 'review'
  | 'assignments'
  | 'progress'
  | 'mastery'
  | 'rewards'
  | 'curriculum'
  | 'settings';

interface ParentLayoutProps {
  currentParent: UserProfile;
  selectedChild: ChildProfile;
  activeTab: ParentTab;
  onTabChange: (tab: ParentTab) => void;
  onSwitchToChild: () => void;
  onLogoutParent: () => void;
  pendingReviewCount?: number;
  children: React.ReactNode;
}

export const ParentLayout: React.FC<ParentLayoutProps> = ({
  currentParent,
  selectedChild,
  activeTab,
  onTabChange,
  onSwitchToChild,
  onLogoutParent,
  pendingReviewCount = 0,
  children
}) => {
  const navItems: { id: ParentTab; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'create', label: 'Create Exercise', icon: PlusCircle },
    { id: 'review', label: 'Review', icon: CheckSquare, badge: pendingReviewCount },
    { id: 'assignments', label: 'Assignments', icon: FileSpreadsheet },
    { id: 'progress', label: 'Progress', icon: LineChart },
    { id: 'mastery', label: 'Mastery', icon: Target },
    { id: 'rewards', label: 'Rewards', icon: Award },
    { id: 'curriculum', label: 'Curriculum', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* Top Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* Brand & Child Context */}
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl text-amber-300 font-black text-xl shadow-inner flex items-center gap-1.5">
              <span>🧮</span>
              <span className="hidden sm:inline text-white tracking-tight">JOM BELAJAR</span>
            </div>

            <div className="hidden md:flex items-center text-xs text-slate-400 gap-1 border-l border-slate-700 pl-3">
              <span className="font-semibold text-slate-300">Child:</span>
              <span className="font-bold text-amber-300 bg-slate-800 px-2.5 py-1 rounded-full border border-slate-700">
                👧🏻 {selectedChild.name} (⭐ {selectedChild.starBalance})
              </span>
            </div>
          </div>

          {/* Active Parent & Mode Switcher */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700">
              <img
                src={currentParent.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80'}
                alt={currentParent.name}
                className="w-7 h-7 rounded-full object-cover border border-amber-400"
              />
              <div className="text-xs">
                <p className="font-bold text-white leading-none">{currentParent.name}</p>
                <p className="text-[9px] text-amber-400 font-semibold uppercase">Parent Mode</p>
              </div>
            </div>

            <button
              onClick={onSwitchToChild}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm transition flex items-center gap-1.5 border border-emerald-400"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Go to Child Mode</span>
            </button>

            <button
              onClick={onLogoutParent}
              title="Lock Parent Mode"
              className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="bg-slate-900/90 border-t border-slate-800 overflow-x-auto scrollbar-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1 sm:gap-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`py-3 px-3 sm:px-4 text-xs font-bold whitespace-nowrap flex items-center gap-2 border-b-2 transition-all ${
                    isActive
                      ? 'border-indigo-400 text-indigo-300 bg-slate-800/60'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-1.5 py-0.5 rounded-full animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-500 text-xs py-4 px-6 text-center">
        <p className="font-medium">
          JOM BELAJAR — Year 1 Mathematics (KSSR Semakan) • AI Generates, Parent Decides, Child Learns.
        </p>
      </footer>
    </div>
  );
};
