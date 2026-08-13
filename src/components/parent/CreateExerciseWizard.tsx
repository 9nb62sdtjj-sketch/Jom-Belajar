import React, { useState } from 'react';
import { Sparkles, ChevronRight, ArrowLeft, Check, Layers, BookOpen, FileCode, Sliders, Loader2 } from 'lucide-react';
import { CurriculumDomain, ExerciseTemplate, Exercise } from '../../types';

interface CreateExerciseWizardProps {
  curriculum: CurriculumDomain[];
  templates: ExerciseTemplate[];
  onExerciseGenerated: (exercise: Exercise) => void;
  onCancel: () => void;
  initialTopicId?: string;
  initialSkCode?: string;
  initialSpCode?: string;
}

export const CreateExerciseWizard: React.FC<CreateExerciseWizardProps> = ({
  curriculum,
  templates,
  onExerciseGenerated,
  onCancel,
  initialTopicId,
  initialSkCode,
  initialSpCode
}) => {
  const [step, setStep] = useState<number>(1);

  // Form selections
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicId || curriculum[0]?.topics[0]?.id || 'topic-1');
  const [selectedSkCode, setSelectedSkCode] = useState<string>(initialSkCode || '1.2');
  const [selectedSpCode, setSelectedSpCode] = useState<string>(initialSpCode || '1.2.2');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('tmpl-count-objects');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [includeStimulus, setIncludeStimulus] = useState<boolean>(true);
  const [mixQuestionTypes, setMixQuestionTypes] = useState<boolean>(true);
  const [randomiseQuestions, setRandomiseQuestions] = useState<boolean>(true);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Find selected objects
  const allTopics = curriculum.flatMap(d => d.topics);
  const currentTopic = allTopics.find(t => t.id === selectedTopicId) || allTopics[0];
  const currentSkList = currentTopic?.skList || [];
  const currentSk = currentSkList.find(sk => sk.code === selectedSkCode || sk.id === selectedSkCode) || currentSkList[0];
  const currentSpList = currentSk?.spList || [];
  const currentSp = currentSpList.find(sp => sp.code === selectedSpCode || sp.id === selectedSpCode) || currentSpList[0];

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError('');

    try {
      const res = await fetch('/api/exercises/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: 'Matematik',
          year: 1,
          topic: currentTopic?.name,
          sk: `${currentSk?.code} ${currentSk?.name}`,
          sp: `${currentSp?.code} ${currentSp?.name}`,
          templateId: selectedTemplateId,
          difficulty,
          questionCount,
          includeStimulus,
          mixQuestionTypes
        })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to generate questions');
      }

      const generatedExercise: Exercise = await res.json();
      onExerciseGenerated(generatedExercise);
    } catch (err: any) {
      setError(err.message || 'Error communicating with AI question generator.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Wizard Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-8 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider mb-2 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guided AI Question Generator</span>
          </div>
          <h2 className="text-2xl font-black">Create Mathematics Exercise</h2>
          <p className="text-xs text-indigo-200 mt-1">
            Step {step} of 8 — Select parameters for Year 1 Mathematics (KSSR Semakan)
          </p>
        </div>

        <button
          onClick={onCancel}
          className="text-indigo-200 hover:text-white px-3 py-1.5 rounded-xl hover:bg-white/10 text-xs font-bold transition"
        >
          Cancel
        </button>
      </div>

      {/* Progress Bar Steps */}
      <div className="bg-slate-100 border-b border-slate-200 px-6 py-3 overflow-x-auto flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500">
        {[
          '1. Topic',
          '2. SK',
          '3. SP',
          '4. Template',
          '5. Difficulty',
          '6. Count',
          '7. Options',
          '8. Generate'
        ].map((stepLabel, idx) => {
          const stepNum = idx + 1;
          const isDone = step > stepNum;
          const isCurrent = step === stepNum;
          return (
            <div
              key={idx}
              onClick={() => stepNum < step && setStep(stepNum)}
              className={`flex items-center gap-1.5 cursor-pointer whitespace-nowrap px-2 py-1 rounded-lg transition ${
                isCurrent
                  ? 'bg-indigo-600 text-white font-extrabold shadow-sm'
                  : isDone
                  ? 'text-indigo-900 bg-indigo-50 hover:bg-indigo-100'
                  : 'text-slate-400 pointer-events-none'
              }`}
            >
              <span>{stepLabel}</span>
              {isDone && <Check className="w-3 h-3 text-indigo-700" />}
            </div>
          );
        })}
      </div>

      {/* Wizard Body */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* STEP 1: Select Topic */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 1: Select Mathematics Topic
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {allTopics.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setSelectedTopicId(t.id);
                    setSelectedSkCode(t.skList[0]?.code || '1.1');
                    setSelectedSpCode(t.skList[0]?.spList[0]?.code || '1.1.1');
                  }}
                  className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                    selectedTopicId === t.id
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-bold shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-md inline-block w-fit mb-1">
                    Topic {t.code}
                  </span>
                  <p className="text-sm font-extrabold">{t.name}</p>
                  <p className="text-[11px] text-slate-500 mt-2 font-medium">{t.skList.length} Standard Kandungan</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Select Standard Kandungan (SK) */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 2: Select Standard Kandungan (SK) for {currentTopic.name}
            </h3>
            <div className="space-y-2.5">
              {currentSkList.map(sk => (
                <button
                  key={sk.id}
                  onClick={() => {
                    setSelectedSkCode(sk.code);
                    setSelectedSpCode(sk.spList[0]?.code || '1.1.1');
                  }}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                    selectedSkCode === sk.code
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-bold shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div>
                    <span className="text-xs font-black text-indigo-700 mr-2">SK {sk.code}</span>
                    <span className="text-sm font-extrabold">{sk.name}</span>
                  </div>
                  <span className="text-xs text-slate-500">{sk.spList.length} SP</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Select Standard Pembelajaran (SP) */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 3: Select Standard Pembelajaran (SP) for SK {currentSk.code}
            </h3>
            <div className="space-y-2.5">
              {currentSpList.map(sp => (
                <button
                  key={sp.id}
                  onClick={() => setSelectedSpCode(sp.code)}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${
                    selectedSpCode === sp.code
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-bold shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-black bg-amber-200 text-amber-950 px-2 py-0.5 rounded-md">
                      SP {sp.code}
                    </span>
                    <span className="text-sm font-extrabold">{sp.name}</span>
                  </div>
                  {sp.description && <p className="text-xs text-slate-600 leading-relaxed">{sp.description}</p>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Select Exercise Template */}
        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 4: Select Mathematics Exercise Template
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
              {templates.map(tmpl => (
                <button
                  key={tmpl.id}
                  onClick={() => setSelectedTemplateId(tmpl.id)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                    selectedTemplateId === tmpl.id
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-bold shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-md mb-1 inline-block">
                      {tmpl.category}
                    </span>
                    <p className="text-sm font-black">{tmpl.name}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{tmpl.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: Select Difficulty */}
        {step === 5 && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 5: Select Difficulty Level
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { id: 'easy', label: 'Easy (Mudah)', desc: 'Basic numbers & clear visual guides' },
                { id: 'medium', label: 'Medium (Sederhana)', desc: 'Standard KSSR Year 1 curriculum challenge' },
                { id: 'hard', label: 'Hard (Mencabar)', desc: 'Multi-step word problems and higher order thinking' }
              ].map(d => (
                <button
                  key={d.id}
                  onClick={() => setDifficulty(d.id as any)}
                  className={`p-5 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center ${
                    difficulty === d.id
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-black shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="text-2xl mb-2">{d.id === 'easy' ? '🌱' : d.id === 'medium' ? '⚡' : '🔥'}</span>
                  <span className="text-sm font-black">{d.label}</span>
                  <span className="text-[11px] text-slate-500 mt-1">{d.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 6: Number of Questions */}
        {step === 6 && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 6: Select Number of Questions
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {[5, 10, 15, 20, 30, 50].map(count => (
                <button
                  key={count}
                  onClick={() => setQuestionCount(count)}
                  className={`py-4 rounded-2xl border-2 text-center transition-all ${
                    questionCount === count
                      ? 'border-indigo-600 bg-indigo-600 text-white font-black text-xl shadow-md'
                      : 'border-slate-200 hover:border-slate-300 text-slate-800 font-bold text-lg'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 7: Optional Settings */}
        {step === 7 && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 7: Question Generation Options
            </h3>
            <div className="space-y-3">
              <label className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                <div>
                  <p className="text-sm font-extrabold text-slate-800">Include Visual Stimulus</p>
                  <p className="text-xs text-slate-500">Include diagrams, pictures of apples, coins, clocks, or shapes</p>
                </div>
                <input
                  type="checkbox"
                  checked={includeStimulus}
                  onChange={e => setIncludeStimulus(e.target.checked)}
                  className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
                />
              </label>

              <label className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                <div>
                  <p className="text-sm font-extrabold text-slate-800">Mix Question Types</p>
                  <p className="text-xs text-slate-500">Combine multiple choice, number inputs, ordering, and picture selection</p>
                </div>
                <input
                  type="checkbox"
                  checked={mixQuestionTypes}
                  onChange={e => setMixQuestionTypes(e.target.checked)}
                  className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
                />
              </label>

              <label className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                <div>
                  <p className="text-sm font-extrabold text-slate-800">Randomise Questions & Choices</p>
                  <p className="text-xs text-slate-500">Ensure unique question sequence and answer positions</p>
                </div>
                <input
                  type="checkbox"
                  checked={randomiseQuestions}
                  onChange={e => setRandomiseQuestions(e.target.checked)}
                  className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>
        )}

        {/* STEP 8: Final Confirmation & Generate */}
        {step === 8 && (
          <div className="space-y-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              STEP 8: Confirm Parameters & Generate
            </h3>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-slate-500">Topic:</span>
                <span className="font-bold text-slate-900">{currentTopic.name}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-slate-500">SK & SP:</span>
                <span className="font-bold text-slate-900">SK {currentSk.code} • SP {currentSp.code}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-slate-500">Difficulty:</span>
                <span className="font-extrabold text-indigo-700 uppercase">{difficulty}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">Questions:</span>
                <span className="font-bold text-slate-900">{questionCount} Questions</span>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-2xl">
                {error}
              </div>
            )}
          </div>
        )}

        {/* Wizard Footer Navigation */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            disabled={step === 1 || isGenerating}
            onClick={() => setStep(step - 1)}
            className="py-3 px-5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {step < 8 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerate}
              className="py-3.5 px-8 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-sm rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-2 border border-amber-400"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-slate-950" />
                  <span>AI Generating Questions...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 fill-slate-950" />
                  <span>GENERATE EXERCISE</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
