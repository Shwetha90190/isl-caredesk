import React from 'react';
import { Check, Clock } from 'lucide-react';
import Card from './Card';
import StatusBadge from './StatusBadge';

export default function AlertTimeline({
  isResolved = false,
  signName = 'HELP',
  className = ''
}) {
  const steps = [
    {
      title: `✓ ${signName} detected`,
      desc: 'On-device keypoint model classified gesture with 98% confidence'
    },
    {
      title: '✓ User confirmed emergency',
      desc: 'Explicit confirmation tapped in emergency confirmation modal'
    },
    {
      title: '✓ Alert sent',
      desc: 'High-precision location telemetry compiled and dispatched'
    },
    {
      title: '✓ Caretaker notified',
      desc: 'Push notification & SMS relay transmitted to primary caretaker'
    },
    {
      title: isResolved ? '✓ Emergency resolved' : '○ Emergency resolved',
      desc: isResolved ? 'Incident marked safe & archived' : 'Pending resolution confirmation',
      resolved: isResolved
    }
  ];

  return (
    <Card className={`space-y-4 ${className}`} padding="p-6">
      
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-teal-600" />
          <span>Alert Timeline</span>
        </h3>
        <StatusBadge variant={isResolved ? 'success' : 'emergency'} dot={true}>
          {isResolved ? 'Resolved' : 'In Progress'}
        </StatusBadge>
      </div>

      <div className="space-y-3.5 py-1">
        {steps.map((step, idx) => {
          const isDone = idx < 4 || isResolved;
          return (
            <div key={idx} className="flex items-start gap-3 text-xs">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 border ${
                isDone
                  ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                  : 'bg-slate-100 text-slate-400 border-slate-300'
              }`}>
                {isDone ? (
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                )}
              </div>
              <div className="space-y-0.5">
                <div className={`font-bold ${isDone ? 'text-slate-900' : 'text-slate-500'}`}>
                  {step.title}
                </div>
                <div className="text-[11px] text-slate-500 font-medium leading-tight">
                  {step.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </Card>
  );
}
