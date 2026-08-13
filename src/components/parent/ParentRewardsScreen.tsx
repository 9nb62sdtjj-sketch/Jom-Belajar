import React, { useState, useEffect } from 'react';
import { Award, MinusCircle, PlusCircle, Lock, EyeOff, History } from 'lucide-react';
import { ChildProfile, StarTransaction } from '../../types';

interface ParentRewardsScreenProps {
  child: ChildProfile;
  onRefreshChild: () => void;
}

export const ParentRewardsScreen: React.FC<ParentRewardsScreenProps> = ({ child, onRefreshChild }) => {
  const [deductAmount, setDeductAmount] = useState<number>(50);
  const [parentNote, setParentNote] = useState<string>('Mainan / Toy Reward');
  const [transactions, setTransactions] = useState<StarTransaction[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchTransactions = async () => {
    try {
      const res = await fetch(`/api/child/${child.id}/rewards`);
      if (res.ok) {
        const data = await res.json();
        setTransactions(data.transactions || []);
      }
    } catch (err) {
      console.error('Error fetching transactions:', err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [child.id]);

  const handleDeduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (deductAmount <= 0) return;
    setIsSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/child/${child.id}/rewards/deduct`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: deductAmount, parentNote })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setMessage({ type: 'success', text: `Deducted ${deductAmount} stars successfully.` });
        onRefreshChild();
        fetchTransactions();
        setParentNote('');
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to deduct stars.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Error connecting to server.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Star & Reward Management</h1>
        <p className="text-xs text-slate-500">
          Manage long-term star currency and record private parent reward redemptions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Star Balance & Deduct Form */}
        <div className="md:col-span-1 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl p-5 text-slate-950 text-center shadow-md border border-amber-300">
            <span className="text-4xl">⭐</span>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-950 mt-1">
              Current Star Balance
            </p>
            <p className="text-4xl font-black mt-1">{child.starBalance.toLocaleString()}</p>
            <p className="text-[10px] font-semibold text-amber-900 mt-2">
              No maximum limit • Balance persists indefinitely
            </p>
          </div>

          <form onSubmit={handleDeduct} className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-wider">
              <MinusCircle className="w-4 h-4 text-red-500" />
              <span>Deduct Stars (Redeem Reward)</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Select Amount</label>
              <div className="grid grid-cols-4 gap-2">
                {[20, 50, 100, 500].map(amt => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setDeductAmount(amt)}
                    className={`py-2 rounded-xl border-2 text-xs font-extrabold transition ${
                      deductAmount === amt
                        ? 'border-red-600 bg-red-50 text-red-900'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    -{amt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">Private Parent Note</label>
                <span className="text-[10px] text-indigo-700 font-bold flex items-center gap-1">
                  <EyeOff className="w-3 h-3" />
                  <span>Hidden from child</span>
                </span>
              </div>
              <input
                type="text"
                value={parentNote}
                onChange={e => setParentNote(e.target.value)}
                placeholder='e.g. "Bought Lego toy", "Ice cream treat"'
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
              />
            </div>

            {message && (
              <div
                className={`p-3 rounded-xl text-xs font-bold text-center ${
                  message.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || child.starBalance < deductAmount}
              className="w-full py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow transition"
            >
              {isSubmitting ? 'Processing...' : `Confirm -${deductAmount} Stars Deduction`}
            </button>
          </form>
        </div>

        {/* Transaction History Ledger */}
        <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-black text-slate-900">Star Transaction History</h2>
          </div>

          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {transactions.map(tx => {
              const isEarned = tx.amount > 0;
              return (
                <div
                  key={tx.id}
                  className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-900">
                      {tx.exerciseTitle || tx.parentNote || 'Star Transaction'}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {new Date(tx.createdAt).toLocaleString()} • Balance after: {tx.balanceAfter}
                    </p>
                    {tx.parentNote && (
                      <p className="text-[10px] text-indigo-700 font-bold flex items-center gap-1">
                        <Lock className="w-3 h-3 text-indigo-500" />
                        <span>Private Note: {tx.parentNote}</span>
                      </p>
                    )}
                  </div>

                  <span
                    className={`text-sm font-black ${
                      isEarned ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    {isEarned ? `+⭐ ${tx.amount}` : `-⭐ ${Math.abs(tx.amount)}`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
