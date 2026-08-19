import React, { useState, useEffect, useRef } from 'react';
import { 
  AlertOctagon, 
  PhoneCall, 
  Flame, 
  ShieldAlert, 
  Ambulance, 
  BellRing, 
  CheckCircle2, 
  Volume2, 
  VolumeX, 
  MapPin, 
  Users, 
  RotateCcw, 
  Radio, 
  Clock,
  Heart,
  Send
} from 'lucide-react';
import OfflineBadge from '../components/OfflineBadge';
import StatusBanner from '../components/StatusBanner';
import { 
  getStoredUserProfile, 
  getStoredContacts, 
  addStoredNotification, 
  addEmergencyLog 
} from '../services/offlineStorage';

export default function Emergency() {
  const [userProfile] = useState(getStoredUserProfile());
  const [contacts] = useState(getStoredContacts());
  const [activeEmergency, setActiveEmergency] = useState(null); // 'medical', 'police', 'fire', 'caretaker'
  const [isSirenOn, setIsSirenOn] = useState(false);
  const [isStrobeActive, setIsStrobeActive] = useState(false);
  const [sosStatus, setSosStatus] = useState('idle'); // 'idle', 'dispatching', 'active', 'resolved'
  const [countdown, setCountdown] = useState(5);
  const [dispatchedDetails, setDispatchedDetails] = useState(null);
  
  // Audio oscillator ref for mock siren
  const audioCtxRef = useRef(null);
  const oscillatorRef = useRef(null);

  const startAudioSiren = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(800, audioCtxRef.current.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, audioCtxRef.current.currentTime + 0.4);
      
      gain.gain.setValueAtTime(0.15, audioCtxRef.current.currentTime);
      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      
      osc.start();
      oscillatorRef.current = osc;
      setIsSirenOn(true);
    } catch (err) {
      console.warn('Web Audio Siren simulation error:', err);
      setIsSirenOn(true);
    }
  };

  const stopAudioSiren = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
      } catch (e) {}
      oscillatorRef.current = null;
    }
    setIsSirenOn(false);
  };

  useEffect(() => {
    return () => {
      stopAudioSiren();
    };
  }, []);

  const triggerSOS = (type, title) => {
    setActiveEmergency({ type, title });
    setSosStatus('dispatching');
    setCountdown(5);
    setIsStrobeActive(true);
  };

  useEffect(() => {
    let timer;
    if (sosStatus === 'dispatching' && countdown > 0) {
      timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
    } else if (sosStatus === 'dispatching' && countdown === 0) {
      // SOS Dispatched!
      setSosStatus('active');
      startAudioSiren();

      const log = {
        type: activeEmergency.title,
        severity: 'Critical SOS',
        location: '28.6139° N, 77.2090° E (New Delhi)',
        phrase: `Emergency SOS triggered for ${activeEmergency.title}`,
        status: 'Broadcasted to Caretakers & 112 Relay',
        dispatchedSms: contacts.length
      };

      addEmergencyLog(log);
      addStoredNotification({
        type: 'emergency',
        title: `URGENT SOS DISPATCHED: ${activeEmergency.title}`,
        message: `Alert transmitted with GPS coordinates (28.6139° N, 77.2090° E) to ${contacts[0]?.name || 'Caretakers'}.`
      });

      setDispatchedDetails({
        timestamp: new Date().toLocaleTimeString(),
        gps: '28.6139° N, 77.2090° E',
        recipients: contacts.map(c => `${c.name} (${c.phone})`).join(', ')
      });
    }
    return () => clearTimeout(timer);
  }, [sosStatus, countdown, activeEmergency]);

  const handleCancelSOS = () => {
    stopAudioSiren();
    setIsStrobeActive(false);
    setSosStatus('idle');
    setActiveEmergency(null);
  };

  return (
    <div className={`space-y-8 pb-12 transition-all ${isStrobeActive ? 'ring-8 ring-red-600' : ''}`}>
      
      {/* Emergency Header Banner (Red Alert Theme) */}
      <section className="bg-white border-2 border-red-500 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white flex items-center gap-1.5 animate-pulse">
                <AlertOctagon className="w-4 h-4" />
                <span>ACTIVE EMERGENCY RELAY</span>
              </span>
              <OfflineBadge showDetails={false} />
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Emergency SOS Command Center
            </h1>
            <p className="text-sm font-semibold text-slate-700">
              Immediate 1-Tap alert broadcast to family, caretakers, and emergency services (112 / 108)
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isSirenOn ? (
              <button
                onClick={stopAudioSiren}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold flex items-center gap-2"
              >
                <VolumeX className="w-4 h-4" />
                <span>Mute Siren</span>
              </button>
            ) : (
              <button
                onClick={startAudioSiren}
                className="px-4 py-2.5 rounded-xl bg-red-100 border border-red-300 text-red-800 text-xs font-bold flex items-center gap-2 hover:bg-red-200"
              >
                <Volume2 className="w-4 h-4" />
                <span>Test Audio Siren</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* DISPATCHING COUNTDOWN STATE */}
      {sosStatus === 'dispatching' && (
        <div className="bg-red-50 border-4 border-red-600 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <div className="inline-flex p-4 rounded-full bg-red-600 text-white animate-bounce">
            <AlertOctagon className="w-12 h-12" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-red-950">
              DISPATCHING {activeEmergency?.title.toUpperCase()} IN {countdown} SECONDS
            </h2>
            <p className="text-sm font-bold text-red-800">
              Emergency contacts will be sent your live GPS location & medical profile.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={handleCancelSOS}
              className="px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white font-black text-base shadow-sm"
            >
              CANCEL (FALSE ALARM)
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE SOS BROADCAST STATE */}
      {sosStatus === 'active' && (
        <div className="bg-red-600 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-red-500 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white text-red-600 rounded-xl">
                <Radio className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h2 className="text-2xl font-black">SOS BROADCAST IS ACTIVE & TRANSMITTING</h2>
                <p className="text-xs text-red-100 font-medium">Relay dispatch confirmed on local offline radio queue.</p>
              </div>
            </div>
            <button
              onClick={handleCancelSOS}
              className="px-6 py-3 rounded-xl bg-white text-red-700 hover:bg-red-50 font-black text-sm shadow-sm"
            >
              RESOLVE & RESET ALARM
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
            <div className="p-3.5 bg-red-700 rounded-xl space-y-1">
              <div className="text-red-200">Alert Category</div>
              <div className="text-base font-bold text-white">{activeEmergency?.title}</div>
            </div>
            <div className="p-3.5 bg-red-700 rounded-xl space-y-1">
              <div className="text-red-200">GPS Coordinates</div>
              <div className="text-base font-bold text-white">28.6139° N, 77.2090° E</div>
            </div>
            <div className="p-3.5 bg-red-700 rounded-xl space-y-1">
              <div className="text-red-200">Notified Caretakers</div>
              <div className="text-base font-bold text-white">{contacts.length} Contacts Alerted</div>
            </div>
          </div>
        </div>
      )}

      {/* 4 PRIMARY 1-TAP EMERGENCY SOS BUTTONS (High-Contrast Red / Red-accented) */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-red-600" />
          <span>Select Emergency Category to Trigger Instant SOS</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          {/* Medical / Ambulance 108 */}
          <button
            onClick={() => triggerSOS('medical', 'Medical Emergency / Ambulance (108)')}
            className="p-6 rounded-2xl bg-white border-2 border-red-500 hover:border-red-600 hover:bg-red-50 text-left transition-all group focus:ring-4 focus:ring-red-200 shadow-sm flex items-start justify-between"
          >
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-sm">
                <Ambulance className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-red-700 uppercase tracking-wider">Dial 108 / Doctor</span>
                <h3 className="text-xl font-extrabold text-slate-900">Medical Emergency</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Severe pain, breathing distress, unconsciousness, or trauma accident.
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-red-100 text-red-800 text-xs font-black">
              1-TAP SOS
            </span>
          </button>

          {/* Police / Safety 100 / 112 */}
          <button
            onClick={() => triggerSOS('police', 'Police & Personal Safety (112)')}
            className="p-6 rounded-2xl bg-white border-2 border-red-500 hover:border-red-600 hover:bg-red-50 text-left transition-all group focus:ring-4 focus:ring-red-200 shadow-sm flex items-start justify-between"
          >
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-sm">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-red-700 uppercase tracking-wider">Dial 112 / Police</span>
                <h3 className="text-xl font-extrabold text-slate-900">Police & Physical Threat</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Immediate danger, break-in, physical harassment, or safety threat.
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-red-100 text-red-800 text-xs font-black">
              1-TAP SOS
            </span>
          </button>

          {/* Fire / Hazard 101 */}
          <button
            onClick={() => triggerSOS('fire', 'Fire & Hazard Outbreak (101)')}
            className="p-6 rounded-2xl bg-white border-2 border-red-500 hover:border-red-600 hover:bg-red-50 text-left transition-all group focus:ring-4 focus:ring-red-200 shadow-sm flex items-start justify-between"
          >
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-sm">
                <Flame className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-red-700 uppercase tracking-wider">Dial 101 / Fire</span>
                <h3 className="text-xl font-extrabold text-slate-900">Fire & Hazard Outbreak</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Active fire, heavy smoke, gas leakage, or structural hazard.
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-red-100 text-red-800 text-xs font-black">
              1-TAP SOS
            </span>
          </button>

          {/* Caregiver Distress */}
          <button
            onClick={() => triggerSOS('caretaker', 'Family Caretaker Urgent Ping')}
            className="p-6 rounded-2xl bg-white border-2 border-red-500 hover:border-red-600 hover:bg-red-50 text-left transition-all group focus:ring-4 focus:ring-red-200 shadow-sm flex items-start justify-between"
          >
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-sm">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-red-700 uppercase tracking-wider">Family Distress</span>
                <h3 className="text-xl font-extrabold text-slate-900">Notify Primary Caretaker</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  Urgent help required at home (Sunita Sharma - +91 98765 43210).
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-red-100 text-red-800 text-xs font-black">
              1-TAP SOS
            </span>
          </button>

        </div>
      </section>

      {/* Grid: GPS Location & Medical Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Real-time GPS Telemetry */}
        <div className="card-solid p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
            <MapPin className="w-5 h-5 text-teal-600" />
            <span>Real-time On-Device Location Fix</span>
          </h3>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">GPS Accuracy:</span>
              <span className="font-bold text-emerald-700">± 4 Meters (High Precision)</span>
            </div>
            <div className="text-sm font-bold font-mono text-slate-900">
              Latitude: 28.6139° N | Longitude: 77.2090° E
            </div>
            <div className="text-xs text-slate-600 font-medium">
              Sector 14, New Delhi, 110001, India
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            Coordinates are automatically injected into emergency SMS text messages.
          </p>
        </div>

        {/* User Medical Card */}
        <div className="card-solid p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
            <Heart className="w-5 h-5 text-teal-600" />
            <span>Transmitted Medical Profile</span>
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium">Name:</span>
              <div className="font-bold text-slate-900">{userProfile.fullName}</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium">Blood Group:</span>
              <div className="font-bold text-red-700">{userProfile.bloodGroup}</div>
            </div>
            <div className="col-span-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-medium">Emergency Note:</span>
              <div className="font-semibold text-slate-800 mt-0.5">{userProfile.emergencyNote}</div>
            </div>
          </div>
        </div>

      </div>

      {/* Registered Caretakers List */}
      <div className="card-solid p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
          <Users className="w-5 h-5 text-teal-600" />
          <span>Registered Emergency Contacts to Notify</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {contacts.map(c => (
            <div key={c.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">{c.name}</span>
                {c.isPrimary && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                    Primary
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-600">{c.relation}</div>
              <div className="text-xs font-mono font-bold text-slate-800">{c.phone}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
