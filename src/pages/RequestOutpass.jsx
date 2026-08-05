import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { outpassService, validateSvceTimingRules } from '../services/outpassService';
import { 
  PlusCircle, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  AlertTriangle, 
  CheckCircle2, 
  User, 
  Building2,
  FileText,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const RequestOutpass = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // Helper default dates
  const now = new Date();
  const defaultDeparture = new Date(now.getTime() + 60 * 60 * 1000).toISOString().slice(0, 16); // 1 hour from now
  const defaultReturn = new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString().slice(0, 16); // 4 hours from now

  const [outpassType, setOutpassType] = useState('WEEKEND_LOCAL');
  const [destination, setDestination] = useState('Tambaram Main Market, Chennai');
  const [reason, setReason] = useState('Buying course textbooks and project components');
  const [departureTime, setDepartureTime] = useState(defaultDeparture);
  const [expectedReturnTime, setExpectedReturnTime] = useState(defaultReturn);
  const [parentName, setParentName] = useState(currentUser?.parentName || 'Mr. K. Ramesh');
  const [parentPhone, setParentPhone] = useState(currentUser?.parentPhone || '+91 98401 23456');
  
  const [validationResult, setValidationResult] = useState({ isValid: true, errors: [], warnings: [] });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate times on change
  useEffect(() => {
    const result = validateSvceTimingRules(outpassType, departureTime, expectedReturnTime);
    setValidationResult(result);
  }, [outpassType, departureTime, expectedReturnTime]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validationResult.isValid) return;

    setIsSubmitting(true);
    await outpassService.createOutpass({
      studentName: currentUser?.name || 'Ananya R',
      rollNumber: currentUser?.rollNumber || '2021CS0142',
      department: currentUser?.department || 'Computer Science',
      year: currentUser?.year || 'III Year',
      hostelBlock: currentUser?.hostelBlock || 'Girls Hostel - Block B',
      roomNumber: currentUser?.roomNumber || 'B-304',
      parentName,
      parentPhone,
      outpassType,
      reason,
      destination,
      departureTime,
      expectedReturnTime
    });
    setIsSubmitting(false);
    navigate('/student-dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <PlusCircle className="w-8 h-8 text-indigo-400" />
          Apply for SVCE Hostel Outpass
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Complete the digital outpass request form. Enforces SVCE timing rules and parent phone verification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Application Form */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-6">
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Outpass Type Selector */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                Select Outpass Category:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                <button
                  type="button"
                  onClick={() => setOutpassType('WEEKEND_LOCAL')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    outpassType === 'WEEKEND_LOCAL'
                      ? 'bg-indigo-600/20 border-indigo-500 text-white ring-2 ring-indigo-500/30'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-bold text-xs text-indigo-300 block mb-0.5">Weekend Local Pass</span>
                  <span className="text-[10px] text-slate-400 block">Saturdays & Sundays (9:00 AM – 1:00 PM)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOutpassType('HOME_OUTPASS')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    outpassType === 'HOME_OUTPASS'
                      ? 'bg-purple-600/20 border-purple-500 text-white ring-2 ring-purple-500/30'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-bold text-xs text-purple-300 block mb-0.5">Home Outpass</span>
                  <span className="text-[10px] text-slate-400 block">Sunday home departure until 5:00 PM</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOutpassType('EMERGENCY')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    outpassType === 'EMERGENCY'
                      ? 'bg-rose-600/20 border-rose-500 text-white ring-2 ring-rose-500/30'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-bold text-xs text-rose-300 block mb-0.5">Emergency Outpass</span>
                  <span className="text-[10px] text-slate-400 block">Medical or urgent family leave</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOutpassType('SPECIAL')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    outpassType === 'SPECIAL'
                      ? 'bg-amber-600/20 border-amber-500 text-white ring-2 ring-amber-500/30'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-bold text-xs text-amber-300 block mb-0.5">Special Permission</span>
                  <span className="text-[10px] text-slate-400 block">Inter-college events / Symposia</span>
                </button>

              </div>
            </div>

            {/* Departure & Return Date/Time Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  Departure Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={departureTime}
                  onChange={(e) => setDepartureTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  Expected Return Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={expectedReturnTime}
                  onChange={(e) => setExpectedReturnTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
            </div>

            {/* Validation Feedback Alerts */}
            {validationResult.errors.length > 0 && (
              <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs space-y-1">
                <span className="font-bold flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-rose-400" /> Timing Validation Error:
                </span>
                {validationResult.errors.map((err, idx) => (
                  <p key={idx}>• {err}</p>
                ))}
              </div>
            )}

            {validationResult.warnings.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs space-y-1">
                <span className="font-bold flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" /> SVCE Rule Warning:
                </span>
                {validationResult.warnings.map((warn, idx) => (
                  <p key={idx}>• {warn}</p>
                ))}
              </div>
            )}

            {validationResult.isValid && validationResult.warnings.length === 0 && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Requested outpass timings comply with SVCE Hostel rules!
              </div>
            )}

            {/* Destination & Purpose */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                Destination Address / City
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Tambaram Main Market, Chennai"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                Detailed Purpose & Reason
              </label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="State reason for leave in detail..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            {/* Parent Contact Info */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                Parent Verification Contact Information
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-0.5">Parent / Guardian Name</label>
                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-0.5">Parent Mobile Phone Number</label>
                  <input
                    type="tel"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white font-mono"
                    required
                  />
                </div>
              </div>

              <p className="text-[10px] text-slate-400 italic">
                Warden will place a call to this phone number to verify parent consent before approving outpass.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!validationResult.isValid || isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting Application...' : 'Submit Outpass Request'}
              <ArrowRight className="w-4 h-4" />
            </button>

          </form>

        </div>

        {/* Live Preview Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-indigo-500/20 space-y-4">
            <h3 className="font-extrabold text-white text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Live Digital Pass Ticket Preview
            </h3>
            
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-xs">
              <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                <div>
                  <span className="font-extrabold text-white block">SRI VENKATESWARA COLLEGE OF ENG.</span>
                  <span className="text-[10px] text-indigo-400 uppercase font-mono">HOSTEL DIGITAL OUTPASS</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  PENDING PARENT CALL
                </span>
              </div>

              <div className="space-y-1.5 text-slate-300">
                <p><strong className="text-slate-400">Student:</strong> {currentUser?.name || 'Ananya R'} ({currentUser?.rollNumber || '2021CS0142'})</p>
                <p><strong className="text-slate-400">Hostel:</strong> {currentUser?.hostelBlock || 'Girls Hostel'} • {currentUser?.roomNumber || 'B-304'}</p>
                <p><strong className="text-slate-400">Category:</strong> {outpassType.replace('_', ' ')}</p>
                <p><strong className="text-slate-400">Destination:</strong> {destination || 'Not specified'}</p>
                <p><strong className="text-slate-400">Departure:</strong> {departureTime ? new Date(departureTime).toLocaleString() : 'Pending'}</p>
                <p><strong className="text-slate-400">Expected Return:</strong> {expectedReturnTime ? new Date(expectedReturnTime).toLocaleString() : 'Pending'}</p>
                <p><strong className="text-slate-400">Parent Phone:</strong> {parentPhone}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-400 text-center">
                QR Code pass will unlock automatically upon Warden approval.
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
