import React from 'react';
import { Building2, ShieldAlert, Clock, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="glass-panel border-t border-slate-800/80 mt-16 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <Building2 className="w-5 h-5 text-indigo-400" />
              <span className="font-extrabold text-white text-base">SVCE HOSTEL PORTAL</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sri Venkateswara College of Engineering (SVCE) Hostel Digital Outpass Management & Verification Platform.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Outpass Timing Rules
            </h4>
            <ul className="text-xs text-slate-400 space-y-1.5">
              <li><strong className="text-slate-200">Weekend Local Pass:</strong> Sat & Sun (9 AM – 1 PM)</li>
              <li><strong className="text-slate-200">Sunday Home Pass:</strong> Until 5:00 PM</li>
              <li><strong className="text-slate-200">Hostel Curfew:</strong> Strict Return before 6:00 PM</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              Verification Process
            </h4>
            <ul className="text-xs text-slate-400 space-y-1.5">
              <li>1. Submit digital request form</li>
              <li>2. Warden phones registered parent</li>
              <li>3. Digital QR pass generated on approval</li>
              <li>4. Present QR to gate security for exit & entry</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              Hostel Emergency Contacts
            </h4>
            <div className="text-xs text-slate-400 space-y-1">
              <p><span className="text-slate-300 font-semibold">Girls Hostel Warden:</span> +91 94440 12345</p>
              <p><span className="text-slate-300 font-semibold">Boys Hostel Warden:</span> +91 94440 54321</p>
              <p><span className="text-slate-300 font-semibold">Main Gate Security:</span> +91 44 2715 2000</p>
            </div>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-800/60 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Sri Venkateswara College of Engineering - Hostel Administration. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
