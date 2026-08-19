import React from 'react';

export default function StatusBadge({
  children,
  variant = 'default', // 'success', 'warning', 'emergency', 'teal', 'neutral'
  dot = false,
  icon: Icon,
  className = ''
}) {
  const variantStyles = {
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    emergency: 'bg-red-50 text-red-800 border-red-200',
    teal: 'bg-teal-50 text-teal-800 border-teal-200',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200'
  }[variant];

  const dotColor = {
    success: 'bg-emerald-600',
    warning: 'bg-amber-600',
    emergency: 'bg-red-600 animate-pulse',
    teal: 'bg-teal-600',
    neutral: 'bg-slate-500'
  }[variant];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${variantStyles} ${className}`}>
      {dot && <span className={`h-2 w-2 rounded-full ${dotColor}`}></span>}
      {Icon && <Icon className="w-3.5 h-3.5" />}
      <span>{children}</span>
    </span>
  );
}
