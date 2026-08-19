import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import UserSetup from './pages/UserSetup';
import Recognition from './pages/Recognition';
import Emergency from './pages/Emergency';
import CaretakerLogin from './pages/CaretakerLogin';
import CaretakerSetup from './pages/CaretakerSetup';
import CaretakerDashboard from './pages/CaretakerDashboard';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      {/* Reusable Navbar */}
      <Navbar />

      {/* Main Page Routing Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <Routes>
          {/* Public Authentication & Welcome Routes */}
          <Route path="/" element={<Welcome />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/caretaker-login" element={<CaretakerLogin />} />
          <Route path="/caretaker-setup" element={<CaretakerSetup />} />

          {/* Protected User Recognition & Calibration Routes */}
          <Route
            path="/setup"
            element={
              <ProtectedRoute>
                <UserSetup />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user-setup"
            element={
              <ProtectedRoute>
                <UserSetup />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recognition"
            element={
              <ProtectedRoute>
                <Recognition />
              </ProtectedRoute>
            }
          />

          {/* Protected Caretaker Dashboard Route */}
          <Route
            path="/caretaker-dashboard"
            element={
              <ProtectedRoute requiredRole="caretaker">
                <CaretakerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Emergency SOS Console */}
          <Route path="/emergency" element={<Emergency />} />

          {/* Shared Notifications & Settings */}
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Accessible Footer */}
      <Footer />
    </div>
  );
}
