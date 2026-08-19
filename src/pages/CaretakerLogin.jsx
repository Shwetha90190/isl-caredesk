import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  ShieldCheck, 
  Lock, 
  Phone, 
  ArrowRight, 
  CheckCircle2, 
  UserPlus,
  Mail,
  UserCheck
} from 'lucide-react';
import OfflineBadge from '../components/OfflineBadge';
import StatusBanner from '../components/StatusBanner';
import { loginAsDemoCaretaker, setSession } from '../services/auth';

export default function CaretakerLogin() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setError('Please provide your registered mobile/email and password.');
      return;
    }

    setSuccess('Caretaker authenticated. Directing to Dashboard...');
    setSession({
      isAuthenticated: true,
      user: {
        id: `ct-${Date.now()}`,
        fullName: 'Sunita Sharma',
        mobile: identifier,
        role: 'caretaker'
      },
      role: 'caretaker'
    });

    setTimeout(() => {
      navigate('/caretaker-dashboard');
    }, 600);
  };

  const handleContinueAsDemoCaretaker = () => {
    loginAsDemoCaretaker();
    setSuccess('Signed in as Demo Caretaker (Sunita Sharma). Directing to Caretaker Dashboard...');
    setTimeout(() => {
      navigate('/caretaker-dashboard');
    }, 500);
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 space-y-6">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 rounded-2xl bg-slate-900 text-white mb-2 shadow-sm">
          <Users className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Caretaker & Doctor Sign In
        </h1>
        <p className="text-sm font-medium text-slate-600">
          Remote monitoring & live emergency alerts for family guardians
        </p>
      </div>

      <div className="flex justify-center">
        <OfflineBadge showDetails={false} />
      </div>

      <div className="card-solid p-6 sm:p-8 space-y-6">
        
        {/* Fast 1-Click Demo Caretaker Button */}
        <button
          type="button"
          onClick={handleContinueAsDemoCaretaker}
          className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-black text-white font-extrabold text-sm shadow-sm transition-colors flex items-center justify-center gap-2 focus:ring-4 focus:ring-slate-300"
        >
          <UserCheck className="w-5 h-5 text-teal-400" />
          <span>Continue as Demo Caretaker (Sunita Sharma)</span>
        </button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full"></div>
          <span className="bg-white px-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
            Or Sign In with Credentials
          </span>
        </div>

        {error && (
          <StatusBanner type="warning" message={error} onClose={() => setError('')} />
        )}

        {success && (
          <StatusBanner type="success" message={success} />
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Registered Phone or Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-5 h-5" />
              </div>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="+91 98765 43210 / caretaker@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Password / Passcode
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-base shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <span>Enter Caretaker Dashboard</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* Footer Links */}
        <div className="pt-4 border-t border-slate-200 text-center space-y-2.5 text-xs">
          <div>
            <span className="text-slate-600">New Caretaker? </span>
            <Link to="/caretaker-setup" className="font-bold text-teal-700 hover:underline">
              Register Caretaker Profile
            </Link>
          </div>
          <div>
            <Link to="/login" className="font-semibold text-slate-700 hover:text-slate-900 flex items-center justify-center gap-1">
              ← Switch to Deaf Signer Login
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
