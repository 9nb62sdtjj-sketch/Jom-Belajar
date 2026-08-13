import React, { useState } from 'react';
import { Settings, Save, User, Key, Sparkles } from 'lucide-react';
import { UserProfile, ChildProfile } from '../../types';

interface ParentSettingsScreenProps {
  parents: UserProfile[];
  children: ChildProfile[];
  currentParent: UserProfile;
  onRefreshData: () => void;
}

export const ParentSettingsScreen: React.FC<ParentSettingsScreenProps> = ({
  parents,
  children,
  currentParent,
  onRefreshData
}) => {
  const [parent1Name, setParent1Name] = useState<string>(parents[0]?.name || 'Syafiq');
  const [parent2Name, setParent2Name] = useState<string>(parents[1]?.name || 'Farihah');
  const [childName, setChildName] = useState<string>(children[0]?.name || 'Syifa Afiyah');
  const [parentPin, setParentPin] = useState<string>(currentParent.pin || '1234');
  const [message, setMessage] = useState<string>('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    try {
      if (parents[0]) {
        await fetch(`/api/users/${parents[0].id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: parent1Name, pin: parentPin })
        });
      }

      if (parents[1]) {
        await fetch(`/api/users/${parents[1].id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: parent2Name, pin: parentPin })
        });
      }

      if (children[0]) {
        await fetch(`/api/children/${children[0].id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: childName })
        });
      }

      setMessage('Settings updated successfully!');
      onRefreshData();
    } catch (err) {
      setMessage('Failed to update settings.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Family Profiles & Settings</h1>
        <p className="text-xs text-slate-500">
          Manage family account names, child profiles, and parent security PIN
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
        <div className="space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">Parents Configuration</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Parent 1 Name</label>
              <input
                type="text"
                value={parent1Name}
                onChange={e => setParent1Name(e.target.value)}
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Parent 2 Name</label>
              <input
                type="text"
                value={parent2Name}
                onChange={e => setParent2Name(e.target.value)}
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">Child Profile</h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Child Name</label>
            <input
              type="text"
              value={childName}
              onChange={e => setChildName(e.target.value)}
              required
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">Parent Security PIN</h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Parent Access PIN</label>
            <input
              type="password"
              maxLength={6}
              value={parentPin}
              onChange={e => setParentPin(e.target.value)}
              required
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 tracking-widest"
            />
          </div>
        </div>

        {message && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl text-center">
            {message}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Save Family Settings</span>
        </button>
      </form>
    </div>
  );
};
