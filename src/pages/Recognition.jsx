import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartPulse, 
  WifiOff, 
  CheckCircle2, 
  Bell, 
  Settings as SettingsIcon, 
  UserCircle, 
  AlertOctagon, 
  MapPin, 
  StopCircle, 
  ShieldCheck, 
  ExternalLink,
  Users
} from 'lucide-react';
import CameraCard from '../components/CameraCard';
import RecognitionCard from '../components/RecognitionCard';
import MessageComposer from '../components/MessageComposer';
import SignCard from '../components/SignCard';
import EmergencyCard from '../components/EmergencyCard';
import EmergencyModal from '../components/EmergencyModal';
import MapPlaceholder from '../components/MapPlaceholder';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import StatusBanner from '../components/StatusBanner';
import { supportedSigns, demoCaretaker, demoUser } from '../data/mockData';
import { getSession } from '../services/auth';
import { addStoredNotification, addEmergencyLog } from '../services/offlineStorage';

export default function Recognition() {
  const session = getSession();
  const userName = session?.user?.fullName || demoUser.fullName;

  // Active Recognized Sign State (Default DOCTOR)
  const [activeSign, setActiveSign] = useState(supportedSigns[2]); // DOCTOR
  const [confidence, setConfidence] = useState(94);
  const [statusMessage, setStatusMessage] = useState('Sign recognised successfully');

  // Message Composer Chips (Default: "I NEED A DOCTOR")
  const [messageChips, setMessageChips] = useState(['I', 'NEED', 'A', 'DOCTOR']);
  const [actionNotice, setActionNotice] = useState('');

  // Emergency Flow States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [isLocationSharing, setIsLocationSharing] = useState(true);
  const [isStopConfirmOpen, setIsStopConfirmOpen] = useState(false);
  const [emergencyResolved, setEmergencyResolved] = useState(false);

  // Simulation of sign selection (Clicking HELP, DOCTOR, etc.)
  const handleSelectSign = (sign) => {
    setActiveSign(sign);
    setConfidence(sign.defaultConfidence || 94);
    setStatusMessage(`"${sign.name}" recognised successfully`);
  };

  // Add recognized sign to message chips
  const handleAddToMessage = (word) => {
    setMessageChips(prev => [...prev, word]);
    setActionNotice(`Added "${word}" to message.`);
    setTimeout(() => setActionNotice(''), 2500);
  };

  const handleRemoveChip = (indexToRemove) => {
    setMessageChips(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleUndo = () => {
    if (messageChips.length > 0) {
      setMessageChips(prev => prev.slice(0, -1));
    }
  };

  const handleClear = () => {
    setMessageChips([]);
    setActionNotice('Message cleared.');
    setTimeout(() => setActionNotice(''), 2000);
  };

  // Emergency Handlers
  const handleOpenEmergencyModal = () => {
    setIsModalOpen(true);
  };

  const handleConfirmEmergency = (location) => {
    setIsModalOpen(false);
    setIsEmergencyActive(true);
    setIsLocationSharing(true);
    setEmergencyResolved(false);

    // Save mock emergency log
    addEmergencyLog({
      type: 'HELP',
      severity: 'Emergency SOS',
      location: '28.6139° N, 77.2090° E (Connaught Ring Road, New Delhi)',
      phrase: `Message: ${messageChips.join(' ') || 'HELP'}`,
      status: 'Shared with Demo Caretaker'
    });

    addStoredNotification({
      type: 'emergency',
      recipientRole: 'caretaker',
      title: 'New emergency alert',
      message: `${userName} confirmed HELP emergency with live location fix.`
    });

    setActionNotice('Emergency alert dispatched to Demo Caretaker.');
  };

  const handleStopSharing = () => {
    setIsStopConfirmOpen(true);
  };

  const handleConfirmStopSharing = () => {
    setIsLocationSharing(false);
    setIsStopConfirmOpen(false);
    setActionNotice('Location updates paused.');
    setTimeout(() => setActionNotice(''), 3000);
  };

  const handleMarkSafe = () => {
    setIsEmergencyActive(false);
    setEmergencyResolved(true);

    addStoredNotification({
      type: 'system',
      recipientRole: 'caretaker',
      title: 'Emergency marked safe',
      message: `${userName} marked emergency as resolved.`
    });

    setActionNotice('Emergency Resolved ✓');
    setTimeout(() => setActionNotice(''), 4500);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* 1. RECOGNITION HEADER */}
      <header className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Title & Statuses */}
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
                <HeartPulse className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="font-black text-xl text-slate-900 tracking-tight">
                ISL <span className="text-teal-700">CareDesk</span>
              </span>
            </Link>

            <StatusBadge variant="success" dot={true} icon={WifiOff}>
              Recognition Offline ✓
            </StatusBadge>

            <StatusBadge variant="teal" dot={true} icon={CheckCircle2}>
              Caretaker Connected ✓
            </StatusBadge>
          </div>

          {/* Navigation Links (Notifications, Settings, Profile) */}
          <div className="flex items-center gap-3 text-xs">
            <Link
              to="/notifications"
              className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors shadow-sm flex items-center gap-1.5 font-bold"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-teal-700" />
              <span>Notifications</span>
            </Link>

            <Link
              to="/settings"
              className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors shadow-sm flex items-center gap-1.5 font-bold"
              title="Settings"
            >
              <SettingsIcon className="w-4 h-4 text-teal-700" />
              <span>Settings</span>
            </Link>

            <Link
              to="/setup"
              className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-extrabold border border-slate-300 transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center text-xs font-black">
                AS
              </div>
              <span className="hidden sm:inline text-xs">{userName}</span>
            </Link>
          </div>

        </div>
      </header>

      {/* Action Banners */}
      {emergencyResolved && (
        <StatusBanner
          type="success"
          title="Emergency Resolved ✓"
          message="Your safety check-in has been confirmed. Location sharing concluded."
          onClose={() => setEmergencyResolved(false)}
        />
      )}

      {actionNotice && (
        <StatusBanner
          type="info"
          message={actionNotice}
          onClose={() => setActionNotice('')}
        />
      )}

      {/* 2. ACTIVE EMERGENCY CARD (Displayed upon confirmation) */}
      {isEmergencyActive && (
        <Card variant="emergency" padding="p-6 sm:p-8" className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-200">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-red-200 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <AlertOctagon className="w-7 h-7 fill-current animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-red-700 bg-red-100 px-2.5 py-0.5 rounded-full">
                    ACTIVE EMERGENCY
                  </span>
                  <StatusBadge variant="emergency" dot={true}>
                    HELP
                  </StatusBadge>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  Alert sent successfully.
                </h2>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="md"
                icon={StopCircle}
                onClick={handleStopSharing}
              >
                Stop Sharing
              </Button>

              <Button
                variant="success"
                size="md"
                icon={ShieldCheck}
                onClick={handleMarkSafe}
              >
                Mark Safe
              </Button>
            </div>
          </div>

          {/* Telemetry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-semibold">
            
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Caretaker</span>
              <div className="text-sm font-extrabold text-slate-900">{demoCaretaker.name}</div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Location Sharing</span>
              <div className="text-sm font-extrabold text-emerald-700">
                {isLocationSharing ? 'ACTIVE (Live)' : 'PAUSED'}
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Location Accuracy</span>
              <div className="text-sm font-mono font-extrabold text-slate-900">12 meters</div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Last Updated</span>
              <div className="text-sm font-extrabold text-slate-900">5 seconds ago</div>
            </div>

          </div>

          {/* Map Placeholder */}
          <MapPlaceholder
            userName={userName}
            accuracy="12 meters"
            latitude={28.6139}
            longitude={77.2090}
          />

        </Card>
      )}

      {/* 3. MAIN AREA: CAMERA (Left) + DETECTED SIGN (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Large 16:9 Camera UI */}
        <div className="lg:col-span-7">
          <CameraCard onStatusChange={(msg) => setActionNotice(msg)} />
        </div>

        {/* Right Side: Detected Sign Card */}
        <div className="lg:col-span-5">
          <RecognitionCard
            activeSign={activeSign}
            confidence={confidence}
            statusMessage={statusMessage}
            onAddToMessage={handleAddToMessage}
            onSelectSign={handleSelectSign}
          />
        </div>

      </div>

      {/* 4. MESSAGE COMPOSER SECTION */}
      <MessageComposer
        chips={messageChips}
        onRemoveChip={handleRemoveChip}
        onUndo={handleUndo}
        onClear={handleClear}
      />

      {/* 5. SUPPORTED SIGNS SECTION (Exactly the 8 Signs) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
              Supported Signs (8 Standard ISL Codes)
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              Click any sign card to simulate real-time recognition.
            </p>
          </div>
          <StatusBadge variant="teal">8 Gestures Calibrated</StatusBadge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {supportedSigns.map(sign => (
            <SignCard
              key={sign.id}
              sign={sign}
              isSelected={activeSign.id === sign.id}
              onSelect={handleSelectSign}
              onAddToMessage={handleAddToMessage}
            />
          ))}
        </div>
      </section>

      {/* 6. EMERGENCY SECTION */}
      {!isEmergencyActive && (
        <EmergencyCard
          caretakerName={demoCaretaker.name}
          onTriggerSOS={handleOpenEmergencyModal}
        />
      )}

      {/* Emergency Confirmation Modal */}
      <EmergencyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmEmergency}
        emergencyType="HELP"
        primaryCaretaker={{ name: demoCaretaker.name, phone: demoCaretaker.mobile }}
      />

      {/* Stop Sharing Confirmation Dialog */}
      {isStopConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <Card padding="p-6" className="max-w-md w-full space-y-4 border-2 border-slate-400">
            <h3 className="text-lg font-extrabold text-slate-900">Stop Location Sharing?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your caretaker will no longer receive live GPS coordinates. You can resume sharing at any time.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <Button variant="secondary" size="md" onClick={() => setIsStopConfirmOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleConfirmStopSharing}>
                Confirm Stop Sharing
              </Button>
            </div>
          </Card>
        </div>
      )}

    </div>
  );
}
