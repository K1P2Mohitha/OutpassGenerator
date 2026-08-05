import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { outpassService } from '../services/outpassService';
import { StatusBadge } from '../components/StatusBadge';
import { 
  Shield, 
  QrCode, 
  Search, 
  LogOut, 
  LogIn, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  User, 
  Clock, 
  Building2,
  Sparkles,
  Camera
} from 'lucide-react';

export const SecurityDashboard = () => {
  const { currentUser } = useAuth();
  const [outpasses, setOutpasses] = useState([]);
  const [searchPassId, setSearchPassId] = useState('OP-SVCE-2026-001');
  const [activeScannedPass, setActiveScannedPass] = useState(null);
  const [isSimulatingCamera, setIsSimulatingCamera] = useState(false);

  const fetchOutpasses = async () => {
    const data = await outpassService.getAllOutpasses();
    setOutpasses(data);

    // Auto load searched pass if ID exists
    if (searchPassId) {
      const match = data.find(op => op.id.toLowerCase() === searchPassId.trim().toLowerCase());
      if (match) setActiveScannedPass(match);
    }
  };

  useEffect(() => {
    fetchOutpasses();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const cleanId = searchPassId.trim().split('|')[0]; // Handles full QR payload string or raw ID
    const match = outpasses.find(op => op.id.toLowerCase() === cleanId.toLowerCase() || op.rollNumber?.toLowerCase() === cleanId.toLowerCase());
    if (match) {
      setActiveScannedPass(match);
    } else {
      setActiveScannedPass(null);
    }
  };

  const handleSimulateCameraScan = () => {
    setIsSimulatingCamera(true);
    setTimeout(() => {
      setIsSimulatingCamera(false);
      // Pick first approved or active pass for instant demo scan simulation
      const sample = outpasses.find(op => op.status === 'APPROVED' || op.status === 'OUT_OF_HOSTEL') || outpasses[0];
      if (sample) {
        setSearchPassId(sample.id);
        setActiveScannedPass(sample);
      }
    }, 1200);
  };

  const handleMarkDeparture = async () => {
    if (!activeScannedPass) return;
    const updated = await outpassService.markGateDeparture(activeScannedPass.id, currentUser?.name || 'Gate Security Guard');
    setActiveScannedPass(updated);
    fetchOutpasses();
  };

  const handleMarkArrival = async () => {
    if (!activeScannedPass) return;
    const updated = await outpassService.markGateArrival(activeScannedPass.id, currentUser?.name || 'Gate Security Guard');
    setActiveScannedPass(updated);
    fetchOutpasses();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Security Header */}
      <div className="glass-panel p-6 rounded-3xl border border-purple-500/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/40 glow-indigo">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">SVCE Main Gate Security Portal</h1>
              <p className="text-xs text-slate-300">
                Officer: <strong className="text-purple-400">{currentUser?.name}</strong> • Gate Exit & Entry Verification
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: QR Scanner & Lookup */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-5">
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              <QrCode className="w-5 h-5 text-purple-400" />
              Scan Digital Pass / Enter Pass ID
            </h2>

            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1">
                  Outpass ID / Roll Number:
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={searchPassId}
                    onChange={(e) => setSearchPassId(e.target.value)}
                    placeholder="e.g. OP-SVCE-2026-001"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all"
                >
                  Verify Pass ID
                </button>

                <button
                  type="button"
                  onClick={handleSimulateCameraScan}
                  disabled={isSimulatingCamera}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 text-xs font-bold border border-indigo-500/30 flex items-center gap-1.5 transition-all"
                >
                  <Camera className="w-4 h-4 text-indigo-400" />
                  {isSimulatingCamera ? 'Scanning...' : 'Simulate Camera Scan'}
                </button>
              </div>
            </form>

            {/* Camera View Finder Simulation */}
            {isSimulatingCamera && (
              <div className="p-8 bg-slate-950 rounded-2xl border-2 border-dashed border-purple-500/50 flex flex-col items-center justify-center text-center space-y-2 animate-pulse">
                <QrCode className="w-12 h-12 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
                <p className="text-xs font-bold text-purple-300">Camera Reader Active</p>
                <p className="text-[10px] text-slate-400">Position student QR code pass inside frame...</p>
              </div>
            )}

            {/* Quick Demo Scan Buttons */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Quick Gate Test Scans:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {outpasses.slice(0, 4).map((op) => (
                  <button
                    key={op.id}
                    onClick={() => {
                      setSearchPassId(op.id);
                      setActiveScannedPass(op);
                    }}
                    className="p-2 rounded-lg bg-slate-950/60 hover:bg-slate-800 text-left border border-slate-800 text-[11px]"
                  >
                    <span className="font-mono font-bold text-purple-300 block">{op.id}</span>
                    <span className="text-slate-300 font-medium">{op.studentName}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Pass Verification & Gate Actions */}
        <div className="lg:col-span-7">
          {activeScannedPass ? (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/40 space-y-6">
              
              {/* Header Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block mb-1">Pass ID Reference:</span>
                  <span className="font-mono text-base font-extrabold text-purple-300">{activeScannedPass.id}</span>
                </div>
                <div>
                  <StatusBadge status={activeScannedPass.status} isLateReturn={activeScannedPass.isLateReturn} />
                </div>
              </div>

              {/* Student Profile Card */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 text-[11px] block">Student Name</span>
                  <span className="font-bold text-sm text-white">{activeScannedPass.studentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Roll Number</span>
                  <span className="font-mono font-bold text-sm text-indigo-300">{activeScannedPass.rollNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Hostel Block & Room</span>
                  <span className="font-medium text-slate-200">{activeScannedPass.hostelBlock} • {activeScannedPass.roomNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Department</span>
                  <span className="font-medium text-slate-200">{activeScannedPass.department}</span>
                </div>
              </div>

              {/* Outpass Window */}
              <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-800/40 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Destination:</span>
                  <span className="font-bold text-white">{activeScannedPass.destination}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Approved Departure Window:</span>
                  <span className="font-semibold text-purple-300">{new Date(activeScannedPass.departureTime).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Expected Return Deadline:</span>
                  <span className="font-semibold text-purple-300">{new Date(activeScannedPass.expectedReturnTime).toLocaleString()}</span>
                </div>
              </div>

              {/* Security Gate Action Buttons */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                  Execute Gate Security Action:
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Exit Button */}
                  <button
                    onClick={handleMarkDeparture}
                    disabled={activeScannedPass.status === 'OUT_OF_HOSTEL' || activeScannedPass.status === 'RETURNED' || activeScannedPass.status === 'REJECTED'}
                    className="p-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-xl shadow-purple-600/30 flex flex-col items-center justify-center gap-1 transition-all disabled:opacity-40"
                  >
                    <LogOut className="w-6 h-6 mb-1" />
                    <span>MARK GATE DEPARTURE</span>
                    <span className="text-[10px] font-normal text-purple-200">(Student Exiting Campus)</span>
                  </button>

                  {/* Return Button */}
                  <button
                    onClick={handleMarkArrival}
                    disabled={activeScannedPass.status === 'RETURNED' || activeScannedPass.status === 'APPROVED' || activeScannedPass.status === 'REJECTED'}
                    className="p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xl shadow-emerald-600/30 flex flex-col items-center justify-center gap-1 transition-all disabled:opacity-40"
                  >
                    <LogIn className="w-6 h-6 mb-1" />
                    <span>MARK GATE ARRIVAL</span>
                    <span className="text-[10px] font-normal text-emerald-200">(Student Returning to Hostel)</span>
                  </button>

                </div>

                {activeScannedPass.actualExitTime && (
                  <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                    Exit Logged: <strong className="text-purple-300">{new Date(activeScannedPass.actualExitTime).toLocaleString()}</strong> by {activeScannedPass.securityExitMarkedBy}
                  </div>
                )}

                {activeScannedPass.actualEntryTime && (
                  <div className="text-[11px] text-slate-400">
                    Return Logged: <strong className="text-emerald-300">{new Date(activeScannedPass.actualEntryTime).toLocaleString()}</strong> by {activeScannedPass.securityEntryMarkedBy}
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="glass-panel p-12 rounded-3xl text-center text-slate-400 space-y-3">
              <QrCode className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="font-semibold text-sm">Enter a valid Outpass ID or scan a QR code to verify gate entry/exit.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
