import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  GraduationCap, 
  UserCheck, 
  Shield, 
  Clock, 
  QrCode, 
  PhoneCall, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

export const LandingPage = () => {
  const { currentUser } = useAuth();

  return (
    <div className="space-y-16 pb-12">
      
      {/* Hero Section */}
      <div className="relative pt-12 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-6 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Official SVCE Hostel Digital Gate Pass System
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Modern, Secure & Instant <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Hostel Outpass Generator
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Seamless outpass request workflow for SVCE Hostel students. Enforces strict parent phone verification, warden approvals, and scannable digital QR gate security passes.
          </p>

          {/* Quick Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {currentUser ? (
              <Link
                to={
                  currentUser.role === 'STUDENT' ? '/student-dashboard' :
                  currentUser.role === 'ADMIN' ? '/admin-dashboard' : '/security-dashboard'
                }
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
              >
                Go to {currentUser.role === 'STUDENT' ? 'Student Dashboard' : currentUser.role === 'ADMIN' ? 'Warden Portal' : 'Security Scanner'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/student-login"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center gap-2 transition-all hover:scale-105"
                >
                  <GraduationCap className="w-5 h-5" />
                  Student Portal
                </Link>
                <Link
                  to="/admin-login"
                  className="px-6 py-3.5 rounded-xl glass-card hover:bg-slate-800 text-slate-100 font-bold text-sm border border-slate-700 flex items-center gap-2 transition-all hover:scale-105"
                >
                  <UserCheck className="w-5 h-5 text-emerald-400" />
                  Warden & Admin Login
                </Link>
              </>
            )}
          </div>

        </div>
      </div>

      {/* SVCE Outpass Timing Rules Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-indigo-500/30 glow-indigo">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  SVCE Hostel Outpass Timing Rules
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-semibold border border-rose-500/30">
                    Mandatory
                  </span>
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  All hostel outpasses are bound by college administration timing guidelines:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full md:w-auto">
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-0.5">
                  Weekend Local Pass
                </span>
                <span className="text-sm font-extrabold text-white">9:00 AM – 1:00 PM</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">No outpass issued after 1 PM</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 block mb-0.5">
                  Sunday Home Outpass
                </span>
                <span className="text-sm font-extrabold text-white">Until 5:00 PM</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Issued up to 5 PM only</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400 block mb-0.5">
                  Hostel Entry Curfew
                </span>
                <span className="text-sm font-extrabold text-white">6:00 PM Strict</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">No entry after 6 PM without flag</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4-Step Process Workflow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            How SVCE Outpass Process Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Automating the traditional offline paper outpass procedure with digital security
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-indigo-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 font-extrabold text-sm flex items-center justify-center mb-4">
              01
            </div>
            <h3 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
              Request Outpass
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Student fills out departure time, return time, purpose, destination, and parent contact details online.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-indigo-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 font-extrabold text-sm flex items-center justify-center mb-4">
              02
            </div>
            <h3 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
              Parent Call Verification
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Warden places a call to concerned parents. Upon verbal parent consent, outpass moves to approval state.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-indigo-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 font-extrabold text-sm flex items-center justify-center mb-4">
              03
            </div>
            <h3 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
              Digital QR Pass Generated
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Approved outpass generates a scannable digital QR Code pass containing student profile & validity window.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-indigo-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 font-extrabold text-sm flex items-center justify-center mb-4">
              04
            </div>
            <h3 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
              Security Gate Verification
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Gate security officer scans QR code or verifies Pass ID at campus exit and return to log entry time.
            </p>
          </div>

        </div>
      </div>

      {/* Role Portal Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="glass-card p-6 rounded-2xl border border-indigo-500/20 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Student Portal</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Apply for local weekend & home outpasses, view status updates, and access your active QR code pass.
              </p>
            </div>
            <Link
              to="/student-login"
              className="mt-6 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs text-center block transition-all"
            >
              Student Sign In
            </Link>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-emerald-500/20 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mb-4">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Warden Portal</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Review outpass applications, search by Roll Number, log parent call verifications, and approve requests.
              </p>
            </div>
            <Link
              to="/admin-login"
              className="mt-6 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs text-center block transition-all"
            >
              Warden Control Panel
            </Link>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-purple-500/20 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Security Gate Scanner</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Verify student outpass QR code or Pass ID at main gate exit and mark arrival time with late curfew checks.
              </p>
            </div>
            <Link
              to="/admin-login"
              className="mt-6 w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs text-center block transition-all"
            >
              Gatekeeper Portal
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
};
