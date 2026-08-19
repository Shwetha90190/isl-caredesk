// Complete Mock Data Store for ISL CareDesk Frontend Prototype

export const demoUser = {
  id: 'usr-demo-01',
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  mobile: '+91 98765 11223',
  preferredLanguage: 'Indian Sign Language (ISL) Standard',
  locationConsent: true,
  bloodGroup: 'O+',
  emergencyNote: 'Deaf / ISL Signer. Diabetic (Type 1).'
};

export const demoCaretaker = {
  id: 'ct-demo-01',
  fullName: 'Sunita Sharma',
  name: 'Demo Caretaker (Sunita Sharma)',
  email: 'sunita.sharma@example.com',
  mobile: '+91 98765 43210',
  relationship: 'Mother / Primary Caretaker',
  status: 'Connected ✓',
  notificationPreferences: {
    sms: true,
    push: true,
    callRelay: true,
    strobeAlert: true
  }
};

export const supportedSigns = [
  {
    id: 'sign-accident',
    name: 'ACCIDENT',
    title: 'Accident',
    code: 'ISL_ACC',
    hindi: 'दुर्घटना / हादसा',
    category: 'hazard',
    isEmergency: true,
    defaultConfidence: 96,
    icon: 'AlertTriangle',
    description: 'Vehicle collision, falling or acute trauma'
  },
  {
    id: 'sign-call',
    name: 'CALL',
    title: 'Call',
    code: 'ISL_CAL',
    hindi: 'कॉल / संपर्क करें',
    category: 'general',
    isEmergency: false,
    defaultConfidence: 93,
    icon: 'PhoneCall',
    description: 'Request phone dial or caretaker voice relay'
  },
  {
    id: 'sign-doctor',
    name: 'DOCTOR',
    title: 'Doctor',
    code: 'ISL_DOC',
    hindi: 'चिकित्सक / डॉक्टर',
    category: 'medical',
    isEmergency: true,
    defaultConfidence: 94,
    icon: 'Stethoscope',
    description: 'Medical doctor or clinical assistance'
  },
  {
    id: 'sign-help',
    name: 'HELP',
    title: 'Help',
    code: 'ISL_HLP',
    hindi: 'मदद / सहायता',
    category: 'emergency',
    isEmergency: true,
    defaultConfidence: 98,
    icon: 'AlertOctagon',
    description: 'Universal high-priority distress signal'
  },
  {
    id: 'sign-hot',
    name: 'HOT',
    title: 'Hot',
    code: 'ISL_HOT',
    hindi: 'गर्म / आग का खतरा',
    category: 'hazard',
    isEmergency: false,
    defaultConfidence: 91,
    icon: 'Flame',
    description: 'High temperature, scalding or fire risk'
  },
  {
    id: 'sign-lose',
    name: 'LOSE',
    title: 'Lose',
    code: 'ISL_LOS',
    hindi: 'गुम / खो जाना',
    category: 'general',
    isEmergency: false,
    defaultConfidence: 89,
    icon: 'Compass',
    description: 'Lost item, device or spatial disorientation'
  },
  {
    id: 'sign-pain',
    name: 'PAIN',
    title: 'Pain',
    code: 'ISL_PAI',
    hindi: 'दर्द / तीव्र कष्ट',
    category: 'medical',
    isEmergency: true,
    defaultConfidence: 95,
    icon: 'Activity',
    description: 'Acute physical discomfort or severe chest pain'
  },
  {
    id: 'sign-thief',
    name: 'THIEF',
    title: 'Thief',
    code: 'ISL_THF',
    hindi: 'चोर / सुरक्षा खतरा',
    category: 'hazard',
    isEmergency: true,
    defaultConfidence: 92,
    icon: 'ShieldAlert',
    description: 'Security breach, trespasser or safety danger'
  }
];

export const initialNotifications = [
  {
    id: 'notif-1',
    recipientRole: 'user',
    title: 'Caretaker acknowledged your alert',
    message: 'Sunita Sharma acknowledged your emergency signal and initiated contact.',
    timestamp: '2 mins ago',
    type: 'caretaker',
    read: false
  },
  {
    id: 'notif-2',
    recipientRole: 'caretaker',
    title: 'New emergency alert',
    message: 'Demo User (Aarav Sharma) triggered HELP emergency signal with live GPS fix.',
    timestamp: '5 mins ago',
    type: 'emergency',
    read: false
  },
  {
    id: 'notif-3',
    recipientRole: 'caretaker',
    title: 'Demo User shared location',
    message: 'High-precision location received: Sector 14, Connaught Ring Road, New Delhi.',
    timestamp: '6 mins ago',
    type: 'system',
    read: true
  },
  {
    id: 'notif-4',
    recipientRole: 'user',
    title: 'Emergency alert resolved',
    message: 'The medical alert from 18:15 was marked as resolved by Sunita Sharma.',
    timestamp: 'Today at 18:20',
    type: 'system',
    read: true
  },
  {
    id: 'notif-5',
    recipientRole: 'user',
    title: 'Caretaker accepted your connection',
    message: 'Dr. Rajesh Verma accepted your primary medical caregiver link.',
    timestamp: 'Yesterday',
    type: 'caretaker',
    read: true
  },
  {
    id: 'notif-6',
    recipientRole: 'caretaker',
    title: 'Emergency marked safe',
    message: 'Demo User confirmed safety after previous check-in.',
    timestamp: 'Aug 18, 2026',
    type: 'system',
    read: true
  }
];

export const previousAlerts = [
  {
    id: 'alt-1',
    user: 'Demo User (Aarav Sharma)',
    emergencyType: 'HELP',
    date: 'Today',
    duration: '2 mins',
    status: 'Resolved',
    badge: 'success'
  },
  {
    id: 'alt-2',
    user: 'Demo User (Aarav Sharma)',
    emergencyType: 'DOCTOR',
    date: 'Yesterday',
    duration: '4 mins',
    status: 'Resolved',
    badge: 'success'
  },
  {
    id: 'alt-3',
    user: 'Demo User (Aarav Sharma)',
    emergencyType: 'ACCIDENT',
    date: 'Aug 15',
    duration: '12 mins',
    status: 'Cancelled',
    badge: 'warning'
  },
  {
    id: 'alt-4',
    user: 'Demo User (Aarav Sharma)',
    emergencyType: 'PAIN',
    date: 'Aug 10',
    duration: '5 mins',
    status: 'Resolved',
    badge: 'success'
  }
];

export const emergencyData = {
  type: 'HELP',
  user: 'Demo User',
  caretaker: 'Demo Caretaker',
  locationSharing: 'ACTIVE',
  locationAccuracy: '12 meters',
  lastUpdated: '5 seconds ago',
  latitude: 28.6139,
  longitude: 77.2090,
  address: 'Sector 14, Connaught Ring Road, New Delhi, 110001',
  status: 'Alert sent successfully.'
};
