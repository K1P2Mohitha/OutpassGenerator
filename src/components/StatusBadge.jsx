import React from 'react';
import { Clock, PhoneCall, CheckCircle, XCircle, LogOut, LogIn, AlertTriangle } from 'lucide-react';

export const StatusBadge = ({ status, isLateReturn }) => {
  switch (status) {
    case 'PENDING_PARENT_VERIFICATION':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <PhoneCall className="w-3.5 h-3.5 animate-pulse text-amber-400" />
          Pending Parent Call
        </span>
      );
    case 'PENDING_WARDEN':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          Pending Warden Approval
        </span>
      );
    case 'APPROVED':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 glow-emerald">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          Approved Pass Ready
        </span>
      );
    case 'OUT_OF_HOSTEL':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">
          <LogOut className="w-3.5 h-3.5 text-purple-400" />
          Out of Hostel
        </span>
      );
    case 'RETURNED':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-500/15 text-slate-300 border border-slate-500/30">
          <LogIn className="w-3.5 h-3.5 text-slate-400" />
          Returned to Hostel
          {isLateReturn && (
            <span className="ml-1 text-rose-400 font-bold" title="Returned after 6:00 PM curfew">(Late)</span>
          )}
        </span>
      );
    case 'REJECTED':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
          <XCircle className="w-3.5 h-3.5 text-rose-400" />
          Rejected
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-700 text-slate-300">
          {status}
        </span>
      );
  }
};
