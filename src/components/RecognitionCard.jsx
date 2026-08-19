import React from 'react';
import { Sparkles, Plus, CheckCircle2, Activity, AlertOctagon } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import StatusBadge from './StatusBadge';
import { supportedSigns } from '../data/mockData';

export default function RecognitionCard({
  activeSign = supportedSigns[2], // Default DOCTOR
  confidence = 94,
  statusMessage = 'Sign recognised successfully',
  onAddToMessage,
  onSelectSign,
  className = ''
}) {
  const isEmergency = activeSign.isEmergency;

  return (
    <Card
      variant={isEmergency ? 'emergency' : 'teal'}
      padding="p-6"
      className={`space-y-5 flex flex-col justify-between ${className}`}
    >
      
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Detected Sign
        </span>
        <StatusBadge variant="success" dot={true} icon={CheckCircle2}>
          On-Device Model Active
        </StatusBadge>
      </div>

      {/* Main Recognized Sign Display */}
      <div className="space-y-3 text-center py-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Live Gesture Classification:
        </span>

        <div className="space-y-1">
          <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {activeSign.name}
          </div>
          <div className="text-base font-semibold text-teal-800">
            {activeSign.hindi}
          </div>
        </div>

        {/* Confidence Percentage & Responsive Progress Bar */}
        <div className="space-y-1.5 pt-3 max-w-sm mx-auto">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-600">Confidence Score:</span>
            <span className={`font-mono text-sm ${
              confidence >= 80 ? 'text-emerald-700 font-black' : 'text-amber-700'
            }`}>
              {confidence}%
            </span>
          </div>

          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                confidence >= 80 ? 'bg-emerald-600' : 'bg-amber-500'
              }`}
              style={{ width: `${confidence}%` }}
            ></div>
          </div>

          <div className="text-xs font-bold text-slate-700 pt-1 flex items-center justify-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{statusMessage}</span>
          </div>
        </div>
      </div>

      {/* Add to Message Button */}
      <div className="pt-2">
        <Button
          variant="primary"
          size="lg"
          fullWidth={true}
          icon={Plus}
          onClick={() => onAddToMessage && onAddToMessage(activeSign.name)}
        >
          Add to Message
        </Button>
      </div>

      {/* Quick Sign Simulator Presets */}
      <div className="pt-3 border-t border-slate-200 space-y-2">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 text-center">
          Simulate Recognized Sign:
        </span>

        <div className="grid grid-cols-4 gap-1.5">
          {supportedSigns.map((sign) => {
            const isSelected = activeSign.name === sign.name;
            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => onSelectSign && onSelectSign(sign)}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-bold border transition-all text-center truncate ${
                  isSelected
                    ? sign.isEmergency
                      ? 'bg-red-600 text-white border-red-600 shadow-sm'
                      : 'bg-teal-600 text-white border-teal-600 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
                title={`Select ${sign.name}`}
              >
                {sign.name}
              </button>
            );
          })}
        </div>
      </div>

    </Card>
  );
}
