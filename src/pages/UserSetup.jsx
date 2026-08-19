import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Users, 
  ShieldCheck, 
  Camera, 
  MapPin, 
  Bell, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Globe, 
  Sparkles, 
  Heart,
  Sliders
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import OfflineBadge from '../components/OfflineBadge';
import StatusBanner from '../components/StatusBanner';
import { getStoredUserProfile, saveUserProfile, getStoredContacts, saveStoredContacts } from '../services/offlineStorage';
import { getSession, loginAsDemoUser } from '../services/auth';

export default function UserSetup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [successMessage, setSuccessMessage] = useState('');

  // Step 1: Profile State
  const [profile, setProfile] = useState(() => {
    const user = getStoredUserProfile();
    return {
      fullName: user.fullName || 'Aarav Sharma',
      preferredLanguage: user.primaryLanguage || 'Indian Sign Language (ISL) Standard'
    };
  });

  // Step 2: Caretaker State
  const [caretaker, setCaretaker] = useState(() => {
    const contacts = getStoredContacts();
    const primary = contacts[0] || {};
    return {
      name: primary.name || 'Sunita Sharma',
      contact: primary.phone || '+91 98765 43210',
      relationship: primary.relation || 'Mother / Primary Caretaker',
      connectedStatus: 'Connected ✓'
    };
  });

  // Step 3: Permissions State (Simulated frontend permissions)
  const [permissions, setPermissions] = useState({
    cameraReady: true,
    locationReady: true,
    notificationsReady: true
  });

  const handleFinishSetup = () => {
    // Save to storage
    saveUserProfile({
      fullName: profile.fullName,
      primaryLanguage: profile.preferredLanguage,
      bloodGroup: 'O+',
      emergencyNote: 'Deaf / ISL Signer.'
    });

    saveStoredContacts([
      {
        id: 'ct-primary',
        name: caretaker.name,
        relation: caretaker.relationship,
        phone: caretaker.contact,
        isPrimary: true,
        notifyViaSms: true
      }
    ]);

    // Ensure session is set
    const session = getSession();
    if (!session || !session.isAuthenticated) {
      loginAsDemoUser();
    }

    setSuccessMessage('Setup Complete! Launching Recognition Dashboard...');
    setTimeout(() => {
      navigate('/recognition');
    }, 700);
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 mb-1">
          <Sliders className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          User Setup Wizard
        </h1>
        <p className="text-sm font-medium text-slate-600">
          Calibrate your signer profile, trusted caretaker, and on-device sensors
        </p>
      </div>

      <div className="flex justify-center">
        <OfflineBadge showDetails={true} />
      </div>

      {/* 3-Step Progress Indicator */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {[
          { num: 1, title: 'Profile', icon: User },
          { num: 2, title: 'Trusted Caretaker', icon: Users },
          { num: 3, title: 'Permissions', icon: ShieldCheck },
        ].map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.num;
          const isDone = currentStep > step.num;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => setCurrentStep(step.num)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                isActive
                  ? 'bg-teal-50 border-teal-600 text-teal-950 ring-2 ring-teal-600 shadow-sm'
                  : isDone
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                    isActive ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {step.num}
                  </span>
                )}
                <Icon className={`w-4 h-4 ${isActive ? 'text-teal-700' : 'text-slate-500'}`} />
              </div>
              <div className="text-xs font-extrabold leading-tight truncate">{step.title}</div>
            </button>
          );
        })}
      </div>

      {successMessage && (
        <StatusBanner type="success" message={successMessage} />
      )}

      {/* STEP 1: Profile */}
      {currentStep === 1 && (
        <Card padding="p-6 sm:p-8" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <User className="w-5 h-5 text-teal-600" />
              <span>Step 1: Signer Profile</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Verify your personal information for on-device emergency identification
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Preferred Sign Language Standard
              </label>
              <select
                value={profile.preferredLanguage}
                onChange={(e) => setProfile({ ...profile, preferredLanguage: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              >
                <option value="Indian Sign Language (ISL) Standard">Indian Sign Language (ISL) Standard</option>
                <option value="ISL + Spoken Hindi Relay (हिन्दी)">ISL + Spoken Hindi Relay (हिन्दी)</option>
                <option value="ISL + Spoken English Relay">ISL + Spoken English Relay</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              variant="primary"
              size="lg"
              icon={ArrowRight}
              onClick={() => setCurrentStep(2)}
            >
              Next: Trusted Caretaker
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 2: Trusted Caretaker */}
      {currentStep === 2 && (
        <Card padding="p-6 sm:p-8" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-600" />
              <span>Step 2: Trusted Caretaker Setup</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Registered primary contact to receive direct SOS location alerts
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Caretaker Name
                </label>
                <input
                  type="text"
                  value={caretaker.name}
                  onChange={(e) => setCaretaker({ ...caretaker, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Email / Mobile Number
                </label>
                <input
                  type="text"
                  value={caretaker.contact}
                  onChange={(e) => setCaretaker({ ...caretaker, contact: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Relationship
                </label>
                <input
                  type="text"
                  value={caretaker.relationship}
                  onChange={(e) => setCaretaker({ ...caretaker, relationship: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Connection Status
                </label>
                <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-extrabold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{caretaker.connectedStatus}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="secondary"
              size="md"
              icon={ArrowLeft}
              onClick={() => setCurrentStep(1)}
            >
              Back
            </Button>

            <Button
              variant="primary"
              size="lg"
              icon={ArrowRight}
              onClick={() => setCurrentStep(3)}
            >
              Next: Permissions
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 3: Permissions */}
      {currentStep === 3 && (
        <Card padding="p-6 sm:p-8" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-600" />
              <span>Step 3: Simulated Sensor Permissions</span>
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Verify local hardware readiness for offline gesture vision and emergency relays
            </p>
          </div>

          <div className="space-y-3">
            
            {/* Camera */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-teal-100 text-teal-700">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Camera Access</h3>
                  <p className="text-xs text-slate-500">Required for 16:9 on-device gesture tracking</p>
                </div>
              </div>
              <StatusBadge variant="success" dot={true}>
                ✓ Camera Ready
              </StatusBadge>
            </div>

            {/* Location */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-teal-100 text-teal-700">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Emergency Geolocation</h3>
                  <p className="text-xs text-slate-500">Shared strictly after emergency confirmation</p>
                </div>
              </div>
              <StatusBadge variant="success" dot={true}>
                ✓ Location Ready
              </StatusBadge>
            </div>

            {/* Notifications */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-teal-100 text-teal-700">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Alert Notifications</h3>
                  <p className="text-xs text-slate-500">Caretaker acknowledgment push messages</p>
                </div>
              </div>
              <StatusBadge variant="success" dot={true}>
                ✓ Notifications Ready
              </StatusBadge>
            </div>

          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <Button
              variant="secondary"
              size="md"
              icon={ArrowLeft}
              onClick={() => setCurrentStep(2)}
            >
              Back
            </Button>

            <Button
              variant="primary"
              size="lg"
              icon={CheckCircle2}
              onClick={handleFinishSetup}
            >
              Finish Setup → Recognition Dashboard
            </Button>
          </div>
        </Card>
      )}

    </div>
  );
}
