import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  KeyRound, 
  Mail, 
  Lock, 
  ArrowRight, 
  UserCheck, 
  Users, 
  HelpCircle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import OfflineBadge from '../components/OfflineBadge';
import StatusBanner from '../components/StatusBanner';
import { loginAsDemoUser, setSession } from '../services/auth';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [forgotNotice, setForgotNotice] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please provide your email and password.');
      return;
    }

    setSuccess('Signed in successfully! Redirecting to User Setup...');
    setSession({
      isAuthenticated: true,
      user: {
        id: `usr-${Date.now()}`,
        fullName: 'Aarav Sharma',
        email: email,
        role: 'user'
      },
      role: 'user'
    });

    setTimeout(() => {
      navigate('/setup');
    }, 600);
  };

  const handleContinueAsDemoUser = () => {
    loginAsDemoUser();
    setSuccess('Signed in as Demo User (Aarav Sharma). Directing to User Setup...');
    setTimeout(() => {
      navigate('/setup');
    }, 500);
  };

  const handleForgotPassword = () => {
    setForgotNotice('For the offline prototype, you can sign in directly with Continue as Demo User.');
    setTimeout(() => setForgotNotice(''), 4500);
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 space-y-6">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 mb-1">
          <KeyRound className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Deaf User Sign In
        </h1>
        <p className="text-sm font-medium text-slate-600">
          Access your personal gesture dictionary & emergency relay
        </p>
      </div>

      <div className="flex justify-center">
        <OfflineBadge showDetails={false} />
      </div>

      <Card padding="p-6 sm:p-8" className="space-y-6">
        
        {/* Continue as Demo User Button */}
        <Button
          variant="primary"
          size="lg"
          fullWidth={true}
          icon={UserCheck}
          onClick={handleContinueAsDemoUser}
        >
          Continue as Demo User
        </Button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full"></div>
          <span className="bg-white px-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
            Or Sign In With Email
          </span>
        </div>

        {error && (
          <StatusBanner type="warning" message={error} onClose={() => setError('')} />
        )}

        {success && (
          <StatusBanner type="success" message={success} />
        )}

        {forgotNotice && (
          <StatusBanner type="info" message={forgotNotice} onClose={() => setForgotNotice('')} />
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          
          {/* Email */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav.sharma@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Password
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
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

          {/* Sign In Button */}
          <Button
            type="submit"
            variant="secondary"
            size="lg"
            fullWidth={true}
            icon={ArrowRight}
            className="bg-slate-900 hover:bg-black text-white border-none mt-2"
          >
            Sign In
          </Button>

          {/* Create Account Button */}
          <Link to="/register" className="w-full inline-block pt-1">
            <Button
              variant="outline"
              size="md"
              fullWidth={true}
            >
              Create Account
            </Button>
          </Link>

        </form>

        <div className="pt-2 text-center text-xs text-slate-600">
          <Link to="/caretaker-login" className="font-semibold text-slate-700 hover:text-slate-900 flex items-center justify-center gap-1">
            <Users className="w-4 h-4 text-slate-500" />
            <span>Switch to Caretaker Sign In</span>
          </Link>
        </div>

      </Card>

    </div>
  );
}
