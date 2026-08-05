import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserCheck, Shield, ArrowRight, Sparkles, Lock, Mail, Building2 } from 'lucide-react';

export const AdminLogin = () => {
  const { customLogin, loginAsPreset } = useAuth();
  const [roleType, setRoleType] = useState('ADMIN'); // ADMIN (Warden) or SECURITY
  const [email, setEmail] = useState('warden.savitha@svce.ac.in');
  const [staffId, setStaffId] = useState('W-SAVITHA-01');
  const [password, setPassword] = useState('password123');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    customLogin(roleType, email, staffId);
    if (roleType === 'SECURITY') {
      navigate('/security-dashboard');
    } else {
      navigate('/admin-dashboard');
    }
  };

  const handlePresetSelect = (presetKey) => {
    loginAsPreset(presetKey);
    if (presetKey === 'SECURITY') {
      navigate('/security-dashboard');
    } else {
      navigate('/admin-dashboard');
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      <div className="glass-panel p-8 rounded-3xl border border-emerald-500/30 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 glow-emerald">
            {roleType === 'SECURITY' ? <Shield className="w-7 h-7" /> : <UserCheck className="w-7 h-7" />}
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Staff & Warden Portal</h2>
          <p className="text-xs text-slate-300">Authentication portal for SVCE Wardens & Gate Security Personnel</p>
        </div>

        {/* Role Toggle Selector */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950/70 border border-slate-800">
          <button
            type="button"
            onClick={() => {
              setRoleType('ADMIN');
              setEmail('warden.savitha@svce.ac.in');
              setStaffId('W-SAVITHA-01');
            }}
            className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              roleType === 'ADMIN'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Warden Admin
          </button>
          <button
            type="button"
            onClick={() => {
              setRoleType('SECURITY');
              setEmail('gate.security@svce.ac.in');
              setStaffId('SEC-GATE-01');
            }}
            className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              roleType === 'SECURITY'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            Gate Security
          </button>
        </div>

        {/* Preset Demo Buttons */}
        <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Quick Demo Staff Logins:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handlePresetSelect('WARDEN')}
              className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-semibold text-left border border-emerald-500/30 transition-all"
            >
              Mrs. Savitha (Warden)
              <span className="block text-[10px] text-slate-400">Girls Hostel Warden</span>
            </button>
            <button
              type="button"
              onClick={() => handlePresetSelect('SECURITY')}
              className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 text-xs font-semibold text-left border border-purple-500/30 transition-all"
            >
              Officer Rajan (Security)
              <span className="block text-[10px] text-slate-400">Gate Scanner</span>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1">
              Staff ID Number
            </label>
            <input
              type="text"
              value={staffId}
              onChange={(e) => setStaffId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded-xl font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition-all mt-2 text-white ${
              roleType === 'SECURITY'
                ? 'bg-purple-600 hover:bg-purple-500 shadow-purple-600/30'
                : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
            }`}
          >
            Access Staff Control Panel
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-800">
          <Link to="/student-login" className="text-xs text-indigo-400 hover:underline">
            Looking for Student Login? Click here
          </Link>
        </div>

      </div>
    </div>
  );
};
