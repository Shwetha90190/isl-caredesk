// Standard 8 Supported Indian Sign Language Emergency Signs
export const SUPPORTED_SIGNS = [
  {
    id: 'sign-accident',
    name: 'Accident',
    code: 'ISL_ACC',
    hindi: 'दुर्घटना / हादसा',
    description: 'Emergency collision, vehicular crash or severe physical injury.',
    isEmergency: true,
    defaultConfidence: 96
  },
  {
    id: 'sign-call',
    name: 'Call',
    code: 'ISL_CAL',
    hindi: 'कॉल / संपर्क करें',
    description: 'Request to initiate a phone call, voice relay or emergency dial.',
    isEmergency: false,
    defaultConfidence: 93
  },
  {
    id: 'sign-doctor',
    name: 'Doctor',
    code: 'ISL_DOC',
    hindi: 'डॉक्टर / चिकित्सक',
    description: 'Request for immediate medical practitioner or clinical consultation.',
    isEmergency: true,
    defaultConfidence: 94
  },
  {
    id: 'sign-help',
    name: 'Help',
    code: 'ISL_HLP',
    hindi: 'मदद / सहायता',
    description: 'Universal high-priority distress signal for immediate assistance.',
    isEmergency: true,
    defaultConfidence: 98
  },
  {
    id: 'sign-hot',
    name: 'Hot',
    code: 'ISL_HOT',
    hindi: 'गर्म / आग का खतरा',
    description: 'High temperature warning, scalding surface or fire risk indicator.',
    isEmergency: false,
    defaultConfidence: 91
  },
  {
    id: 'sign-lose',
    name: 'Lose',
    code: 'ISL_LOS',
    hindi: 'गुम / खो जाना',
    description: 'Lost item, disorientation or missing medical device/belonging.',
    isEmergency: false,
    defaultConfidence: 89
  },
  {
    id: 'sign-pain',
    name: 'Pain',
    code: 'ISL_PAI',
    hindi: 'दर्द / तीव्र कष्ट',
    description: 'Acute physical discomfort, severe headache, chest or abdominal pain.',
    isEmergency: true,
    defaultConfidence: 95
  },
  {
    id: 'sign-thief',
    name: 'Thief',
    code: 'ISL_THF',
    hindi: 'चोर / सुरक्षा खतरा',
    description: 'Security breach, trespassing, robbery or personal danger.',
    isEmergency: true,
    defaultConfidence: 92
  }
];
