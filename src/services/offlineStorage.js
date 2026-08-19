// LocalStorage & On-Device Storage Service for ISL CareDesk

const STORAGE_KEYS = {
  USER_PROFILE: 'isl_user_profile',
  EMERGENCY_CONTACTS: 'isl_emergency_contacts',
  NOTIFICATIONS: 'isl_notifications',
  SETTINGS: 'isl_settings',
  GESTURE_HISTORY: 'isl_gesture_history',
  EMERGENCY_LOGS: 'isl_emergency_logs',
  CARETAKER_SESSION: 'isl_caretaker_session',
  OFFLINE_STATUS: 'isl_offline_status_mode'
};

export const DEFAULT_ISL_PHRASES = [
  { id: 'isl-01', code: 'EMG_HELP', phrase: 'Help / Urgent Assistance', category: 'emergency', severity: 'high', hindi: 'मदद चाहिए' },
  { id: 'isl-02', code: 'EMG_MED', phrase: 'Medical Emergency / Need Doctor', category: 'medical', severity: 'high', hindi: 'चिकित्सा आपातकाल' },
  { id: 'isl-03', code: 'EMG_AMB', phrase: 'Call Ambulance Fast', category: 'medical', severity: 'high', hindi: 'एम्बुलेंस बुलाओ' },
  { id: 'isl-04', code: 'EMG_PAIN', phrase: 'Severe Pain / Chest Pain', category: 'medical', severity: 'high', hindi: 'गंभीर दर्द / सीने में दर्द' },
  { id: 'isl-05', code: 'EMG_FALL', phrase: 'I Fell Down / Cannot Get Up', category: 'safety', severity: 'high', hindi: 'मैं गिर गया / उठ नहीं पा रहा' },
  { id: 'isl-06', code: 'EMG_FIRE', phrase: 'Fire / Smoke Detected', category: 'hazard', severity: 'high', hindi: 'आग लगी है' },
  { id: 'isl-07', code: 'EMG_POLICE', phrase: 'Call Police / Danger', category: 'safety', severity: 'high', hindi: 'पुलिस बुलाओ' },
  { id: 'isl-08', code: 'CARE_MED', phrase: 'Time for Prescribed Medicine', category: 'care', severity: 'medium', hindi: 'दवा का समय' },
  { id: 'isl-09', code: 'CARE_WATER', phrase: 'Need Water / Thirsty', category: 'care', severity: 'low', hindi: 'पानी चाहिए' },
  { id: 'isl-10', code: 'CARE_OK', phrase: 'I Am Safe / All Good', category: 'care', severity: 'low', hindi: 'मैं सुरक्षित हूँ' }
];

export const DEFAULT_USER = {
  fullName: 'Aarav Sharma',
  age: 24,
  bloodGroup: 'O+',
  primaryLanguage: 'Indian Sign Language (ISL)',
  secondaryLanguage: 'English / Hindi',
  address: 'Flat 402, Shanti Heights, Sector 14, New Delhi',
  emergencyNote: 'Deaf/Hard of Hearing. Uses ISL primarily. Diabetic (Type 1).',
  deviceMode: 'Offline Engine - On-Device AI',
  pin: '1234'
};

export const DEFAULT_CONTACTS = [
  {
    id: 'ct-1',
    name: 'Sunita Sharma',
    relation: 'Mother / Primary Caretaker',
    phone: '+91 98765 43210',
    email: 'sunita.sharma@example.com',
    notifyViaSms: true,
    notifyViaCall: true,
    isPrimary: true
  },
  {
    id: 'ct-2',
    name: 'Dr. Rajesh Verma',
    relation: 'Family Physician',
    phone: '+91 98111 22334',
    email: 'dr.verma@delhiclinic.org',
    notifyViaSms: true,
    notifyViaCall: false,
    isPrimary: false
  },
  {
    id: 'ct-3',
    name: 'National Deaf Emergency Line',
    relation: 'National Toll-Free SOS',
    phone: '112 (SMS / Accessible Relay)',
    email: 'sos@emergency.gov.in',
    notifyViaSms: true,
    notifyViaCall: true,
    isPrimary: false
  }
];

export const DEFAULT_SETTINGS = {
  highContrast: false,
  largeText: true,
  audioFeedback: true,
  autoEmergencyCountdown: 5,
  gestureSensitivity: 'balanced', // high, balanced, low
  hapticFeedback: true,
  offlineEngineModel: 'ISL-Tensor-Lite-v2.1 (On-Device)',
  localDictionaryVersion: 'ISL-2026-IN-v4',
  speechVoiceRate: 1.0,
  strobeVisualAlert: true
};

export const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'emergency',
    title: 'Emergency SOS Test Dispatched',
    message: 'Medical SOS alert broadcasted to 2 caretakers with live GPS fix.',
    timestamp: 'Today at 06:15 PM',
    status: 'Resolved',
    read: false
  },
  {
    id: 'notif-2',
    type: 'system',
    title: 'Offline Model Loaded',
    message: 'On-device ISL Keypoint Classifier is ready for 100% offline detection.',
    timestamp: 'Today at 05:30 PM',
    status: 'Active',
    read: true
  },
  {
    id: 'notif-3',
    type: 'caretaker',
    title: 'Caretaker Check-in Acknowledged',
    message: 'Sunita Sharma confirmed status check at 04:45 PM.',
    timestamp: 'Today at 04:45 PM',
    status: 'Delivered',
    read: true
  }
];

// Helper functions
export const getStoredUserProfile = () => {
  const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
  return data ? JSON.parse(data) : DEFAULT_USER;
};

export const saveUserProfile = (profile) => {
  localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
};

export const getStoredContacts = () => {
  const data = localStorage.getItem(STORAGE_KEYS.EMERGENCY_CONTACTS);
  return data ? JSON.parse(data) : DEFAULT_CONTACTS;
};

export const saveStoredContacts = (contacts) => {
  localStorage.setItem(STORAGE_KEYS.EMERGENCY_CONTACTS, JSON.stringify(contacts));
};

export const getStoredSettings = () => {
  const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return data ? JSON.parse(data) : DEFAULT_SETTINGS;
};

export const saveStoredSettings = (settings) => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

export const getStoredNotifications = () => {
  const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
  return data ? JSON.parse(data) : DEFAULT_NOTIFICATIONS;
};

export const addStoredNotification = (notification) => {
  const current = getStoredNotifications();
  const updated = [
    {
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false,
      ...notification
    },
    ...current
  ];
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  return updated;
};

export const getStoredEmergencyLogs = () => {
  const data = localStorage.getItem(STORAGE_KEYS.EMERGENCY_LOGS);
  return data ? JSON.parse(data) : [
    {
      id: 'emg-log-1',
      type: 'Medical SOS',
      severity: 'Critical',
      timestamp: '2026-08-19 18:15:22',
      location: '28.6139° N, 77.2090° E (New Delhi)',
      phrase: 'Need Ambulance / Severe Chest Pain',
      status: 'Responded by Sunita Sharma',
      dispatchedSms: 2
    }
  ];
};

export const addEmergencyLog = (log) => {
  const current = getStoredEmergencyLogs();
  const updated = [
    {
      id: `emg-log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      ...log
    },
    ...current
  ];
  localStorage.setItem(STORAGE_KEYS.EMERGENCY_LOGS, JSON.stringify(updated));
  return updated;
};
