import React, { useState } from 'react';
import { Shield, Lock, X, Check, Key } from 'lucide-react';
import { UserProfile } from '../types';

interface ParentAuthModalProps {
  parents: UserProfile[];
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (parent: UserProfile) => void;
}

export const ParentAuthModal: React.FC<ParentAuthModalProps> = ({ parents, isOpen, onClose, onSuccess }) => {
  const [selectedParentId, setSelectedParentId] = useState<string>(parents[0]?.id || 'parent-syafiq');
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsVerifying(true);

    try {
      const res = await fetch('/api/auth/parent-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: selectedParentId, pin })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        onSuccess(data.user);
        setPin('');
        onClose();
      } else {
        setError(data.error || 'Incorrect PIN. Default PIN is 1234.');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const selectedParent = parents.find(p => p.id === selectedParentId) || parents[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="bg-indigo-900 text-white p-6 relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-700/80 p-2.5 rounded-xl">
              <Shield className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg">Parent Mode Authentication</h3>
              <p className="text-xs text-indigo-200">Parental controls & exercise administration</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-indigo-200 hover:text-white p-1 rounded-full hover:bg-indigo-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleVerify} className="p-6 space-y-5">
          {/* Parent Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Parent Profile
            </label>
            <div className="grid grid-cols-2 gap-3">
              {parents.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedParentId(p.id);
                    setError('');
                  }}
                  className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all text-left ${
                    selectedParentId === p.id
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-bold shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <img
                    src={p.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={p.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-300"
                  />
                  <div>
                    <p className="text-sm font-black">{p.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase">Parent</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* PIN Input */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Enter Parent PIN
              </label>
              <span className="text-[11px] text-indigo-600 font-semibold">(Default PIN: 1234)</span>
            </div>
            <div className="relative">
              <input
                type="password"
                maxLength={6}
                value={pin}
                onChange={e => setPin(e.target.value)}
                placeholder="••••"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-indigo-600 focus:bg-white focus:outline-none text-center text-2xl font-black tracking-widest text-slate-800"
              />
              <Key className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl text-center">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isVerifying || !pin}
              className="flex-1 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{isVerifying ? 'Verifying...' : 'Unlock Parent Mode'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
