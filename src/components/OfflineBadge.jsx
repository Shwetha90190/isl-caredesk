import React from 'react';
import { ShieldCheck, WifiOff } from 'lucide-react';

export default function OfflineBadge({ showDetails = true, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold ${className}`} role="status" aria-label="Offline Mode Active">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
      </span>
      <div className="flex items-center gap-1.5">
        <WifiOff className="w-3.5 h-3.5 text-emerald-700" />
        <span>Offline-Ready (On-Device AI)</span>
      </div>
      {showDetails && (
        <span className="hidden sm:inline text-emerald-600 font-normal border-l border-emerald-200 pl-2">
          0ms Cloud Latency
        </span>
      )}
    </div>
  );
}
