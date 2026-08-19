import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, PhoneCall, HeartPulse, Sparkles, HelpCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Top summary row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">ISL CareDesk</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Offline-first emergency sign language recognition and caregiver notification relay platform.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 bg-slate-800/80 px-2.5 py-1 rounded-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              On-Device AI • No Cloud Data Transfer
            </div>
          </div>

          {/* Quick Emergency Helplines */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">India Emergency Lines</h4>
            <ul className="text-xs space-y-1.5 text-slate-400">
              <li className="flex items-center justify-between py-1 border-b border-slate-800">
                <span>National Emergency:</span>
                <span className="font-mono font-bold text-red-400">112</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-slate-800">
                <span>Ambulance / Medical:</span>
                <span className="font-mono font-bold text-red-400">108</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-slate-800">
                <span>Police Helpline:</span>
                <span className="font-mono font-bold text-red-400">100 / 112</span>
              </li>
              <li className="flex items-center justify-between py-1">
                <span>Deaf Relay SOS SMS:</span>
                <span className="font-mono font-bold text-teal-400">+91 91122 00112</span>
              </li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Key Navigation</h4>
            <ul className="text-xs space-y-2 text-slate-400">
              <li>
                <Link to="/recognition" className="hover:text-teal-400 transition-colors">
                  ISL Gesture Recognition
                </Link>
              </li>
              <li>
                <Link to="/emergency" className="hover:text-red-400 transition-colors font-medium">
                  Emergency SOS Console
                </Link>
              </li>
              <li>
                <Link to="/caretaker-dashboard" className="hover:text-teal-400 transition-colors">
                  Caretaker Live Dashboard
                </Link>
              </li>
              <li>
                <Link to="/setup" className="hover:text-teal-400 transition-colors">
                  User Calibration & Setup
                </Link>
              </li>
              <li>
                <Link to="/settings" className="hover:text-teal-400 transition-colors">
                  Offline & Accessibility Settings
                </Link>
              </li>
            </ul>
          </div>

          {/* Accessibility Standards */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Accessibility & Privacy</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Engineered adhering to WCAG 2.1 AAA high-contrast standards and strict offline privacy protocols.
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <div>✓ High-Contrast Accessible Palette</div>
              <div>✓ Zero Cloud Video Processing</div>
              <div>✓ Direct SMS / Relay Dispatch</div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <div>
            © 2026 ISL CareDesk — Indian Sign Language Emergency Relay.
          </div>
          <div className="flex items-center gap-4">
            <Link to="/settings" className="hover:text-slate-200">Device Diagnostics</Link>
            <span>•</span>
            <Link to="/notifications" className="hover:text-slate-200">System Logs</Link>
            <span>•</span>
            <span className="text-emerald-400 font-medium">Offline Engine v2.1 Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
