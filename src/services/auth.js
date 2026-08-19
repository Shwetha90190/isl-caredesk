// Demo Authentication & Session Service for ISL CareDesk
const AUTH_KEY = 'isl_auth_session';

export const DEMO_USER = {
  id: 'usr-demo-01',
  role: 'user',
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  mobile: '+91 98765 11223',
  preferredLanguage: 'Indian Sign Language (ISL)',
  privacyConsent: true,
  locationConsent: true,
  bloodGroup: 'O+',
  emergencyNote: 'Deaf / ISL Signer. Diabetic (Type 1).'
};

export const DEMO_CARETAKER = {
  id: 'ct-demo-01',
  role: 'caretaker',
  fullName: 'Sunita Sharma',
  email: 'sunita.sharma@example.com',
  mobile: '+91 98765 43210',
  relationship: 'Mother / Primary Caretaker',
  notificationPreferences: {
    sms: true,
    push: true,
    callRelay: true,
    strobeAlert: true
  }
};

export const getSession = () => {
  try {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
};

export const setSession = (sessionData) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify({
    ...sessionData,
    loggedInAt: new Date().toISOString()
  }));
  // Also store token for API interceptors
  localStorage.setItem('isl_auth_token', `demo-token-${sessionData.role}-${Date.now()}`);
};

export const clearSession = () => {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem('isl_auth_token');
  localStorage.removeItem('isl_caretaker_auth');
};

export const loginAsDemoUser = () => {
  const session = {
    isAuthenticated: true,
    user: DEMO_USER,
    role: 'user'
  };
  setSession(session);
  return session;
};

export const loginAsDemoCaretaker = () => {
  const session = {
    isAuthenticated: true,
    user: DEMO_CARETAKER,
    role: 'caretaker'
  };
  setSession(session);
  return session;
};

export const registerUser = (userData) => {
  const session = {
    isAuthenticated: true,
    user: {
      id: `usr-${Date.now()}`,
      role: 'user',
      ...userData
    },
    role: 'user'
  };
  setSession(session);
  return session;
};

export const registerCaretaker = (caretakerData) => {
  const session = {
    isAuthenticated: true,
    user: {
      id: `ct-${Date.now()}`,
      role: 'caretaker',
      ...caretakerData
    },
    role: 'caretaker'
  };
  setSession(session);
  return session;
};
