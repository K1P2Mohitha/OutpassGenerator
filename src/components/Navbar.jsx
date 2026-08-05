import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  UserCheck, 
  Shield, 
  GraduationCap, 
  LogOut, 
  ChevronDown, 
  PlusCircle, 
  History, 
  LayoutDashboard,
  QrCode,
  Sparkles
} from 'lucide-react';

export const Navbar = () => {
  const { currentUser, loginAsPreset, logout, PRESET_USERS } = useAuth();
  const [showDemoDropdown, setShowDemoDropdown] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleDemoSwitch = (presetKey) => {
    loginAsPreset(presetKey);
    setShowDemoDropdown(false);
    if (presetKey.startsWith('STUDENT')) {
      navigate('/student-dashboard');
    } else if (presetKey === 'WARDEN') {
      navigate('/admin-dashboard');
    } else if (presetKey === 'SECURITY') {
      navigate('/security-dashboard');
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-white tracking-wide">SVCE HOSTEL</span>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                  PASS HUB
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Digital Outpass Portal</p>
            </div>
          </Link>

          {/* Nav Links based on Role */}
          <div className="hidden md:flex items-center gap-1">
            {currentUser?.role === 'STUDENT' && (
              <>
                <Link
                  to="/student-dashboard"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    isActive('/student-dashboard') 
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link
                  to="/request-outpass"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    isActive('/request-outpass') 
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <PlusCircle className="w-4 h-4" />
                  New Outpass
                </Link>
                <Link
                  to="/request-history"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    isActive('/request-history') 
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <History className="w-4 h-4" />
                  Pass History
                </Link>
              </>
            )}

            {currentUser?.role === 'ADMIN' && (
              <Link
                to="/admin-dashboard"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isActive('/admin-dashboard') 
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <UserCheck className="w-4 h-4 text-emerald-400" />
                Warden Control Panel
              </Link>
            )}

            {currentUser?.role === 'SECURITY' && (
              <Link
                to="/security-dashboard"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  isActive('/security-dashboard') 
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <QrCode className="w-4 h-4 text-purple-400" />
                Security Gate Scanner
              </Link>
            )}
          </div>

          {/* User Profile & Demo Switcher */}
          <div className="flex items-center gap-3">
            
            {/* Demo Switcher Quick Menu */}
            <div className="relative">
              <button
                onClick={() => setShowDemoDropdown(!showDemoDropdown)}
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs font-semibold text-indigo-300 flex items-center gap-1.5 transition-colors shadow-sm"
                title="Switch test accounts easily"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Demo User Switch</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showDemoDropdown && (
                <div className="absolute right-0 mt-2 w-64 glass-panel rounded-xl shadow-2xl py-2 border border-indigo-500/20 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 mb-1">
                    Select Demo Account:
                  </div>
                  
                  <button
                    onClick={() => handleDemoSwitch('STUDENT_1')}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-800/70 flex items-center gap-2 text-slate-200"
                  >
                    <GraduationCap className="w-4 h-4 text-indigo-400" />
                    <div>
                      <p className="font-semibold text-white">Ananya R (Student)</p>
                      <p className="text-[10px] text-slate-400">Roll: 2021CS0142 | Block B</p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleDemoSwitch('STUDENT_2')}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-800/70 flex items-center gap-2 text-slate-200"
                  >
                    <GraduationCap className="w-4 h-4 text-indigo-400" />
                    <div>
                      <p className="font-semibold text-white">Kavin S (Student)</p>
                      <p className="text-[10px] text-slate-400">Roll: 2021EC0089 | Block A</p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleDemoSwitch('WARDEN')}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-800/70 flex items-center gap-2 text-slate-200 border-t border-slate-800/60 mt-1 pt-2"
                  >
                    <UserCheck className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="font-semibold text-white">Mrs. Savitha (Warden)</p>
                      <p className="text-[10px] text-emerald-400 font-medium">Girls Hostel Warden</p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleDemoSwitch('SECURITY')}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-800/70 flex items-center gap-2 text-slate-200"
                  >
                    <Shield className="w-4 h-4 text-purple-400" />
                    <div>
                      <p className="font-semibold text-white">Officer Rajan (Security)</p>
                      <p className="text-[10px] text-purple-400 font-medium">Main Gate Scanner</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Current Active User Badge */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-bold text-slate-100">{currentUser.name}</p>
                  <p className="text-[10px] text-indigo-300 font-mono">
                    {currentUser.role === 'STUDENT' ? currentUser.rollNumber : currentUser.designation || currentUser.role}
                  </p>
                </div>
                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/student-login"
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Student Login
                </Link>
                <Link
                  to="/admin-login"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 transition-all"
                >
                  Admin / Warden
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};
