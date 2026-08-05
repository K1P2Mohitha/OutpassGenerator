import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { outpassService } from '../services/outpassService';
import { StatusBadge } from '../components/StatusBadge';
import { OutpassModal } from '../components/OutpassModal';
import { 
  GraduationCap, 
  PlusCircle, 
  History, 
  QrCode, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Building2, 
  Phone,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const StudentDashboard = () => {
  const { currentUser } = useAuth();
  const [outpasses, setOutpasses] = useState([]);
  const [selectedPassForModal, setSelectedPassForModal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStudentOutpasses = async () => {
    setIsLoading(true);
    const data = await outpassService.getOutpassesByRollNumber(currentUser?.rollNumber);
    setOutpasses(data);
    setIsLoading(false);
  };

  useEffect(() => {
    if (currentUser?.rollNumber) {
      fetchStudentOutpasses();
    }
  }, [currentUser]);

  // Find active outpass (APPROVED, OUT_OF_HOSTEL, or PENDING)
  const activePass = outpasses.find(op => 
    op.status === 'APPROVED' || op.status === 'OUT_OF_HOSTEL' || op.status === 'PENDING_PARENT_VERIFICATION' || op.status === 'PENDING_WARDEN'
  );

  const approvedPass = outpasses.find(op => op.status === 'APPROVED' || op.status === 'OUT_OF_HOSTEL');

  const stats = {
    total: outpasses.length,
    approved: outpasses.filter(op => op.status === 'APPROVED' || op.status === 'OUT_OF_HOSTEL').length,
    returned: outpasses.filter(op => op.status === 'RETURNED').length,
    pending: outpasses.filter(op => op.status === 'PENDING_PARENT_VERIFICATION' || op.status === 'PENDING_WARDEN').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Student Profile Header */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-500/20 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-indigo-600/30">
              {currentUser?.name?.charAt(0) || 'S'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-white">{currentUser?.name}</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono font-bold border border-indigo-500/30">
                  {currentUser?.rollNumber}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {currentUser?.department} • {currentUser?.year}
              </p>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                {currentUser?.hostelBlock} • Room: <strong className="text-slate-200">{currentUser?.roomNumber}</strong>
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <Link
              to="/request-outpass"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
            >
              <PlusCircle className="w-4 h-4" />
              Apply New Outpass
            </Link>
            <Link
              to="/request-history"
              className="px-4 py-2.5 rounded-xl glass-card hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-2 transition-all"
            >
              <History className="w-4 h-4 text-indigo-400" />
              View Pass History
            </Link>
          </div>

        </div>
      </div>

      {/* Active Outpass Banner */}
      {approvedPass ? (
        <div className="glass-panel p-6 rounded-2xl border-2 border-emerald-500/40 bg-emerald-950/20 glow-emerald">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/40">
                <QrCode className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                    ACTIVE APPROVED OUTPASS READY
                  </span>
                  <StatusBadge status={approvedPass.status} />
                </div>
                <h3 className="text-base font-bold text-white mt-1">
                  Pass ID: {approvedPass.id} ({approvedPass.outpassType?.replace('_', ' ')})
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Valid for Departure: <strong>{new Date(approvedPass.departureTime).toLocaleString('en-IN', { timeStyle: 'short', dateStyle: 'short' })}</strong> → Return: <strong>{new Date(approvedPass.expectedReturnTime).toLocaleString('en-IN', { timeStyle: 'short', dateStyle: 'short' })}</strong>
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedPassForModal(approvedPass)}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all shrink-0"
            >
              <QrCode className="w-4 h-4" />
              Open Digital Pass & QR Code
            </button>

          </div>
        </div>
      ) : activePass ? (
        <div className="glass-panel p-6 rounded-2xl border border-amber-500/30 bg-amber-950/20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/40">
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                    OUTPASS IN PROGRESS
                  </span>
                  <StatusBadge status={activePass.status} />
                </div>
                <h3 className="text-base font-bold text-white mt-1">
                  Pass Reference: {activePass.id}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  {activePass.status === 'PENDING_PARENT_VERIFICATION' 
                    ? `Warden is contacting parent (${activePass.parentPhone}) for phone approval.`
                    : 'Parent verified. Awaiting final Warden approval signature.'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedPassForModal(activePass)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700"
            >
              View Application Details
            </button>

          </div>
        </div>
      ) : null}

      {/* Stats Counter Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="glass-card p-4 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Total Requests
          </span>
          <span className="text-2xl font-black text-white">{stats.total}</span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-emerald-500/20">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
            Approved Passes
          </span>
          <span className="text-2xl font-black text-emerald-300">{stats.approved}</span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-amber-500/20">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
            Pending Approval
          </span>
          <span className="text-2xl font-black text-amber-300">{stats.pending}</span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-purple-500/20">
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 block mb-1">
            Completed Visits
          </span>
          <span className="text-2xl font-black text-purple-300">{stats.returned}</span>
        </div>

      </div>

      {/* Recent Outpass History Preview Table */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-lg text-white">Recent Outpass Applications</h3>
            <p className="text-xs text-slate-400">Showing recent outpass activity and approval statuses</p>
          </div>
          <Link to="/request-history" className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {outpasses.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-xs">
            No outpass requests found. Click "Apply New Outpass" above to submit one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Pass ID</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Destination</th>
                  <th className="py-3 px-4">Departure Time</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {outpasses.slice(0, 5).map((op) => (
                  <tr key={op.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-indigo-300">{op.id}</td>
                    <td className="py-3 px-4">
                      <span className="uppercase text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300">
                        {op.outpassType?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-200">{op.destination}</td>
                    <td className="py-3 px-4">
                      {new Date(op.departureTime).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={op.status} isLateReturn={op.isLateReturn} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedPassForModal(op)}
                        className="px-3 py-1 rounded bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 text-xs font-semibold border border-indigo-500/30 transition-all"
                      >
                        View Pass
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Outpass Modal Popup */}
      {selectedPassForModal && (
        <OutpassModal
          outpass={selectedPassForModal}
          onClose={() => setSelectedPassForModal(null)}
        />
      )}

    </div>
  );
};
