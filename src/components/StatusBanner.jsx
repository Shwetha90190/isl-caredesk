import React from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle, X } from 'lucide-react';

export default function StatusBanner({
  type = 'info', // 'info', 'success', 'warning', 'emergency'
  title,
  message,
  onClose,
  actionButton,
  className = ''
}) {
  const styles = {
    info: {
      container: 'bg-teal-50 border-teal-200 text-teal-900',
      icon: <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />,
      closeBtn: 'text-teal-700 hover:bg-teal-100'
    },
    success: {
      container: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
      closeBtn: 'text-emerald-700 hover:bg-emerald-100'
    },
    warning: {
      container: 'bg-amber-50 border-amber-200 text-amber-900',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />,
      closeBtn: 'text-amber-700 hover:bg-amber-100'
    },
    emergency: {
      container: 'bg-red-50 border-2 border-red-500 text-red-950',
      icon: <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />,
      closeBtn: 'text-red-700 hover:bg-red-100'
    }
  }[type];

  return (
    <aside aria-label="Status banner" className={`w-full p-4 rounded-xl border flex items-start gap-3.5 transition-all ${styles.container} ${className}`}>
      {styles.icon}
      <div className="flex-1">
        {title && <h3 className="font-bold text-sm md:text-base leading-tight mb-0.5">{title}</h3>}
        <div className="text-xs md:text-sm font-medium opacity-90">{message}</div>
        {actionButton && <div className="mt-2.5">{actionButton}</div>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`p-1 rounded-lg transition-colors ${styles.closeBtn}`}
          aria-label="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </aside>
  );
}
