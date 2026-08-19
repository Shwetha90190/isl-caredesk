import React from 'react';
import { AlertOctagon, Users, MapPin, Wifi, Lock } from 'lucide-react';
import Card from './Card';
import Button from './Button';

export default function EmergencyCard({
  caretakerName = 'Demo Caretaker',
  onTriggerSOS,
  className = ''
}) {
  return (
    <Card
      variant="emergency"
      padding="p-6 sm:p-8"
      className={`space-y-6 ${className}`}
    >
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-red-200 pb-6">
        
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-black">
            <AlertOctagon className="w-4 h-4 fill-current text-red-600" />
            <span>EMERGENCY ASSISTANCE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Emergency SOS
          </h2>
          <p className="text-sm font-semibold text-slate-700">
            Share your location with your registered caretaker.
          </p>
        </div>

        {/* Big SOS Button */}
        <div>
          <Button
            variant="emergency"
            size="lg"
            icon={AlertOctagon}
            onClick={onTriggerSOS}
            className="w-full md:w-auto text-base sm:text-lg px-8 py-4 shadow-lg hover:shadow-xl font-black"
          >
            EMERGENCY SOS
          </Button>
          <p className="text-[11px] text-center text-slate-500 font-semibold mt-1.5">
            Opens confirmation modal (No accidental send)
          </p>
        </div>

      </div>

      {/* Telemetry & Privacy Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-semibold">
        
        {/* Primary Caretaker */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
            <Users className="w-3.5 h-3.5 text-teal-600" />
            <span>Primary Caretaker</span>
          </div>
          <div className="text-sm font-extrabold text-slate-900">{caretakerName}</div>
        </div>

        {/* Location Status */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span>Location</span>
          </div>
          <div className="text-sm font-extrabold text-emerald-700">Ready ✓</div>
        </div>

        {/* Internet Status */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
            <Wifi className="w-3.5 h-3.5 text-teal-600" />
            <span>Internet</span>
          </div>
          <div className="text-sm font-extrabold text-slate-900">Connected ✓</div>
        </div>

        {/* Privacy Note */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider text-[10px] font-bold">
            <Lock className="w-3.5 h-3.5 text-teal-600" />
            <span>Privacy</span>
          </div>
          <div className="text-[11px] text-slate-700 font-medium leading-snug">
            Your location is shared only after confirmation.
          </div>
        </div>

      </div>

    </Card>
  );
}
