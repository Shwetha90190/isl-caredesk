import React from 'react';
import { Bell, AlertOctagon, CheckCircle2, Users, MapPin, Check } from 'lucide-react';
import Card from './Card';
import StatusBadge from './StatusBadge';

export default function NotificationItem({
  notification,
  onMarkRead,
  className = ''
}) {
  const isEmergency = notification.type === 'emergency';
  const isCaretaker = notification.type === 'caretaker';
  const isSystem = notification.type === 'system';

  return (
    <Card
      variant={isEmergency && !notification.read ? 'emergency' : 'default'}
      padding="p-4 sm:p-5"
      className={`transition-all ${notification.read ? 'opacity-85' : 'border-l-4 border-l-teal-600'} ${className}`}
    >
      <div className="flex items-start gap-3.5">
        
        {/* Icon */}
        <div className={`p-2.5 rounded-xl flex-shrink-0 ${
          isEmergency
            ? 'bg-red-100 text-red-600'
            : isCaretaker
            ? 'bg-teal-100 text-teal-700'
            : 'bg-emerald-100 text-emerald-700'
        }`}>
          {isEmergency && <AlertOctagon className="w-5 h-5" />}
          {isCaretaker && <Users className="w-5 h-5" />}
          {isSystem && <CheckCircle2 className="w-5 h-5" />}
        </div>

        {/* Content */}
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className={`text-sm sm:text-base font-extrabold ${
              isEmergency ? 'text-red-950' : 'text-slate-900'
            }`}>
              {notification.title}
            </h3>
            
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                {notification.timestamp}
              </span>
              {!notification.read && (
                <span className="h-2 w-2 rounded-full bg-teal-600" title="Unread"></span>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
            {notification.message}
          </p>

          <div className="pt-2 flex items-center justify-between text-xs">
            <StatusBadge
              variant={isEmergency ? 'emergency' : isCaretaker ? 'teal' : 'success'}
            >
              {notification.recipientRole === 'user' ? 'Signer Alert' : 'Caretaker Alert'}
            </StatusBadge>

            {!notification.read && (
              <button
                type="button"
                onClick={() => onMarkRead && onMarkRead(notification.id)}
                className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Mark as read</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </Card>
  );
}
