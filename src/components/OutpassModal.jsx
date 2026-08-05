import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { StatusBadge } from './StatusBadge';
import { X, Printer, Building2, ShieldCheck, CheckCircle2, AlertOctagon, User, Calendar, MapPin, Phone } from 'lucide-react';

export const OutpassModal = ({ outpass, onClose }) => {
  if (!outpass) return null;

  const handlePrint = () => {
    window.print();
  };

  const isApproved = outpass.status === 'APPROVED' || outpass.status === 'OUT_OF_HOSTEL' || outpass.status === 'RETURNED';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-indigo-500/30 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-8">
        
        {/* Modal Top Actions Header (hidden on print) */}
        <div className="no-print flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
            <ShieldCheck className="w-4 h-4" />
            Official SVCE Hostel Digital Outpass Pass
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save Pass
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Outpass Content */}
        <div className="printable-pass p-6 sm:p-8 bg-slate-900 text-slate-100">
          
          {/* Header Seal */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-xl shadow-lg">
                SVCE
              </div>
              <div>
                <h2 className="font-extrabold text-lg sm:text-xl text-white tracking-wide">
                  SRI VENKATESWARA COLLEGE OF ENGINEERING
                </h2>
                <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">
                  Hostel Administration • Official Gate Exit & Entry Pass
                </p>
                <p className="text-[11px] text-slate-400">Pennalur, Sriperumbudur, Tamil Nadu 602117</p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <div className="text-[10px] uppercase font-mono text-slate-400">PASS REFERENCE NO.</div>
              <div className="text-xs font-mono font-bold text-indigo-300">{outpass.id}</div>
            </div>
          </div>

          {/* Pass Status Banner */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700">
            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-1">Outpass Status</span>
              <StatusBadge status={outpass.status} isLateReturn={outpass.isLateReturn} />
            </div>
            
            <div className="text-right">
              <span className="text-xs font-semibold text-slate-400 block mb-1">Outpass Type</span>
              <span className="text-xs font-bold text-slate-200 uppercase px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {outpass.outpassType?.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Main Body: Details & QR Code */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            
            {/* Student & Pass Information */}
            <div className="md:col-span-2 space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-slate-950/50 border border-slate-800">
                <div>
                  <span className="text-slate-400 text-[11px] flex items-center gap-1 mb-0.5">
                    <User className="w-3 h-3 text-indigo-400" /> Student Name
                  </span>
                  <span className="font-bold text-sm text-white">{outpass.studentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] mb-0.5 block">Roll Number</span>
                  <span className="font-mono font-bold text-sm text-indigo-300">{outpass.rollNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] mb-0.5 block">Department & Year</span>
                  <span className="font-medium text-slate-200">{outpass.department} ({outpass.year})</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] mb-0.5 block">Hostel Room No.</span>
                  <span className="font-medium text-slate-200">{outpass.hostelBlock} • {outpass.roomNumber}</span>
                </div>
              </div>

              {/* Destination & Reason */}
              <div className="space-y-2 p-3 rounded-lg bg-slate-950/50 border border-slate-800">
                <div>
                  <span className="text-slate-400 text-[11px] flex items-center gap-1 mb-0.5">
                    <MapPin className="w-3 h-3 text-purple-400" /> Destination Address
                  </span>
                  <span className="font-semibold text-slate-200">{outpass.destination}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block mb-0.5">Reason for Outpass</span>
                  <span className="text-slate-300 italic">"{outpass.reason}"</span>
                </div>
              </div>

              {/* Timing Schedule */}
              <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-indigo-950/20 border border-indigo-800/40">
                <div>
                  <span className="text-indigo-300 text-[11px] flex items-center gap-1 mb-1 font-semibold">
                    <Calendar className="w-3 h-3 text-indigo-400" /> Departure Time
                  </span>
                  <span className="font-bold text-slate-100 block text-xs">
                    {new Date(outpass.departureTime).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    })}
                  </span>
                </div>
                <div>
                  <span className="text-indigo-300 text-[11px] flex items-center gap-1 mb-1 font-semibold">
                    <Calendar className="w-3 h-3 text-indigo-400" /> Expected Return Time
                  </span>
                  <span className="font-bold text-slate-100 block text-xs">
                    {new Date(outpass.expectedReturnTime).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    })}
                  </span>
                </div>
              </div>

              {/* Parent & Warden Approvals */}
              <div className="space-y-2 p-3 rounded-lg bg-slate-950/50 border border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px] flex items-center gap-1">
                    <Phone className="w-3 h-3 text-emerald-400" /> Parent Phone Verification
                  </span>
                  {outpass.parentVerified ? (
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Call Verified ({outpass.parentPhone})
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-amber-400">
                      Pending Call ({outpass.parentPhone})
                    </span>
                  )}
                </div>
                {outpass.parentCallNotes && (
                  <p className="text-[11px] text-slate-400 italic">Call Log: {outpass.parentCallNotes}</p>
                )}

                {outpass.wardenRemarks && (
                  <div className="pt-2 border-t border-slate-800">
                    <span className="text-[11px] font-semibold text-indigo-300 block">Warden Approval Remarks:</span>
                    <p className="text-[11px] text-slate-300">{outpass.wardenRemarks} — <span className="font-semibold text-slate-400">{outpass.wardenName}</span></p>
                  </div>
                )}
              </div>

            </div>

            {/* Scannable Digital Gate QR Code */}
            <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl text-slate-900 shadow-inner">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                GATE SECURITY QR PASS
              </div>

              {isApproved ? (
                <div className="p-2 bg-white rounded-lg border-2 border-indigo-600">
                  <QRCodeSVG 
                    value={outpass.qrPayload || outpass.id} 
                    size={150} 
                    level="H"
                    includeMargin={true}
                  />
                </div>
              ) : (
                <div className="w-[150px] h-[150px] bg-slate-100 rounded-lg flex flex-col items-center justify-center text-center p-2 text-slate-500 text-xs">
                  <AlertOctagon className="w-8 h-8 text-amber-500 mb-1" />
                  <span>QR Pass Pending Approval</span>
                </div>
              )}

              <div className="mt-3 text-center">
                <span className="font-mono text-xs font-bold text-slate-900 block">{outpass.id}</span>
                <span className="text-[10px] text-slate-500 font-medium">Show to Security Officer at Gate</span>
              </div>
            </div>

          </div>

          {/* Gate Departure & Arrival Timestamps (if completed) */}
          {(outpass.actualExitTime || outpass.actualEntryTime) && (
            <div className="mt-6 p-3 rounded-lg bg-purple-950/30 border border-purple-800/40 text-xs">
              <div className="font-bold text-purple-300 mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Gate Security Exit & Return Log
              </div>
              <div className="grid grid-cols-2 gap-2 text-slate-300">
                <div>
                  <span className="text-slate-400 text-[11px]">Hostel Departure: </span>
                  {outpass.actualExitTime ? (
                    <span className="font-semibold">{new Date(outpass.actualExitTime).toLocaleString()} ({outpass.securityExitMarkedBy})</span>
                  ) : 'Not Left Yet'}
                </div>
                <div>
                  <span className="text-slate-400 text-[11px]">Hostel Return: </span>
                  {outpass.actualEntryTime ? (
                    <span className={`font-semibold ${outpass.isLateReturn ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {new Date(outpass.actualEntryTime).toLocaleString()} {outpass.isLateReturn ? '(LATE CURFEW ENTRY)' : ''}
                    </span>
                  ) : 'Not Returned Yet'}
                </div>
              </div>
            </div>
          )}

          {/* Footer Notice */}
          <div className="mt-6 pt-4 border-t border-slate-800 text-center text-[10px] text-slate-400">
            This digital outpass must be presented at the SVCE Main Gate security scanner during exit and entry.
            Entry into hostel will strictly not be permitted without valid pass verification.
          </div>

        </div>

      </div>
    </div>
  );
};
