import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  UserPlus, 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  UserCheck 
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import OfflineBadge from '../components/OfflineBadge';
import StatusBanner from '../components/StatusBanner';
import { registerUser, loginAsDemoUser } from '../services/auth';
import { saveUserProfile } from '../services/offlineStorage';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    preferredLanguage: 'Indian Sign Language (ISL) Standard',
    locationConsent: false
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
      setError('Please provide your Full Name.');
      return;
    }
    if (!formData.email.trim() || !formData.mobile.trim()) {
      setError('Please enter your email and mobile number.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!formData.locationConsent) {
      setError('You must accept the emergency location sharing consent to register.');
      return;
    }

    // Save demo user in localStorage
    registerUser({
      fullName: formData.fullName,
      email: formData.email,
      mobile: formData.mobile,
      preferredLanguage: formData.preferredLanguage,
      locationConsent: formData.locationConsent,
      bloodGroup: 'O+',
      emergencyNote: 'Deaf / ISL Signer.'
    });

    saveUserProfile({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.mobile,
      primaryLanguage: formData.preferredLanguage,
      emergencyNote: 'Deaf / ISL Signer.',
      bloodGroup: 'O+'
    });

    setSuccess('Account created successfully! Directing to User Setup...');
    setTimeout(() => {
      navigate('/setup');
    }, 700);
  };

  const handleContinueAsDemoUser = () => {
    loginAsDemoUser();
    setSuccess('Signed in as Demo User. Directing to User Setup...');
    setTimeout(() => {
      navigate('/setup');
    }, 500);
  };

  return (
    <div className="max-w-xl mx-auto py-8 px-4 space-y-6">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 mb-1">
          <UserPlus className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Create Signer Account
        </h1>
        <p className="text-sm font-medium text-slate-600">
          Setup your on-device profile for offline Indian Sign Language assistance
        </p>
      </div>

      <div className="flex justify-center">
        <OfflineBadge showDetails={true} />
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
          Continue as Demo User (Aarav Sharma)
        </Button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full"></div>
          <span className="bg-white px-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
            Or Register New Account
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
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Aarav Sharma"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              />
            </div>
          </div>

          {/* Email & Mobile Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Email *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="user@example.com"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Mobile Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  name="mobile"
                  required
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="+91 98765 11223"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Password & Confirm Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Confirm Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Preferred Language */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Preferred Language *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Globe className="w-4 h-4" />
              </div>
              <select
                name="preferredLanguage"
                value={formData.preferredLanguage}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-600 text-sm font-medium bg-white text-slate-900"
              >
                <option value="Indian Sign Language (ISL) Standard">Indian Sign Language (ISL) Standard</option>
                <option value="ISL + Spoken Hindi Relay (हिन्दी)">ISL + Spoken Hindi Relay (हिन्दी)</option>
                <option value="ISL + Spoken English Relay">ISL + Spoken English Relay</option>
              </select>
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="pt-2 border-t border-slate-200">
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700 select-none">
              <input
                type="checkbox"
                name="locationConsent"
                checked={formData.locationConsent}
                onChange={handleChange}
                className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300 mt-0.5"
              />
              <span className="font-semibold leading-relaxed">
                I understand and consent to emergency location sharing after confirmation.
              </span>
            </label>
          </div>

          {/* Create Account Button */}
          <Button
            type="submit"
            variant="secondary"
            size="lg"
            fullWidth={true}
            icon={ArrowRight}
            className="bg-slate-900 hover:bg-black text-white border-none mt-4"
          >
            Create Account
          </Button>

        </form>

        <div className="text-center text-xs text-slate-600 pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-teal-700 hover:underline">
            Sign In
          </Link>
        </div>

      </Card>

    </div>
  );
}
