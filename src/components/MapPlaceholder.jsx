import React, { useState, useEffect } from 'react';
import { MapPin, ExternalLink, Crosshair } from 'lucide-react';
import Button from './Button';

export default function MapPlaceholder({
  latitude = 28.6139,
  longitude = 77.2090,
  accuracy = '12 meters',
  userName = 'Demo User',
  address = 'Sector 14, Connaught Ring Road, New Delhi, 110001',
  className = ''
}) {
  const [secondsAgo, setSecondsAgo] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsAgo(prev => (prev >= 12 ? 2 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

  return (
    <div className={`space-y-4 ${className}`}>
      
      {/* Top Map Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-700">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900">
              Live Location
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              Updated {secondsAgo} seconds ago • Accuracy: {accuracy}
            </div>
          </div>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors shadow-sm self-start sm:self-auto"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Large Tactical Map Canvas */}
      <div className="relative rounded-2xl bg-slate-900 border-2 border-slate-700 overflow-hidden aspect-video sm:aspect-[16/9] flex flex-col justify-between p-4 shadow-sm select-none">
        
        {/* Vector SVG Tactical Road Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="road-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#64748b" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="#0f172a" />
          <rect width="100%" height="100%" fill="url(#road-grid)" />
          {/* Highways */}
          <line x1="0" y1="130" x2="600" y2="130" stroke="#38bdf8" strokeWidth="3.5" opacity="0.7" />
          <line x1="260" y1="0" x2="260" y2="400" stroke="#38bdf8" strokeWidth="3.5" opacity="0.7" />
          <line x1="90" y1="0" x2="490" y2="400" stroke="#94a3b8" strokeWidth="2" opacity="0.4" />
          <circle cx="260" cy="130" r="75" fill="none" stroke="#2dd4bf" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.6" />
        </svg>

        {/* Top HUD */}
        <div className="flex items-center justify-between text-white text-xs z-10">
          <div className="bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-mono font-bold">Accuracy: {accuracy}</span>
          </div>
          <div className="bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-700 text-teal-300 font-mono text-[11px]">
            GPS Fix: High Precision
          </div>
        </div>

        {/* Center Location Pin with Radar Ping */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative flex items-center justify-center">
            
            {/* Radar Wave Ping */}
            <div className="absolute w-32 h-32 rounded-full bg-red-500/20 animate-ping"></div>
            <div className="absolute w-20 h-20 rounded-full border border-red-400/60 bg-red-500/10"></div>
            
            {/* Location Pin Badge */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="p-2.5 rounded-full bg-red-600 text-white shadow-xl ring-4 ring-white/80">
                <MapPin className="w-6 h-6 fill-current text-white" />
              </div>
              <div className="mt-1 px-2.5 py-0.5 rounded-md bg-slate-900/90 border border-slate-700 text-white text-[11px] font-bold font-mono whitespace-nowrap shadow">
                📍 {userName} Location
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Telemetry HUD */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-white text-xs z-10 bg-slate-900/90 px-3.5 py-2 rounded-xl border border-slate-800">
          <div className="font-mono font-bold text-slate-200">
            {latitude}° N, {longitude}° E
          </div>
          <div className="text-slate-400 text-[11px] truncate">
            {address}
          </div>
        </div>

      </div>

    </div>
  );
}
