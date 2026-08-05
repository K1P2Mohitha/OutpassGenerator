import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { outpassService } from '../services/outpassService';
import { StatusBadge } from '../components/StatusBadge';
import { OutpassModal } from '../components/OutpassModal';
import { History, Search, Filter, QrCode, Calendar, MapPin, Printer } from 'lucide-react';

export const RequestHistory = () => {
  const { currentUser } = useAuth();
  const [outpasses, setOutpasses] = useState([]);
  const [activeTab, setActiveTab] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPass, setSelectedPass] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOutpasses = async () => {
    setIsLoading(true);
    const data = await outpassService.getOutpassesByRollNumber(currentUser?.rollNumber);
    setOutpasses(data);
    setIsLoading(false);
  };

  useEffect(() => {
    if (currentUser?.rollNumber) {
      fetchOutpasses();
    }
  }, [currentUser]);

  const filteredOutpasses = outpasses.filter((op) => {
    // Filter tab
    if (activeTab === 'APPROVED' && (op.status !== 'APPROVED' && op.status !== 'OUT_OF_HOSTEL')) return false;
    if (activeTab === 'PENDING' && (op.status !== 'PENDING_PARENT_VERIFICATION' && op.status !== 'PENDING_WARDEN')) return false;
    if (activeTab === 'RETURNED' && op.status !== 'RETURNED') return false;
    if (activeTab === 'REJECTED' && op.status !== 'REJECTED') return false;

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = op.id.toLowerCase().includes(q);
      const matchDest = op.destination.toLowerCase().includes(q);
      const matchReason = op.reason.toLowerCase().includes(q);
      return matchId || matchDest || matchReason;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <History className="w-8 h-8 text-indigo-400" />
            Outpass Request History
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Complete record of your past and active outpass applications
          </p>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {[
            { id: 'ALL', label: 'All Requests' },
            { id: 'APPROVED', label: 'Approved & Active' },
            { id: 'PENDING', label: 'Pending Approval' },
            { id: 'RETURNED', label: 'Returned' },
            { id: 'REJECTED', label: 'Rejected' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Pass ID, Destination..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

      </div>

      {/* Outpass Grid Cards */}
      {filteredOutpasses.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl text-center text-slate-400 space-y-2">
          <History className="w-10 h-10 text-slate-600 mx-auto" />
          <p className="font-semibold text-sm">No outpasses match the selected filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOutpasses.map((op) => (
            <div
              key={op.id}
              className="glass-card p-6 rounded-2xl border border-slate-800 glass-card-hover flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-indigo-300">{op.id}</span>
                  <StatusBadge status={op.status} isLateReturn={op.isLateReturn} />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300">
                    {op.outpassType?.replace('_', ' ')}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    {op.destination}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">"{op.reason}"</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-[11px]">Departure:</span>
                    <span className="font-medium">{new Date(op.departureTime).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-[11px]">Return:</span>
                    <span className="font-medium">{new Date(op.expectedReturnTime).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Parent Phone: <strong className="text-slate-200">{op.parentPhone}</strong>
                </span>
                <button
                  onClick={() => setSelectedPass(op)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-bold border border-indigo-500/30 transition-all flex items-center gap-1"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  Digital Pass
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Modal View */}
      {selectedPass && (
        <OutpassModal
          outpass={selectedPass}
          onClose={() => setSelectedPass(null)}
        />
      )}

    </div>
  );
};
