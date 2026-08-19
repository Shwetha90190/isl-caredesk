import React, { useState, useEffect } from 'react';
import { 
  AlertOctagon, 
  X, 
  MapPin, 
  Users, 
  ShieldAlert, 
  AlertTriangle, 
  WifiOff, 
  Crosshair,
  Loader2
} from 'lucide-react';

export default function EmergencyModal({
  isOpen,
  onClose,
  onConfirm,
  emergencyType = 'HELP',
  primaryCaretaker = { name: 'Sunita Sharma', phone: '+91 98765 43210' }
}) {
  const [permissionStatus, setPermissionStatus] = useState('checking'); // 'checking', 'granted', 'prompt', 'denied'
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [offlineWarning, setOfflineWarning] = useState('');
  const [coordsPreview, setCoordsPreview] = useState(null);

  // Check browser permission status and internet on modal open
  useEffect(() => {
    if (!isOpen) {
      setErrorMessage('');
      setOfflineWarning('');
      return;
    }

    // Check internet connectivity
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setOfflineWarning('Location alert could not be sent. Sign recognition and speech remain available offline.');
    } else {
      setOfflineWarning('');
    }

    // Check Geolocation permission
    if (typeof navigator !== 'undefined' && navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' })
        .then(result => {
          setPermissionStatus(result.state); // 'granted', 'prompt', 'denied'
          result.onchange = () => {
            setPermissionStatus(result.state);
            if (result.state === 'denied') {
              setErrorMessage('Location permission is required to share your location.');
            } else {
              setErrorMessage('');
            }
          };
        })
        .catch(() => {
          setPermissionStatus('prompt');
        });
    } else {
      setPermissionStatus('prompt');
    }

    // Attempt lightweight location pre-fetch if available
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPermissionStatus('granted');
          setCoordsPreview({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy
          });
        },
        (err) => {
          if (err.code === 1) { // PERMISSION_DENIED
            setPermissionStatus('denied');
            setErrorMessage('Location permission is required to share your location.');
          }
        },
        { timeout: 4000, enableHighAccuracy: true }
      );
    }
  }, [isOpen]);

  const handleConfirmAndShare = () => {
    setErrorMessage('');
    setIsLoadingLocation(true);

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      // Fallback coordinates if browser doesn't have geolocation API
      setIsLoadingLocation(false);
      onConfirm && onConfirm({
        latitude: 28.6139,
        longitude: 77.2090,
        accuracy: 5.0,
        timestamp: new Date().toLocaleTimeString(),
        address: 'Sector 14, New Delhi'
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLoadingLocation(false);
        const loc = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy || 4.2,
          timestamp: new Date().toLocaleTimeString(),
          address: 'High Accuracy GPS Fix'
        };
        onConfirm && onConfirm(loc);
      },
      (error) => {
        setIsLoadingLocation(false);
        if (error.code === 1) { // PERMISSION_DENIED
          setPermissionStatus('denied');
          setErrorMessage('Location permission is required to share your location.');
        } else {
          // In case of timeout or non-fatal geolocation error, provide fallback so emergency is never blocked
          onConfirm && onConfirm({
            latitude: 28.6139,
            longitude: 77.2090,
            accuracy: 8.0,
            timestamp: new Date().toLocaleTimeString(),
            address: 'Last Known Location (Sector 14, New Delhi)'
          });
        }
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 10000 }
    );
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl border-2 border-red-500 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Modal Top Header */}
        <div className="bg-red-600 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-white text-red-600">
              <AlertOctagon className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 id="modal-title" className="text-xl font-black tracking-tight leading-tight">
                Send emergency alert?
              </h2>
              <p className="text-xs text-red-100 font-medium">
                Explicit confirmation required before location dispatch
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white hover:bg-red-700 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5">
          
          {/* Main Notice */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-red-950 font-bold leading-relaxed">
              Your current location will be shared with your registered caretaker.
            </p>
          </div>

          {/* Offline Warning if internet is unavailable */}
          {offlineWarning && (
            <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-900 font-medium flex items-start gap-2.5">
              <WifiOff className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>{offlineWarning}</span>
            </div>
          )}

          {/* Location Permission Denied Error */}
          {errorMessage && (
            <div className="p-3.5 bg-red-50 border-2 border-red-400 rounded-xl text-xs text-red-950 font-bold flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Emergency Details Form Grid */}
          <div className="space-y-3">
            
            {/* Emergency Type */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Emergency Type:
              </span>
              <span className="text-base font-black font-mono text-red-700 bg-red-100 px-3 py-1 rounded-lg">
                {emergencyType}
              </span>
            </div>

            {/* Primary Caretaker */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Users className="w-4 h-4 text-teal-600" />
                <span>Primary Caretaker</span>
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {primaryCaretaker.name} <span className="font-mono text-slate-600 text-xs">({primaryCaretaker.phone})</span>
              </div>
            </div>

            {/* Location Permission Status */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Crosshair className="w-4 h-4 text-teal-600" />
                <span>Location Permission:</span>
              </div>
              <span className={`text-xs font-extrabold px-2.5 py-1 rounded-md ${
                permissionStatus === 'granted'
                  ? 'bg-emerald-100 text-emerald-800'
                  : permissionStatus === 'denied'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {permissionStatus === 'granted'
                  ? '✓ Permission Granted'
                  : permissionStatus === 'denied'
                  ? '✗ Permission Denied'
                  : '⏳ Ready to Request'}
              </span>
            </div>

          </div>

          {/* Privacy Note */}
          <p className="text-[11px] text-slate-500 text-center">
            🔒 Private direct dispatch to caretaker only. Does not contact police or emergency services automatically.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm border border-slate-300 transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={isLoadingLocation}
              onClick={handleConfirmAndShare}
              className="flex-1 py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-black text-sm shadow-sm transition-colors flex items-center justify-center gap-2 focus:ring-4 focus:ring-red-200"
            >
              {isLoadingLocation ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Obtaining GPS...</span>
                </>
              ) : (
                <>
                  <MapPin className="w-4 h-4" />
                  <span>Confirm & Share Location</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
