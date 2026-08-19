import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  HeartPulse, 
  Camera, 
  Users, 
  ArrowRight, 
  ShieldCheck, 
  WifiOff, 
  Sparkles, 
  UserCheck, 
  AlertOctagon,
  Eye,
  CheckCircle2,
  Lock,
  Globe
} from 'lucide-react';
import OfflineBadge from '../components/OfflineBadge';
import StatusBanner from '../components/StatusBanner';
import Button from '../components/Button';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { loginAsDemoUser, loginAsDemoCaretaker } from '../services/auth';

export default function Welcome() {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [actionNotice, setActionNotice] = useState('');

  const handleDemoUserLogin = () => {
    loginAsDemoUser();
    setActionNotice('Logged in as Demo User (Aarav Sharma). Directing to User Setup...');
    setTimeout(() => {
      navigate('/setup');
    }, 500);
  };

  const handleDemoCaretakerLogin = () => {
    loginAsDemoCaretaker();
    setActionNotice('Logged in as Demo Caretaker (Sunita Sharma). Directing to Caretaker Dashboard...');
    setTimeout(() => {
      navigate('/caretaker-dashboard');
    }, 500);
  };

  return (
    <div className="space-y-10 pb-16">
      
      {/* 1. Hero Landing Section */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-12 shadow-sm">
        <div className="max-w-4xl mx-auto space-y-6 text-center sm:text-left">
          
          {/* Top Status & Language Strip */}
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3">
            <OfflineBadge showDetails={true} />
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
              <Globe className="w-3.5 h-3.5 text-teal-700" />
              <span>Language:</span>
              <button 
                type="button"
                onClick={() => setSelectedLanguage('English')} 
                className={`px-2.5 py-0.5 rounded-md transition-colors ${
                  selectedLanguage === 'English' ? 'bg-teal-600 text-white font-bold' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                EN
              </button>
              <button 
                type="button"
                onClick={() => setSelectedLanguage('Hindi')} 
                className={`px-2.5 py-0.5 rounded-md transition-colors ${
                  selectedLanguage === 'Hindi' ? 'bg-teal-600 text-white font-bold' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                हिन्दी (HI)
              </button>
            </div>
          </div>

          {/* Slogan & Title */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-extrabold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>Sign. Communicate. Get help.</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              ISL <span className="text-teal-700">CareDesk</span>
            </h1>

            <p className="text-base sm:text-xl font-medium text-slate-700 leading-relaxed max-w-3xl">
              Offline Indian Sign Language recognition with emergency assistance.
            </p>
          </div>

          {/* Quick Demo Access Bar */}
          <div className="p-4 sm:p-5 bg-teal-50 border border-teal-200 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-950 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-teal-700" />
              <span>Instant Hackathon Demo Logins (1-Click):</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                variant="primary"
                size="lg"
                icon={UserCheck}
                onClick={handleDemoUserLogin}
                className="w-full"
              >
                Continue as Demo User
              </Button>

              <Button
                variant="secondary"
                size="lg"
                icon={Users}
                onClick={handleDemoCaretakerLogin}
                className="w-full bg-slate-900 hover:bg-black text-white border-none"
              >
                Continue as Demo Caretaker
              </Button>
            </div>
          </div>

        </div>
      </section>

      {actionNotice && (
        <StatusBanner type="success" message={actionNotice} onClose={() => setActionNotice('')} />
      )}

      {/* 2. Two Large Role Selection Cards */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Choose Your Role
          </h2>
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            Select how you will be using ISL CareDesk today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          
          {/* Card 1: Deaf User */}
          <Card
            variant="teal"
            padding="p-8"
            className="flex flex-col justify-between space-y-6 hover:shadow-md transition-all"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center shadow-sm">
                <Camera className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <StatusBadge variant="teal">Deaf & Hard of Hearing</StatusBadge>
                <h3 className="text-2xl font-black text-slate-900">I am a Deaf User</h3>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                  Use on-device camera vision to translate Indian Sign Language into speech, compose sentences, and trigger 1-tap caretaker emergency SOS alerts.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/login" className="w-full inline-block">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth={true}
                  icon={ArrowRight}
                >
                  Continue as Deaf User
                </Button>
              </Link>
            </div>
          </Card>

          {/* Card 2: Caretaker */}
          <Card
            variant="default"
            padding="p-8"
            className="flex flex-col justify-between space-y-6 hover:shadow-md transition-all border-slate-300"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
                <Users className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <StatusBadge variant="neutral">Guardian / Doctor / Family</StatusBadge>
                <h3 className="text-2xl font-black text-slate-900">I am a Caretaker</h3>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                  Receive live emergency distress notifications, track high-precision GPS coordinates on a tactical map, and provide instant response assistance.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/caretaker-login" className="w-full inline-block">
                <Button
                  variant="secondary"
                  size="lg"
                  fullWidth={true}
                  icon={ArrowRight}
                  className="bg-slate-900 hover:bg-black text-white border-none"
                >
                  Continue as Caretaker
                </Button>
              </Link>
            </div>
          </Card>

        </div>
      </section>

      {/* 3. Footer Links Strip (Privacy, Accessibility, About) */}
      <footer className="max-w-4xl mx-auto pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-semibold">
        <div className="flex items-center gap-6">
          <Link to="/settings" className="hover:text-teal-700 transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link to="/settings" className="hover:text-teal-700 transition-colors">
            Accessibility Standards (WCAG 2.1)
          </Link>
          <span>•</span>
          <Link to="/welcome" className="hover:text-teal-700 transition-colors">
            About ISL CareDesk
          </Link>
        </div>

        <div className="text-slate-400 font-normal">
          © 2026 ISL CareDesk • 100% Offline On-Device AI
        </div>
      </footer>

    </div>
  );
}
