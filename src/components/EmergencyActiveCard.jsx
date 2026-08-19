import React, { useState } from 'react';
import { 
  AlertOctagon, 
  MapPin, 
  ExternalLink, 
  ShieldCheck, 
  Wifi, 
  WifiOff, 
  CheckCircle2, 
  Clock, 
  Crosshair, 
  StopCircle,
  Users
} from 'lucide-react';

export default function EmergencyActiveCard({
  emergencyType = 'HELP',
  caretakerName = 'Sunita Sharma',
  locationData = {
    latitude: 28.6139,
    longitude: 77.2090,
    accuracy: 4.5,
    timestamp: new Date().toLocaleTimeString(),
    address: 'Sector 14, New Delhi'
  },
  isOnline = true,
  isSharing = true,
  onStopSharing,
  onResumeSharing,
  onMarkSafe
}) {
  const [copiedLink, setCopiedLink] = useState(false);

  const mapsUrl = `https://www.google.com/maps?q=${locationData.latitude},${locationData.longitude}`;

  const handleOpenMap = () => {
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white border-2 border-red-500 rounded-2xl p-6 sm:p-8 shadow-lg space-y-6 animate-in fade-in slide-in-from-top-3 duration-300">
      
      {/* Top Banner Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-red-200 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <AlertOctagon className="w-7 h-7 fill-current animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-red-700 bg-red-100 px-2.5 py-0.5 rounded-full">
                Active SOS Alert
              </span>
              <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                isSharing ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                <span className={`h-2 w-2 rounded-full ${isSharing ? 'bg-emerald-600 animate-ping' : 'bg-amber-600'}`}></span>
                {isSharing ? 'Live Location Transmitting' : 'Location Updates Paused'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Emergency alert sent
            </h2>
          </div>
        </div>

        {/* Action Buttons: Stop Sharing / Resume & Mark Safe */}
        <div className="flex flex-wrap items-center gap-2.5">
          {isSharing ? (
            <button
              type="button"
              onClick={onStopSharing}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm border border-slate-300 flex items-center gap-2 transition-colors"
            >
              <StopCircle className="w-4 h-4 text-slate-600" />
              <span>Stop Sharing</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onResumeSharing}
              className="px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs sm:text-sm border border-teal-300 flex items-center gap-2 transition-colors"
            >
              <MapPin className="w-4 h-4 text-teal-600" />
              <span>Resume Sharing</span>
            </button>
          )}

          <button
            type="button"
            onClick={onMarkSafe}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-colors focus:ring-4 focus:ring-emerald-200"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Mark Safe</span>
          </button>
        </div>
      </div>

      {/* Telemetry Information Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-semibold">
        
        {/* Emergency Type */}
        <div className="p-4 bg-red-50 rounded-xl border border-red-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-red-700">Emergency Type</span>
          <div className="text-lg font-black text-red-950 font-mono">
            {emergencyType}
          </div>
          <p className="text-[11px] text-red-800 font-medium">Direct notification dispatched</p>
        </div>

        {/* Caretaker Name */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
            <Users className="w-3.5 h-3.5 text-teal-600" />
            <span>Caretaker Notified</span>
          </div>
          <div className="text-base font-extrabold text-slate-900">
            {caretakerName}
          </div>
          <p className="text-[11px] text-slate-500 font-medium">Receiving live coordinates & SMS</p>
        </div>

        {/* Internet Status */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
            {isOnline ? <Wifi className="w-3.5 h-3.5 text-emerald-600" /> : <WifiOff className="w-3.5 h-3.5 text-amber-600" />}
            <span>Internet Status</span>
          </div>
          <div className={`text-base font-extrabold ${isOnline ? 'text-emerald-700' : 'text-amber-700'}`}>
            {isOnline ? 'Online (Alert Synced)' : 'Offline (Local Relay Active)'}
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            {isOnline ? 'Cloud sync operational' : 'Saved to on-device queue'}
          </p>
        </div>

        {/* Location Accuracy */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
            <Crosshair className="w-3.5 h-3.5 text-teal-600" />
            <span>Location Accuracy</span>
          </div>
          <div className="text-base font-mono font-extrabold text-slate-900">
            ± {locationData.accuracy ? Math.round(locationData.accuracy * 10) / 10 : 4.5} meters
          </div>
          <p className="text-[11px] text-slate-500 font-medium">High Precision Geolocation API</p>
        </div>

        {/* Latest Location Update */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1 sm:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
              <Clock className="w-3.5 h-3.5 text-teal-600" />
              <span>Latest Location Update</span>
            </div>
            <span className="text-[11px] text-slate-500 font-medium">{locationData.timestamp || 'Just now'}</span>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
            <div className="font-mono text-xs sm:text-sm font-bold text-slate-900">
              {locationData.latitude.toFixed(4)}° N, {locationData.longitude.toFixed(4)}° E
              {locationData.address && <span className="text-slate-600 font-sans font-medium text-xs ml-2">({locationData.address})</span>}
            </div>

            {/* Open My Location Button */}
            <button
              type="button"
              onClick={handleOpenMap}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors shadow-sm self-start sm:self-auto"
              title="View on Google Maps"
            >
              <span>Open My Location</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Safety Notice */}
      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
        <span className="font-medium">
          🔒 Private On-Device Alert: No automatic contact made to police, hospitals, or emergency services.
        </span>
        <button
          onClick={onMarkSafe}
          className="text-emerald-700 hover:underline font-bold whitespace-nowrap ml-2"
        >
          I Am Safe Now →
        </button>
      </div>

    </div>
  );
}
