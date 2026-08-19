import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  HeartPulse, 
  Camera, 
  AlertOctagon, 
  Users, 
  Bell, 
  Settings as SettingsIcon, 
  Menu, 
  X, 
  ShieldCheck, 
  UserCircle, 
  Sliders,
  LogOut,
  UserCheck
} from 'lucide-react';
import OfflineBadge from './OfflineBadge';
import { getStoredNotifications } from '../services/offlineStorage';
import { getSession, clearSession } from '../services/auth';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [session, setSessionState] = useState(getSession());
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const notifs = getStoredNotifications();
    const unread = notifs.filter(n => !n.read).length;
    setUnreadCount(unread);
    setSessionState(getSession());
  }, [location.pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSignOut = () => {
    clearSession();
    setSessionState(null);
    navigate('/login');
  };

  const isCaretaker = session?.role === 'caretaker';
  const isAuthenticated = session?.isAuthenticated;

  const navLinks = [
    { to: '/', label: 'Overview', icon: HeartPulse },
    { to: '/recognition', label: 'ISL Translate', icon: Camera },
    { to: '/caretaker-dashboard', label: 'Caretaker Portal', icon: Users },
    { to: '/setup', label: 'User Setup', icon: Sliders },
    { to: '/settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top micro bar for offline priority alert and accessibility */}
      <div className="bg-slate-100 border-b border-slate-200 py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-700">
          <div className="flex items-center gap-3">
            <OfflineBadge showDetails={true} />
            <span className="hidden md:inline font-medium text-slate-600">
              Indian Sign Language Emergency Relay & Assistant
            </span>
          </div>

          <div className="flex items-center gap-3 font-medium">
            <Link 
              to="/emergency" 
              className="text-red-700 font-bold hover:underline flex items-center gap-1"
            >
              <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
              Emergency Hotlines: 112 / 108
            </Link>
            <span className="text-slate-300">|</span>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <span className="text-slate-800 font-bold">
                  {session?.user?.fullName} ({isCaretaker ? 'Caretaker' : 'Signer'})
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-red-700 hover:text-red-800 font-bold flex items-center gap-1 ml-1"
                  title="Sign out of demo session"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="hover:text-teal-700 transition-colors">
                  Signer Login
                </Link>
                <span>/</span>
                <Link to="/caretaker-login" className="hover:text-teal-700 transition-colors">
                  Caretaker Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-lg p-1">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
              <HeartPulse className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
                  ISL <span className="text-teal-700">CareDesk</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-teal-100 text-teal-800">
                  SOS
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                On-Device Emergency Sign Assistance
              </p>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors ${
                      isActive
                        ? 'bg-teal-50 text-teal-800 border border-teal-200'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 text-teal-700" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Area (Emergency SOS Button + Notifications + User) */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Notification Bell */}
            <Link
              to="/notifications"
              className="relative p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Quick Profile / Caretaker Portal Link */}
            {isCaretaker ? (
              <Link
                to="/caretaker-dashboard"
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 hover:bg-slate-200 transition-colors"
              >
                <Users className="w-4 h-4 text-teal-700" />
                <span>Caretaker Console</span>
              </Link>
            ) : (
              <Link
                to="/setup"
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors"
              >
                <UserCircle className="w-4 h-4 text-slate-600" />
                <span>Signer Profile</span>
              </Link>
            )}

            {/* Big Emergency SOS Button - High Contrast Red */}
            <Link
              to="/emergency"
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm sm:text-base shadow-sm hover:shadow transition-all transform active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-red-300"
              aria-label="Trigger Emergency SOS"
            >
              <AlertOctagon className="w-5 h-5 fill-current text-white animate-pulse" />
              <span>EMERGENCY SOS</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg lg:hidden text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-md">
          <div className="p-3 bg-slate-50 rounded-xl mb-3 border border-slate-200">
            <OfflineBadge showDetails={true} />
            <p className="text-xs text-slate-600 mt-2 font-medium">
              Offline engine is operational. Sign detection runs on device without cellular data.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-3 ${
                      isActive
                        ? 'bg-teal-50 text-teal-800 border border-teal-200'
                        : 'text-slate-800 hover:bg-slate-100'
                    }`
                  }
                >
                  <Icon className="w-5 h-5 text-teal-700" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}

            <NavLink
              to="/notifications"
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 border border-teal-200'
                    : 'text-slate-800 hover:bg-slate-100'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-teal-700" />
                <span>Notifications & History</span>
              </div>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold bg-red-600 text-white rounded-full">
                  {unreadCount} New
                </span>
              )}
            </NavLink>

            <NavLink
              to="/caretaker-login"
              className="px-4 py-3 rounded-xl text-base font-semibold flex items-center gap-3 text-slate-800 hover:bg-slate-100 border border-slate-200 mt-2"
            >
              <Users className="w-5 h-5 text-slate-700" />
              <span>Caretaker & Doctor Portal</span>
            </NavLink>

            <div className="pt-2">
              <Link
                to="/emergency"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-red-600 text-white rounded-xl font-bold text-base shadow-sm"
              >
                <AlertOctagon className="w-5 h-5" />
                <span>OPEN EMERGENCY SOS CONSOLE</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
