import React, { useState, useEffect } from 'react';
import { UserProfile, ChildProfile, Exercise, ExerciseSubmission, MasteryRecord, WeakAreaInsight, CurriculumDomain, ExerciseTemplate } from './types';
import { LandingScreen } from './components/LandingScreen';
import { ParentAuthModal } from './components/ParentAuthModal';

// Child Components
import { ChildLayout } from './components/child/ChildLayout';
import { ChildHome } from './components/child/ChildHome';
import { MathematicsWorld } from './components/child/MathematicsWorld';
import { ExercisePlayer } from './components/child/ExercisePlayer';
import { ChildResultsScreen } from './components/child/ChildResultsScreen';

// Parent Components
import { ParentLayout, ParentTab } from './components/parent/ParentLayout';
import { ParentDashboard } from './components/parent/ParentDashboard';
import { CreateExerciseWizard } from './components/parent/CreateExerciseWizard';
import { ExerciseReviewScreen } from './components/parent/ExerciseReviewScreen';
import { AssignmentsManager } from './components/parent/AssignmentsManager';
import { ParentProgressScreen } from './components/parent/ParentProgressScreen';
import { ParentMasteryScreen } from './components/parent/ParentMasteryScreen';
import { ParentRewardsScreen } from './components/parent/ParentRewardsScreen';
import { CurriculumViewer } from './components/parent/CurriculumViewer';
import { ParentSettingsScreen } from './components/parent/ParentSettingsScreen';

export default function App() {
  // Main view modes
  const [viewMode, setViewMode] = useState<'landing' | 'child' | 'parent'>('landing');
  const [childNav, setChildNav] = useState<'home' | 'world' | 'exercise' | 'results'>('home');
  const [parentTab, setParentTab] = useState<ParentTab>('overview');
  const [isParentAuthOpen, setIsParentAuthOpen] = useState<boolean>(false);

  // App Data State
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [childrenList, setChildrenList] = useState<ChildProfile[]>([]);
  const [currentParent, setCurrentParent] = useState<UserProfile | null>(null);
  const [selectedChild, setSelectedChild] = useState<ChildProfile | null>(null);

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [submissions, setSubmissions] = useState<ExerciseSubmission[]>([]);
  const [masteryRecords, setMasteryRecords] = useState<MasteryRecord[]>([]);
  const [weakAreas, setWeakAreas] = useState<WeakAreaInsight[]>([]);
  const [curriculum, setCurriculum] = useState<CurriculumDomain[]>([]);
  const [templates, setTemplates] = useState<ExerciseTemplate[]>([]);

  // Selection states
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);
  const [reviewingExercise, setReviewingExercise] = useState<Exercise | null>(null);
  const [recentSubmission, setRecentSubmission] = useState<ExerciseSubmission | null>(null);

  // Pre-filled Wizard State
  const [wizardInitTopicId, setWizardInitTopicId] = useState<string | undefined>(undefined);
  const [wizardInitSkCode, setWizardInitSkCode] = useState<string | undefined>(undefined);
  const [wizardInitSpCode, setWizardInitSpCode] = useState<string | undefined>(undefined);

  // Fetch initial system data
  const loadSystemData = async () => {
    try {
      // 1. Fetch Users & Children
      const usersRes = await fetch('/api/auth/users');
      if (usersRes.ok) {
        const uData = await usersRes.json();
        setUsers(uData.users || []);
        setChildrenList(uData.children || []);
        if (!currentParent && uData.users && uData.users.length > 0) {
          setCurrentParent(uData.users[0]);
        }
        if (!selectedChild && uData.children && uData.children.length > 0) {
          setSelectedChild(uData.children[0]);
        }
      }

      // 2. Fetch Curriculum & Templates
      const [currRes, tmplRes] = await Promise.all([
        fetch('/api/curriculum'),
        fetch('/api/templates')
      ]);
      if (currRes.ok) setCurriculum(await currRes.json());
      if (tmplRes.ok) setTemplates(await tmplRes.json());

      // 3. Fetch Exercises
      const exRes = await fetch('/api/exercises');
      if (exRes.ok) setExercises(await exRes.json());

      // 4. Fetch Submissions & Mastery
      const childId = selectedChild?.id || 'child-syifa';
      const [subRes, masteryRes] = await Promise.all([
        fetch(`/api/submissions?childId=${childId}`),
        fetch(`/api/child/${childId}/mastery`)
      ]);
      if (subRes.ok) setSubmissions(await subRes.json());
      if (masteryRes.ok) {
        const mData = await masteryRes.json();
        setMasteryRecords(mData.records || []);
        setWeakAreas(mData.weakAreas || []);
      }
    } catch (err) {
      console.error('Error loading initial app data:', err);
    }
  };

  useEffect(() => {
    loadSystemData();
  }, []);

  useEffect(() => {
    if (selectedChild) {
      loadChildData(selectedChild.id);
    }
  }, [selectedChild?.id]);

  const loadChildData = async (childId: string) => {
    try {
      const [exRes, subRes, masteryRes] = await Promise.all([
        fetch(`/api/exercises?childId=${childId}`),
        fetch(`/api/submissions?childId=${childId}`),
        fetch(`/api/child/${childId}/mastery`)
      ]);
      if (exRes.ok) setExercises(await exRes.json());
      if (subRes.ok) setSubmissions(await subRes.json());
      if (masteryRes.ok) {
        const mData = await masteryRes.json();
        setMasteryRecords(mData.records || []);
        setWeakAreas(mData.weakAreas || []);
      }
    } catch (err) {
      console.error('Error refreshing child data:', err);
    }
  };

  const refreshProfiles = async () => {
    try {
      const res = await fetch('/api/auth/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
        setChildrenList(data.children || []);
        if (selectedChild) {
          const updatedChild = data.children?.find((c: ChildProfile) => c.id === selectedChild.id);
          if (updatedChild) setSelectedChild(updatedChild);
        }
      }
    } catch (err) {
      console.error('Error refreshing profiles:', err);
    }
  };

  // Helper getters
  const activeChild = selectedChild || childrenList[0] || {
    id: 'child-syifa',
    name: 'Syifa Afiyah',
    avatarUrl: 'https://images.unsplash.com/photo-1595454223600-91fb27223019?w=150',
    starBalance: 850,
    parentId: 'parent-syafiq'
  };

  const activeParentUser = currentParent || users[0] || {
    id: 'parent-syafiq',
    name: 'Syafiq',
    role: 'PARENT',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    pin: '1234'
  };

  const assignedExercises = exercises.filter(
    e => (e.status === 'assigned' || e.status === 'in_progress') && (!e.assignedToChildId || e.assignedToChildId === activeChild.id)
  );

  const pendingReviewExercises = exercises.filter(e => e.status === 'needs_review' || e.status === 'draft');

  // Exercise Management Handlers
  const handleExerciseGenerated = (exercise: Exercise) => {
    setExercises(prev => [exercise, ...prev]);
    setReviewingExercise(exercise);
    setParentTab('review');
  };

  const handleApproveAndAssign = async (exercise: Exercise, childId: string, dueDate?: string) => {
    try {
      const res = await fetch(`/api/exercises/${exercise.id}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId,
          parentId: activeParentUser.id,
          dueDate
        })
      });

      if (res.ok) {
        const assigned: Exercise = await res.json();
        setExercises(prev => prev.map(e => (e.id === assigned.id ? assigned : e)));
        setParentTab('assignments');
      }
    } catch (err) {
      console.error('Error assigning exercise:', err);
    }
  };

  const handleSaveDraft = async (exercise: Exercise) => {
    try {
      const res = await fetch('/api/exercises/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exercise)
      });
      if (res.ok) {
        const saved: Exercise = await res.json();
        setExercises(prev => prev.map(e => (e.id === saved.id ? saved : e)));
      }
    } catch (err) {
      console.error('Error saving draft:', err);
    }
  };

  const handleDeleteExercise = async (id: string) => {
    try {
      const res = await fetch(`/api/exercises/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setExercises(prev => prev.filter(e => e.id !== id));
      }
    } catch (err) {
      console.error('Error deleting exercise:', err);
    }
  };

  const handleGenerateWeakAreaPractice = (wa: WeakAreaInsight) => {
    setWizardInitTopicId(undefined);
    setWizardInitSkCode(wa.skCode.split(' ')[0]);
    setWizardInitSpCode(wa.spCode.split(' ')[0]);
    setParentTab('create');
  };

  const handleCreateForSp = (domain: string, topicId: string, skCode: string, spCode: string) => {
    setWizardInitTopicId(topicId);
    setWizardInitSkCode(skCode);
    setWizardInitSpCode(spCode);
    setParentTab('create');
  };

  const handleStartChildExercise = (ex: Exercise) => {
    setActiveExercise(ex);
    setChildNav('exercise');
  };

  const handleFinishSubmission = (submission: ExerciseSubmission) => {
    setRecentSubmission(submission);
    setChildNav('results');
    refreshProfiles();
    loadChildData(activeChild.id);
  };

  // Render Views
  if (viewMode === 'landing') {
    return (
      <>
        <LandingScreen
          onStartChild={() => {
            setViewMode('child');
            setChildNav('home');
          }}
          onOpenParentAuth={() => setIsParentAuthOpen(true)}
        />
        <ParentAuthModal
          parents={users.filter(u => u.role === 'PARENT')}
          isOpen={isParentAuthOpen}
          onClose={() => setIsParentAuthOpen(false)}
          onSuccess={(parent) => {
            setCurrentParent(parent);
            setIsParentAuthOpen(false);
            setViewMode('parent');
            setParentTab('overview');
          }}
        />
      </>
    );
  }

  if (viewMode === 'child') {
    return (
      <ChildLayout
        child={activeChild}
        activeNav={childNav}
        onNavChange={(nav) => setChildNav(nav)}
        onOpenParent={() => setIsParentAuthOpen(true)}
      >
        {childNav === 'home' && (
          <ChildHome
            child={activeChild}
            assignedExercises={assignedExercises}
            onStartExercise={handleStartChildExercise}
            onOpenMathWorld={() => setChildNav('world')}
          />
        )}

        {childNav === 'world' && (
          <MathematicsWorld
            child={activeChild}
            assignedExercises={assignedExercises}
            onStartExercise={handleStartChildExercise}
            onSelectPracticeTopic={(topicCode) => {
              // Find matching assigned exercise or first exercise for topic
              const matchedEx = assignedExercises.find(e => e.topic.includes(topicCode)) || exercises[0];
              if (matchedEx) {
                handleStartChildExercise(matchedEx);
              }
            }}
          />
        )}

        {childNav === 'exercise' && activeExercise && (
          <ExercisePlayer
            exercise={activeExercise}
            childId={activeChild.id}
            onFinishSubmission={handleFinishSubmission}
            onCancel={() => setChildNav('home')}
          />
        )}

        {childNav === 'results' && recentSubmission && (
          <ChildResultsScreen
            submission={recentSubmission}
            onHome={() => setChildNav('home')}
          />
        )}

        <ParentAuthModal
          parents={users.filter(u => u.role === 'PARENT')}
          isOpen={isParentAuthOpen}
          onClose={() => setIsParentAuthOpen(false)}
          onSuccess={(parent) => {
            setCurrentParent(parent);
            setIsParentAuthOpen(false);
            setViewMode('parent');
            setParentTab('overview');
          }}
        />
      </ChildLayout>
    );
  }

  // Parent Mode
  return (
    <ParentLayout
      currentParent={activeParentUser}
      selectedChild={activeChild}
      activeTab={parentTab}
      onTabChange={(tab) => setParentTab(tab)}
      onSwitchToChild={() => setViewMode('child')}
      onLogoutParent={() => setViewMode('landing')}
      pendingReviewCount={pendingReviewExercises.length}
    >
      {parentTab === 'overview' && (
        <ParentDashboard
          child={activeChild}
          exercises={exercises}
          submissions={submissions}
          weakAreas={weakAreas}
          masteryRecords={masteryRecords}
          onNavigate={(tab) => setParentTab(tab)}
          onGenerateWeakAreaPractice={handleGenerateWeakAreaPractice}
        />
      )}

      {parentTab === 'create' && (
        <CreateExerciseWizard
          curriculum={curriculum}
          templates={templates}
          onExerciseGenerated={handleExerciseGenerated}
          onCancel={() => setParentTab('overview')}
          initialTopicId={wizardInitTopicId}
          initialSkCode={wizardInitSkCode}
          initialSpCode={wizardInitSpCode}
        />
      )}

      {parentTab === 'review' && (
        reviewingExercise ? (
          <ExerciseReviewScreen
            exercise={reviewingExercise}
            childrenProfiles={childrenList}
            currentParent={activeParentUser}
            onApproveAndAssign={handleApproveAndAssign}
            onSaveDraft={handleSaveDraft}
            onBack={() => setParentTab('overview')}
          />
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center space-y-4 border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800">No exercise selected for review.</h2>
            <p className="text-xs text-slate-500">Select an exercise from Overview or Create a new AI exercise.</p>
            <button
              onClick={() => setParentTab('create')}
              className="px-6 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow"
            >
              Create Exercise
            </button>
          </div>
        )
      )}

      {parentTab === 'assignments' && (
        <AssignmentsManager
          exercises={exercises}
          children={childrenList}
          onDeleteExercise={handleDeleteExercise}
        />
      )}

      {parentTab === 'progress' && (
        <ParentProgressScreen
          curriculum={curriculum}
          masteryRecords={masteryRecords}
          submissions={submissions}
        />
      )}

      {parentTab === 'mastery' && (
        <ParentMasteryScreen
          masteryRecords={masteryRecords}
          weakAreas={weakAreas}
          onGeneratePractice={handleGenerateWeakAreaPractice}
        />
      )}

      {parentTab === 'rewards' && (
        <ParentRewardsScreen
          child={activeChild}
          onRefreshChild={refreshProfiles}
        />
      )}

      {parentTab === 'curriculum' && (
        <CurriculumViewer
          curriculum={curriculum}
          onCreateForSp={handleCreateForSp}
        />
      )}

      {parentTab === 'settings' && (
        <ParentSettingsScreen
          parents={users.filter(u => u.role === 'PARENT')}
          children={childrenList}
          currentParent={activeParentUser}
          onRefreshData={refreshProfiles}
        />
      )}
    </ParentLayout>
  );
}
