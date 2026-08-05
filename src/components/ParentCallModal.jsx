import React, { useState } from 'react';
import { X, PhoneCall, CheckCircle, XCircle, AlertCircle, MessageSquare } from 'lucide-react';

export const ParentCallModal = ({ outpass, onClose, onSubmit }) => {
  const [parentVerified, setParentVerified] = useState(true);
  const [callNotes, setCallNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!outpass) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await onSubmit(outpass.id, parentVerified, callNotes);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-slate-900 border border-indigo-500/30 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
            <PhoneCall className="w-4 h-4 text-emerald-400 animate-bounce" />
            SVCE Warden Parent Verification Call Log
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Student & Parent Info Card */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-slate-400 block">Student Requesting Outpass</span>
                <p className="text-sm font-bold text-white">{outpass.studentName} ({outpass.rollNumber})</p>
                <p className="text-xs text-slate-300">{outpass.hostelBlock} • Room {outpass.roomNumber}</p>
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {outpass.id}
              </span>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block">Parent Contact Name</span>
                <p className="text-sm font-semibold text-slate-200">{outpass.parentName}</p>
              </div>
              <a
                href={`tel:${outpass.parentPhone}`}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                {outpass.parentPhone}
              </a>
            </div>
          </div>

          {/* Outpass Reason Preview */}
          <div className="text-xs text-slate-300 bg-slate-800/50 p-3 rounded-lg border border-slate-700/60">
            <span className="text-slate-400 font-semibold block mb-0.5">Outpass Destination & Purpose:</span>
            <p className="font-medium text-slate-200">{outpass.destination}</p>
            <p className="italic text-slate-400">"{outpass.reason}"</p>
          </div>

          {/* Call Result Selection */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
              Parent Call Response Outcome:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setParentVerified(true)}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  parentVerified
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 ring-2 ring-emerald-500/30'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-800'
                }`}
              >
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Parent Approved (YES)
              </button>

              <button
                type="button"
                onClick={() => setParentVerified(false)}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  !parentVerified
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 ring-2 ring-rose-500/30'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-800'
                }`}
              >
                <XCircle className="w-4 h-4 text-rose-400" />
                Parent Declined / Refused (NO)
              </button>
            </div>
          </div>

          {/* Call Notes Input */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
              Warden Call Notes & Verification Remarks
            </label>
            <textarea
              rows={3}
              value={callNotes}
              onChange={(e) => setCallNotes(e.target.value)}
              placeholder="e.g. Spoke to father at 10:15 AM. Confirmed student is travelling home for sister's wedding."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !callNotes.trim()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Recording Log...' : 'Save Parent Verification Log'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
