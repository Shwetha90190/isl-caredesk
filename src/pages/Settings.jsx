import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Settings as SettingsIcon, 
  User, 
  Globe, 
  Users, 
  Camera, 
  Volume2, 
  MapPin, 
  Bell, 
  Lock, 
  LogOut, 
  Save, 
  CheckCircle2, 
  Sliders,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import StatusBanner from '../components/StatusBanner';
import OfflineBadge from '../components/OfflineBadge';
import { getSession, clearSession } from '../services/auth';
import { demoUser, demoCaretaker } from '../data/mockData';

export default function Settings() {
  const navigate = useNavigate();
  const session = getSession();
  const isCaretaker = session?.role === 'caretaker';

  // Role Tab in settings (Allows viewing User or Caretaker settings)
  const [activeRoleTab, setActiveRoleTab] = useState(isCaretaker ? 'caretaker' : 'user');
  const [saveNotice, setSaveNotice] = useState('');

  // USER SETTINGS STATE
  const [userSettings, setUserSettings] = useState({
    fullName: session?.user?.fullName || demoUser.fullName,
    preferredLanguage: 'Indian Sign Language (ISL) Standard',
    caretakerName: demoCaretaker.name,
    cameraReady: true,
    speechPlayback: true,
    speechRate: 1.0,
    locationPermission: true,
    notificationsEnabled: true,
    privacyOnDevice: true
  });

  // CARETAKER SETTINGS STATE
  const [caretakerSettings, setCaretakerSettings] = useState({
    fullName: session?.user?.fullName || demoCaretaker.fullName,
    connectedUser: 'Demo User (Aarav Sharma)',
    pushNotifications: true,
    smsAlerts: true,
    emergencyAudibleSiren: true,
    privacyConsent: true
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSaveNotice('Preferences saved successfully to local state.');
    setTimeout(() => setSaveNotice(''), 3000);
  };

  const handleSignOut = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 rounded-xl bg-teal-600 text-white">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Settings & Preferences
            </h1>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            Configure on-device accessibility, permissions, and notifications
          </p>
        </div>

        <OfflineBadge showDetails={false} />
      </div>

      {saveNotice && (
        <StatusBanner type="success" message={saveNotice} onClose={() => setSaveNotice('')} />
      )}

      {/* Role Settings Switcher */}
      <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200" role="tablist">
        <button
          type="button"
          onClick={() => setActiveRoleTab('user')}
          className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all text-center ${
            activeRoleTab === 'user'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          Deaf User Settings
        </button>
        <button
          type="button"
          onClick={() => setActiveRoleTab('caretaker')}
          className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all text-center ${
            activeRoleTab === 'caretaker'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          Caretaker Settings
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* ================= USER SETTINGS ================= */}
        {activeRoleTab === 'user' && (
          <div className="space-y-4">
            
            {/* Profile & Preferred Language */}
            <Card padding="p-6" className="space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2 border-b border-slate-200 pb-3">
                <User className="w-4 h-4 text-teal-600" />
                <span>Profile & Language</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Signer Full Name
                  </label>
                  <input
                    type="text"
                    value={userSettings.fullName}
                    onChange={(e) => setUserSettings({ ...userSettings, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Preferred Language
                  </label>
                  <select
                    value={userSettings.preferredLanguage}
                    onChange={(e) => setUserSettings({ ...userSettings, preferredLanguage: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                  >
                    <option value="Indian Sign Language (ISL) Standard">Indian Sign Language (ISL) Standard</option>
                    <option value="ISL + Spoken Hindi Relay (हिन्दी)">ISL + Spoken Hindi Relay (हिन्दी)</option>
                    <option value="ISL + Spoken English Relay">ISL + Spoken English Relay</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Caretaker, Camera & Speech */}
            <Card padding="p-6" className="space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2 border-b border-slate-200 pb-3">
                <Camera className="w-4 h-4 text-teal-600" />
                <span>Caretaker, Camera & Speech (TTS)</span>
              </h2>

              <div className="space-y-4 text-xs font-semibold text-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Registered Caretaker</span>
                    <p className="text-slate-500 font-normal">Direct recipient for emergency location relays</p>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 font-bold">
                    {userSettings.caretakerName}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Camera Recognition Engine</span>
                    <p className="text-slate-500 font-normal">Enable 16:9 on-device gesture keypoint classification</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={userSettings.cameraReady}
                    onChange={(e) => setUserSettings({ ...userSettings, cameraReady: e.target.checked })}
                    className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Offline Speech Synthesis (TTS)</span>
                    <p className="text-slate-500 font-normal">Read constructed sign phrases aloud for hearing bystanders</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={userSettings.speechPlayback}
                    onChange={(e) => setUserSettings({ ...userSettings, speechPlayback: e.target.checked })}
                    className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                  />
                </div>
              </div>
            </Card>

            {/* Location Permission, Notifications & Privacy */}
            <Card padding="p-6" className="space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2 border-b border-slate-200 pb-3">
                <Lock className="w-4 h-4 text-teal-600" />
                <span>Location, Notifications & Privacy</span>
              </h2>

              <div className="space-y-4 text-xs font-semibold text-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Emergency Location Permission</span>
                    <p className="text-slate-500 font-normal">Transmit GPS fix only upon explicit emergency confirmation</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={userSettings.locationPermission}
                    onChange={(e) => setUserSettings({ ...userSettings, locationPermission: e.target.checked })}
                    className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Notifications</span>
                    <p className="text-slate-500 font-normal">Receive caretaker acknowledgment alerts</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={userSettings.notificationsEnabled}
                    onChange={(e) => setUserSettings({ ...userSettings, notificationsEnabled: e.target.checked })}
                    className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Zero Cloud Upload Privacy Protocol</span>
                    <p className="text-slate-500 font-normal">All video and gesture landmarks stay 100% on-device</p>
                  </div>
                  <StatusBadge variant="success" dot={true}>
                    Enforced ✓
                  </StatusBadge>
                </div>
              </div>
            </Card>

          </div>
        )}

        {/* ================= CARETAKER SETTINGS ================= */}
        {activeRoleTab === 'caretaker' && (
          <div className="space-y-4">
            
            <Card padding="p-6" className="space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2 border-b border-slate-200 pb-3">
                <User className="w-4 h-4 text-teal-600" />
                <span>Caretaker Profile & Connected Users</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Caretaker Full Name
                  </label>
                  <input
                    type="text"
                    value={caretakerSettings.fullName}
                    onChange={(e) => setCaretakerSettings({ ...caretakerSettings, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Monitored Connected User
                  </label>
                  <div className="px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 font-bold text-sm">
                    {caretakerSettings.connectedUser}
                  </div>
                </div>
              </div>
            </Card>

            <Card padding="p-6" className="space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2 border-b border-slate-200 pb-3">
                <Bell className="w-4 h-4 text-teal-600" />
                <span>Notifications & Emergency Alerts</span>
              </h2>

              <div className="space-y-4 text-xs font-semibold text-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Push Notifications</span>
                    <p className="text-slate-500 font-normal">Immediate alert popups on incoming emergency signals</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={caretakerSettings.pushNotifications}
                    onChange={(e) => setCaretakerSettings({ ...caretakerSettings, pushNotifications: e.target.checked })}
                    className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-sm font-bold text-slate-900">SMS Location Packets</span>
                    <p className="text-slate-500 font-normal">Receive coordinates via offline SMS fallback</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={caretakerSettings.smsAlerts}
                    onChange={(e) => setCaretakerSettings({ ...caretakerSettings, smsAlerts: e.target.checked })}
                    className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <div>
                    <span className="text-sm font-bold text-slate-900">Emergency Audible Siren</span>
                    <p className="text-slate-500 font-normal">Sound audible siren on active distress dispatch</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={caretakerSettings.emergencyAudibleSiren}
                    onChange={(e) => setCaretakerSettings({ ...caretakerSettings, emergencyAudibleSiren: e.target.checked })}
                    className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                  />
                </div>
              </div>
            </Card>

          </div>
        )}

        {/* Action Controls & Sign Out */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            size="md"
            icon={LogOut}
            onClick={handleSignOut}
            className="text-red-700 hover:bg-red-50 hover:border-red-200 border-slate-300 w-full sm:w-auto"
          >
            Sign Out
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={Save}
            className="w-full sm:w-auto"
          >
            Save Preferences
          </Button>
        </div>

      </form>
    </div>
  );
}
