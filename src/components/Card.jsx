import React from 'react';

export default function Card({
  children,
  className = '',
  variant = 'default', // 'default', 'emergency', 'teal', 'muted'
  padding = 'p-6',
  ...props
}) {
  const variantStyles = {
    default: 'bg-white border border-slate-200 shadow-sm',
    emergency: 'bg-white border-2 border-red-500 shadow-md',
    teal: 'bg-white border-2 border-teal-500 shadow-sm',
    muted: 'bg-slate-50 border border-slate-200 shadow-none'
  }[variant];

  return (
    <div className={`rounded-2xl ${padding} ${variantStyles} ${className}`} {...props}>
      {children}
    </div>
  );
}
