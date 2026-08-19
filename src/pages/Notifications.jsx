import React, { useState } from 'react';
import { 
  Bell, 
  CheckCheck, 
  Trash2, 
  Users, 
  AlertOctagon, 
  CheckCircle2, 
  Filter 
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import NotificationItem from '../components/NotificationItem';
import StatusBadge from '../components/StatusBadge';
import StatusBanner from '../components/StatusBanner';
import OfflineBadge from '../components/OfflineBadge';
import { initialNotifications } from '../data/mockData';

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'user', 'caretaker'
  const [actionNotice, setActionNotice] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkRead = (id) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setActionNotice('All notifications marked as read.');
    setTimeout(() => setActionNotice(''), 3000);
  };

  const handleClearAll = () => {
    setNotifications([]);
    setActionNotice('Notifications cleared.');
    setTimeout(() => setActionNotice(''), 3000);
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true;
    return n.recipientRole === activeTab;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 rounded-xl bg-teal-600 text-white">
              <Bell className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Notifications & Relay Logs
            </h1>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-red-600 text-white">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            Audit logs of emergency SOS dispatches, caretaker check-ins, and safety resolutions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={CheckCheck}
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark all as read
          </Button>

          <Button
            variant="secondary"
            size="sm"
            icon={Trash2}
            onClick={handleClearAll}
            disabled={notifications.length === 0}
          >
            Clear
          </Button>
        </div>
      </div>

      <div className="flex justify-center">
        <OfflineBadge showDetails={true} />
      </div>

      {actionNotice && (
        <StatusBanner type="success" message={actionNotice} onClose={() => setActionNotice('')} />
      )}

      {/* Filter Tabs */}
      <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200" role="tablist">
        {[
          { id: 'all', label: 'All Alerts' },
          { id: 'user', label: 'Deaf User Notifications' },
          { id: 'caretaker', label: 'Caretaker Notifications' },
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all text-center ${
              activeTab === tab.id
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications Stream */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card padding="p-12" className="text-center space-y-3">
            <Bell className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No Notifications</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              There are no notifications in this category. Live emergency events and caretaker messages will appear here.
            </p>
          </Card>
        ) : (
          filteredNotifications.map(notification => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onMarkRead={handleMarkRead}
            />
          ))
        )}
      </div>

    </div>
  );
}
