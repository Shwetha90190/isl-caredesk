import React from 'react';
import { Sparkles, Plus, AlertCircle } from 'lucide-react';

export default function SignCard({
  sign,
  isSelected = false,
  onSelect,
  onAddToMessage,
  className = ''
}) {
  const isEmergency = sign.isEmergency;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect && onSelect(sign)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect && onSelect(sign);
        }
      }}
      className={`relative p-4 rounded-2xl border text-left transition-all cursor-pointer select-none flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-teal-600 ${
        isSelected
          ? isEmergency
            ? 'bg-red-50 border-red-500 ring-2 ring-red-400'
            : 'bg-teal-50 border-teal-600 ring-2 ring-teal-600'
          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
      } ${className}`}
      aria-label={`Sign ${sign.name}`}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-base font-extrabold tracking-tight ${
            isSelected
              ? isEmergency ? 'text-red-950' : 'text-teal-950'
              : 'text-slate-900'
          }`}>
            {sign.name}
          </span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
            isEmergency
              ? 'bg-red-100 text-red-800'
              : 'bg-teal-100 text-teal-800'
          }`}>
            {isEmergency ? 'Urgent' : 'General'}
          </span>
        </div>

        <div className="text-xs font-semibold text-slate-500">
          {sign.hindi}
        </div>

        <p className="text-[11px] text-slate-600 font-medium leading-relaxed pt-1 line-clamp-2">
          {sign.description}
        </p>
      </div>

      <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-[11px] font-mono font-medium text-slate-500">
          Code: {sign.code}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onAddToMessage) onAddToMessage(sign.name);
          }}
          className="p-1.5 rounded-lg bg-slate-100 hover:bg-teal-600 hover:text-white text-slate-700 font-bold flex items-center gap-1 transition-colors"
          title={`Add "${sign.name}" to message`}
          aria-label={`Add "${sign.name}" to message`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="text-[10px] font-bold">Add</span>
        </button>
      </div>
    </div>
  );
}
