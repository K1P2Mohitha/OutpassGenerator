import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { outpassService } from '../services/outpassService';
import { StatusBadge } from '../components/StatusBadge';
import { ParentCallModal } from '../components/ParentCallModal';
import { OutpassModal } from '../components/OutpassModal';
import { 
  UserCheck, 
  Search, 
  PhoneCall, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Building2, 
  ShieldAlert, 
  Filter,
  Eye,
  AlertTriangle,
  MessageSquare
} from 'lucide-react';

export const AdminDashboard = () => {
  const { currentUser } = useAuth();
  const [outpasses, setOutpasses] = useState([]);
  const [activeFilter, setActiveFilter] = useState('PENDING_PARENT_VERIFICATION');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals
  const [selectedForParentCall, setSelectedForParentCall] = useState(null);
  const [selectedForPassView, setSelectedForPassView] = useState(null);
  
  // Approval / Rejection state
  const [remarkingId, setRemarkingId] = useState(null);
  const [wardenRemark, setWardenRemark] = useState('');

  const fetchOutpasses = async () => {
    const data = await outpassService.getAllOutpasses();
    setOutpasses(data);
  };

  useEffect(() => {
    fetchOutpasses();
  }, []);

  // Parent Call Modal Submission
  const handleParentCallSubmit = async (id, parentVerified, notes) => {
    await outpassService.recordParentCall(id, parentVerified, notes, currentUser?.name || 'Mrs. K. Savitha');
    setSelectedForParentCall(null);
    fetchOutpasses();
  };

  // Final Warden Approval
  const handleWardenApproval = async (id) => {
    await outpassService.updateOutpassStatus(
      id, 
      'APPROVED', 
      wardenRemark || 'Approved for requested outpass window.', 
      currentUser?.name || 'Mrs. K. Savitha'
    );
    setRemarkingId(null);
    setWardenRemark('');
    fetchOutpasses();
  };

  // Rejection
  const handleWardenRejection = async (id) => {
    await outpassService.updateOutpassStatus(
      id, 
      'REJECTED', 
      wardenRemark || 'Declined by Warden due to administrative policy.', 
      currentUser?.name || 'Mrs. K. Savitha'
    );
    setRemarkingId(null);
    setWardenRemark('');
    fetchOutpasses();
  };

  // Filtered dataset
  const filteredList = outpasses.filter((op) => {
    // Status Filter Tab
    if (activeFilter !== 'ALL') {
      if (activeFilter === 'PENDING_PARENT' && op.status !== 'PENDING_PARENT_VERIFICATION') return false;
      if (activeFilter === 'PENDING_WARDEN' && op.status !== 'PENDING_WARDEN') return false;
      if (activeFilter === 'APPROVED' && (op.status !== 'APPROVED' && op.status !== 'OUT_OF_HOSTEL')) return false;
      if (activeFilter === 'RETURNED' && op.status !== 'RETURNED') return false;
      if (activeFilter === 'REJECTED' && op.status !== 'REJECTED') return false;
    }

    // Roll Number / Name Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchRoll = op.rollNumber?.toLowerCase().includes(q);
      const matchName = op.studentName?.toLowerCase().includes(q);
      const matchRoom = op.roomNumber?.toLowerCase().includes(q);
      const matchId = op.id?.toLowerCase().includes(q);
      return matchRoll || matchName || matchRoom || matchId;
    }

    return true;
  });

  const stats = {
    pendingParent: outpasses.filter(op => op.status === 'PENDING_PARENT_VERIFICATION').length,
    pendingWarden: outpasses.filter(op => op.status === 'PENDING_WARDEN').length,
    activeOut: outpasses.filter(op => op.status === 'OUT_OF_HOSTEL').length,
    lateReturns: outpasses.filter(op => op.isLateReturn).length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-emerald-500/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40 glow-emerald">
              <UserCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">SVCE Hostel Warden Control Center</h1>
              <p className="text-xs text-slate-300">
                Logged in as <strong className="text-emerald-400">{currentUser?.name}</strong> ({currentUser?.assignedBlock || 'Girls Hostel'})
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Counter Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div 
          onClick={() => setActiveFilter('PENDING_PARENT')}
          className="glass-card p-4 rounded-2xl border border-amber-500/30 cursor-pointer hover:bg-slate-800/80 transition-all"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-1 flex items-center gap-1">
            <PhoneCall className="w-3.5 h-3.5 animate-pulse" /> Pending Parent Calls
          </span>
          <span className="text-2xl font-black text-amber-300">{stats.pendingParent}</span>
        </div>

        <div 
          onClick={() => setActiveFilter('PENDING_WARDEN')}
          className="glass-card p-4 rounded-2xl border border-blue-500/30 cursor-pointer hover:bg-slate-800/80 transition-all"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 block mb-1">
            Pending Warden Approval
          </span>
          <span className="text-2xl font-black text-blue-300">{stats.pendingWarden}</span>
        </div>

        <div 
          onClick={() => setActiveFilter('APPROVED')}
          className="glass-card p-4 rounded-2xl border border-purple-500/30 cursor-pointer hover:bg-slate-800/80 transition-all"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 block mb-1">
            Students Currently Out
          </span>
          <span className="text-2xl font-black text-purple-300">{stats.activeOut}</span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-rose-500/30">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400 block mb-1 flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5" /> Late Curfew Flagged
          </span>
          <span className="text-2xl font-black text-rose-300">{stats.lateReturns}</span>
        </div>

      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {[
            { id: 'PENDING_PARENT', label: '1. Parent Call Verification', count: stats.pendingParent },
            { id: 'PENDING_WARDEN', label: '2. Warden Signoff', count: stats.pendingWarden },
            { id: 'APPROVED', label: 'Approved / Out', count: stats.activeOut },
            { id: 'RETURNED', label: 'Returned' },
            { id: 'REJECTED', label: 'Rejected' },
            { id: 'ALL', label: 'All Requests' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeFilter === tab.id
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search Bar by Roll Number */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Roll No, Name, Room..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

      </div>

      {/* Requests Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        {filteredList.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            No outpasses found in this tab.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/80 border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">Student & Roll No</th>
                  <th className="py-3.5 px-4">Hostel Room</th>
                  <th className="py-3.5 px-4">Category & Purpose</th>
                  <th className="py-3.5 px-4">Parent Mobile & Call Status</th>
                  <th className="py-3.5 px-4">Departure & Return</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Warden Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredList.map((op) => (
                  <tr key={op.id} className="hover:bg-slate-800/40 transition-colors">
                    
                    {/* Student Info */}
                    <td className="py-4 px-4">
                      <div className="font-bold text-white text-sm">{op.studentName}</div>
                      <div className="font-mono text-indigo-300 font-semibold">{op.rollNumber}</div>
                      <div className="text-[10px] text-slate-400">{op.department}</div>
                    </td>

                    {/* Room */}
                    <td className="py-4 px-4 font-semibold text-slate-200">
                      <div>{op.hostelBlock}</div>
                      <div className="text-indigo-400 font-mono">Room {op.roomNumber}</div>
                    </td>

                    {/* Purpose */}
                    <td className="py-4 px-4 max-w-xs">
                      <span className="uppercase text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300">
                        {op.outpassType?.replace('_', ' ')}
                      </span>
                      <p className="font-semibold text-slate-200 mt-1">{op.destination}</p>
                      <p className="text-[11px] text-slate-400 italic line-clamp-1">"{op.reason}"</p>
                    </td>

                    {/* Parent Phone & Call Log */}
                    <td className="py-4 px-4">
                      <div className="font-mono font-bold text-emerald-400">{op.parentPhone}</div>
                      <div className="text-[10px] text-slate-300 font-medium">{op.parentName}</div>
                      {op.parentVerified ? (
                        <span className="inline-block mt-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          ✓ Parent Verified
                        </span>
                      ) : (
                        <span className="inline-block mt-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          ! Pending Call
                        </span>
                      )}
                    </td>

                    {/* Departure & Return */}
                    <td className="py-4 px-4 text-[11px]">
                      <div><strong className="text-slate-400">Out:</strong> {new Date(op.departureTime).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</div>
                      <div><strong className="text-slate-400">In:</strong> {new Date(op.expectedReturnTime).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</div>
                    </td>

                    {/* Status Pill */}
                    <td className="py-4 px-4">
                      <StatusBadge status={op.status} isLateReturn={op.isLateReturn} />
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right space-y-2">
                      
                      {op.status === 'PENDING_PARENT_VERIFICATION' && (
                        <button
                          onClick={() => setSelectedForParentCall(op)}
                          className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5 ml-auto shadow-md shadow-amber-600/20 transition-all"
                        >
                          <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
                          Call Parent & Verify
                        </button>
                      )}

                      {(op.status === 'PENDING_WARDEN' || op.status === 'PENDING_PARENT_VERIFICATION') && (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setRemarkingId(op.id)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            Approve
                          </button>

                          <button
                            onClick={() => {
                              setRemarkingId(op.id);
                            }}
                            className="px-2.5 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white text-xs font-semibold border border-rose-500/30 transition-all"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        </div>
                      )}

                      <button
                        onClick={() => setSelectedForPassView(op)}
                        className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 flex items-center gap-1 ml-auto"
                      >
                        <Eye className="w-3.5 h-3.5 text-indigo-400" />
                        View Pass Ticket
                      </button>

                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Warden Remarks Modal Popup */}
      {remarkingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-slate-900 border border-emerald-500/40 rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              Add Warden Remarks / Instructions
            </h3>
            
            <textarea
              rows={3}
              value={wardenRemark}
              onChange={(e) => setWardenRemark(e.target.value)}
              placeholder="e.g. Approved. Student must return strictly before 1:00 PM."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setRemarkingId(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleWardenRejection(remarkingId)}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
              >
                Reject Request
              </button>
              <button
                onClick={() => handleWardenApproval(remarkingId)}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
              >
                Confirm Approval
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Parent Call Modal */}
      {selectedForParentCall && (
        <ParentCallModal
          outpass={selectedForParentCall}
          onClose={() => setSelectedForParentCall(null)}
          onSubmit={handleParentCallSubmit}
        />
      )}

      {/* View Pass Ticket Modal */}
      {selectedForPassView && (
        <OutpassModal
          outpass={selectedForPassView}
          onClose={() => setSelectedForPassView(null)}
        />
      )}

    </div>
  );
};
