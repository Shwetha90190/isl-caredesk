import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { 
  HeartPulse, 
  Users, 
  AlertOctagon, 
  PhoneCall, 
  CheckCircle2, 
  Clock, 
  Bell, 
  Settings as SettingsIcon, 
  Check, 
  ShieldCheck, 
  ArrowRight,
  UserCircle
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import StatusBanner from '../components/StatusBanner';
import MapPlaceholder from '../components/MapPlaceholder';
import AlertTimeline from '../components/AlertTimeline';
import { previousAlerts, demoUser, demoCaretaker } from '../data/mockData';
import { addStoredNotification } from '../services/offlineStorage';

export default function CaretakerDashboard() {
  const [isEmergencyActive, setIsEmergencyActive] = useState(true);
  const [alertStatus, setAlertStatus] = useState('Active'); // 'Active', 'Acknowledged', 'Resolved'
  const [actionNotice, setActionNotice] = useState('');
  const [records, setRecords] = useState(previousAlerts);

  const handleCallUser = () => {
    setActionNotice('Calling Demo User (Aarav Sharma) via voice relay...');
    addStoredNotification({
      type: 'caretaker',
      recipientRole: 'user',
      title: 'Caretaker initiated call relay',
      message: `${demoCaretaker.name} called you.`
    });
    setTimeout(() => setActionNotice(''), 3500);
  };

  const handleAcknowledgeAlert = () => {
    setAlertStatus('Acknowledged');
    setActionNotice('Alert Acknowledged. Demo User has been notified.');
    addStoredNotification({
      type: 'caretaker',
      recipientRole: 'user',
      title: 'Caretaker acknowledged your alert',
      message: `${demoCaretaker.name} acknowledged your emergency SOS.`
    });
    setTimeout(() => setActionNotice(''), 4000);
  };

  const handleMarkResolved = () => {
    setAlertStatus('Resolved');
    setIsEmergencyActive(false);
    setActionNotice('Emergency event marked as Resolved ✓. Incident archived.');

    setRecords(prev => [
      {
        id: `alt-${Date.now()}`,
        user: 'Demo User (Aarav Sharma)',
        emergencyType: 'HELP',
        date: 'Today',
        duration: '2 mins',
        status: 'Resolved',
        badge: 'success'
      },
      ...prev
    ]);

    addStoredNotification({
      type: 'system',
      recipientRole: 'user',
      title: 'Emergency alert resolved',
      message: `${demoCaretaker.name} confirmed all is safe.`
    });
    setTimeout(() => setActionNotice(''), 4500);
  };

  const handleSimulateNewAlert = () => {
    setIsEmergencyActive(true);
    setAlertStatus('Active');
    setActionNotice('Simulated new HELP emergency signal received.');
    setTimeout(() => setActionNotice(''), 3000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. CARETAKER DASHBOARD HEADER */}
      <header className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
                <HeartPulse className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="font-black text-xl text-slate-900 tracking-tight">
                ISL <span className="text-teal-700">CareDesk</span>
              </span>
            </Link>

            <span className="text-slate-300 hidden sm:inline">|</span>

            <span className="font-extrabold text-base sm:text-lg text-slate-900">
              Caretaker Dashboard
            </span>
          </div>

          {/* Navigation Items (Caretaker Dashboard, Notifications, Settings, User Sign Portal) */}
          <nav className="flex flex-wrap items-center gap-2 text-xs font-bold" aria-label="Caretaker Nav">
            
            <NavLink
              to="/caretaker-dashboard"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'bg-teal-50 text-teal-900 border border-teal-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <Users className="w-4 h-4 text-teal-700" />
              <span>Caretaker Dashboard</span>
            </NavLink>

            <NavLink
              to="/notifications"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'bg-teal-50 text-teal-900 border border-teal-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <Bell className="w-4 h-4 text-teal-700" />
              <span>Notifications</span>
            </NavLink>

            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'bg-teal-50 text-teal-900 border border-teal-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <SettingsIcon className="w-4 h-4 text-teal-700" />
              <span>Settings</span>
            </NavLink>

            <Link
              to="/recognition"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 flex items-center gap-1.5 transition-colors"
            >
              <span>User Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Profile menu badge */}
            <div className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-800">
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center text-xs font-black">
                SS
              </div>
              <span className="hidden xl:inline">{demoCaretaker.name}</span>
            </div>

          </nav>

        </div>
      </header>

      {actionNotice && (
        <StatusBanner type="info" message={actionNotice} onClose={() => setActionNotice('')} />
      )}

      {/* 2. ACTIVE EMERGENCY CARD */}
      {isEmergencyActive ? (
        <Card variant="emergency" padding="p-6 sm:p-8" className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-200">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-red-200 pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white flex items-center gap-1.5 shadow-sm animate-pulse">
                  <AlertOctagon className="w-4 h-4 fill-current" />
                  <span>ACTIVE EMERGENCY</span>
                </span>
                <StatusBadge variant="neutral">Status: {alertStatus}</StatusBadge>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Emergency Distress Dispatch
              </h2>
            </div>
          </div>

          {/* 4 Items: User, HELP, Confirmed by User, Just Now */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-semibold">
            
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">User</span>
              <div className="text-base font-extrabold text-slate-900">Demo User (Aarav Sharma)</div>
              <p className="text-[11px] text-slate-500 font-medium">Deaf / ISL Signer</p>
            </div>

            <div className="p-4 bg-red-50 rounded-xl border border-red-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-700">Emergency Type</span>
              <div className="text-2xl font-black text-red-950 font-mono">HELP</div>
              <p className="text-[11px] text-red-800 font-medium">Distress Signal</p>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Verification</span>
              <div className="text-base font-extrabold text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Confirmed by User</span>
              </div>
              <p className="text-[11px] text-emerald-800 font-medium">Explicit modal confirm</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Timestamp</span>
              <div className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>Just Now</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">On-device radio sync</p>
            </div>

          </div>

          {/* Action Buttons: Acknowledge Alert, Call User, Mark Resolved */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button
              variant="secondary"
              size="lg"
              icon={Check}
              onClick={handleAcknowledgeAlert}
              className="flex-1"
            >
              Acknowledge Alert
            </Button>

            <Button
              variant="primary"
              size="lg"
              icon={PhoneCall}
              onClick={handleCallUser}
              className="flex-1"
            >
              Call User
            </Button>

            <Button
              variant="success"
              size="lg"
              icon={ShieldCheck}
              onClick={handleMarkResolved}
              className="flex-1"
            >
              Mark Resolved
            </Button>
          </div>

        </Card>
      ) : (
        /* Safe Standby Banner */
        <Card variant="default" padding="p-6 sm:p-8" className="border-l-4 border-l-emerald-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Emergency Resolved ✓</h2>
              <p className="text-xs text-slate-500 font-medium">Demo User is confirmed safe. No active emergency distress signals.</p>
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleSimulateNewAlert}
          >
            ⚡ Test New Emergency Signal
          </Button>
        </Card>
      )}

      {/* 3. MAP (Left) & 4. ALERT TIMELINE (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Large Realistic Map Placeholder (7 Cols) */}
        <div className="lg:col-span-7">
          <Card padding="p-6">
            <MapPlaceholder
              userName="Demo User"
              accuracy="12 meters"
              latitude={28.6139}
              longitude={77.2090}
            />
          </Card>
        </div>

        {/* Alert Timeline (5 Cols) */}
        <div className="lg:col-span-5">
          <AlertTimeline
            isResolved={alertStatus === 'Resolved' || !isEmergencyActive}
            signName="HELP"
          />
        </div>

      </div>

      {/* 5. PREVIOUS ALERTS TABLE */}
      <Card padding="p-6 sm:p-8" className="space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
              Previous Alerts
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Historical emergency notifications, resolution status, and durations
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
            {records.length} Recorded Alerts
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-800">
            <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th scope="col" className="px-4 py-3.5 rounded-l-xl">User</th>
                <th scope="col" className="px-4 py-3.5">Emergency Type</th>
                <th scope="col" className="px-4 py-3.5">Date</th>
                <th scope="col" className="px-4 py-3.5">Duration</th>
                <th scope="col" className="px-4 py-3.5 rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {records.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-4 font-bold text-slate-900">
                    {item.user}
                  </td>
                  <td className="px-4 py-4">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-black font-mono bg-red-50 border border-red-200 text-red-800">
                      {item.emergencyType}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600">
                    {item.date}
                  </td>
                  <td className="px-4 py-4 font-mono text-slate-700">
                    {item.duration}
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge variant={item.badge === 'success' ? 'success' : 'warning'}>
                      {item.status}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </Card>

    </div>
  );
}
