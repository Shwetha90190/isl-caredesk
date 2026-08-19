import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Phone, 
  Lock, 
  Heart, 
  Bell, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  UserCheck
} from 'lucide-react';
import OfflineBadge from '../components/OfflineBadge';
import StatusBanner from '../components/StatusBanner';
import { registerCaretaker, loginAsDemoCaretaker } from '../services/auth';
import { saveStoredContacts, DEFAULT_CONTACTS } from '../services/offlineStorage';

export default function CaretakerSetup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    relationship: 'Mother / Primary Guardian',
    notifySms: true,
    notifyPush: true,
    notifyCallRelay: true,
    notifyUrgentSiren: true
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName.trim()) {
      setError('Please enter your Full Name.');
      return;
    }
    if (!formData.email.trim() || !formData.mobile.trim()) {
      setError('Please provide your Email and Mobile number.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // Register caretaker session
    const session = registerCaretaker({
      fullName: formData.fullName,
      email: formData.email,
      mobile: formData.mobile,
      relationship: formData.relationship,
      notificationPreferences: {
        sms: formData.notifySms,
        push: formData.notifyPush,
        callRelay: formData.notifyCallRelay,
        strobeAlert: formData.notifyUrgentSiren
      }
    });

    // Save as primary contact in offline storage
    const updatedContacts = [
      {
        id: `ct-${Date.now()}`,
        name: formData.fullName,
        relation: formData.relationship,
        phone: formData.mobile,
        email: formData.email,
        notifyViaSms: formData.notifySms,
        notifyViaCall: formData.notifyCallRelay,
        isPrimary: true
      },
      ...DEFAULT_CONTACTS.slice(1)
    ];
    saveStoredContacts(updatedContacts);

    setSuccess('Caretaker profile registered! Redirecting to Caretaker Dashboard...');
    setTimeout(() => {
      navigate('/caretaker-dashboard');
    }, 800);
  };

  const handleContinueAsDemoCaretaker = () => {
    loginAsDemoCaretaker();
    setSuccess('Signed in as Demo Caretaker (Sunita Sharma). Directing to Caretaker Dashboard...');
    setTimeout(() => {
      navigate('/caretaker-dashboard');
    }, 500);
  };

  return (
    <div className="max-w-xl mx-auto py-8 px-4 space-y-6">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 rounded-2xl bg-slate-900 text-white mb-1 shadow-sm">
          <Users className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Caretaker & Doctor Registration
        </h1>
        <p className="text-sm font-medium text-slate-600">
          Setup your guardian profile to receive live GPS & ISL emergency alerts
        </p>
      </div>

      <div className="flex justify-center">
        <OfflineBadge showDetails={true} />
      </div>

      {/* Main Form Card */}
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
            Or Complete Caretaker Profile
          </span>
        </div>

        {error && (
          <StatusBanner type="warning" message={error} onClose={() => setError('')} />
        )}

        {success && (
          <StatusBanner type="success" message={success} />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Sunita Sharma / Dr. Rajesh Verma"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
            />
          </div>

          {/* Email & Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="caretaker@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobile"
                required
                value={formData.mobile}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>
          </div>

          {/* Password & Relationship */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Password *
              </label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Relationship to User *
              </label>
              <select
                name="relationship"
                value={formData.relationship}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              >
                <option value="Mother / Primary Guardian">Mother / Primary Guardian</option>
                <option value="Father / Guardian">Father / Guardian</option>
                <option value="Spouse / Partner">Spouse / Partner</option>
                <option value="Sibling / Family Member">Sibling / Family Member</option>
                <option value="Family Physician / Doctor">Family Physician / Doctor</option>
                <option value="Clinical Caregiver / Nurse">Clinical Caregiver / Nurse</option>
              </select>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 pt-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-teal-600" />
              <span>Notification Preferences</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="notifySms"
                  checked={formData.notifySms}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                />
                <span>SMS Alert with GPS</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="notifyPush"
                  checked={formData.notifyPush}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                />
                <span>Push Notifications</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="notifyCallRelay"
                  checked={formData.notifyCallRelay}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                />
                <span>Voice Call Relay</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="notifyUrgentSiren"
                  checked={formData.notifyUrgentSiren}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
                />
                <span>Urgent Audible Siren</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-base shadow-sm transition-colors flex items-center justify-center gap-2 mt-4"
          >
            <span>Register & Open Caretaker Dashboard</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-600 pt-2">
          Already registered as a caretaker?{' '}
          <Link to="/caretaker-login" className="font-bold text-teal-700 hover:underline">
            Sign In Here
          </Link>
        </div>

      </div>

    </div>
  );
}
