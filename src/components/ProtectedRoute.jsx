import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getSession } from '../services/auth';

export default function ProtectedRoute({ children, requiredRole = null }) {
  const location = useLocation();
  const session = getSession();

  if (!session || !session.isAuthenticated) {
    // Redirect to caretaker login if accessing caretaker dashboard, otherwise user login
    const redirectPath = requiredRole === 'caretaker' ? '/caretaker-login' : '/login';
    return <Navigate to={redirectPath} state={{ from: location.pathname }} replace />;
  }

  // If a specific role is required (e.g. 'caretaker' or 'user')
  if (requiredRole && session.role !== requiredRole) {
    const redirectPath = session.role === 'caretaker' ? '/caretaker-dashboard' : '/recognition';
    return <Navigate to={redirectPath} replace />;
  }

  return children;
}
