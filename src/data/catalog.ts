import type {
  AppNotification,
  Caregiver,
  DiagnosticPackage,
  EquipmentItem,
  HealthRecord,
  InsuranceClaim,
  MedicineItem,
  TriageResult,
} from '../types';

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrA3Cl244BbFo6VvnjSyou__OACnqMhpADz5Kk-0_oJn4KYvgsY6bTNy7xoYwLYoVzfk_tItrmqESKO-DvU1JyA4HAZveD5et3sU2tDpy7pHYsdRWekqIsM3OXDD5DFbxeQPHtdP9ApO376YO6t7mcaKr0-pawoHwjSfYNLbt47c-M2CH_0ef3cNN_LUiTuiwTs-EaFOrmaShWFiWY2wkZIBqyqRQERYOqXjBLixWPl9UuKQoRyZsCk9UJ-e5j-Lcw',
  diagnosticLab:
    'https://lh3.googleusercontent.com/aida/ALJJyrAQ1H1WJ2csquXzDz9HXm0Tnub-JAVFNCqfW23P_cVvGaptlOkwZaskvsh7w5jsFv9oCPTba-8spJGjF-7Is8wN6zKKtpyAymr0Z_tTB8Yi4TiTVqgpsJDCIwMe6rvZSs5kUCaFcSmZb4vDlKi_m6Jsd7UZcuomJg1JBK-VEjBSTAtoVimNxe214orFhZ6bmznVRMgTJAS8HU-aZmW2vYeigbdyDUO2NUr2hg_6Q3kUrKthPV3gQ8M',
  hospitalBuilding:
    'https://lh3.googleusercontent.com/aida/ALJJyrCHz9uR-zk-hw87PW3Pb0R5Xfb30gZNumHzxo_26hNzAzO8A7xIuGeGM8td7DXeYDgWKYZQdy3XlQ0AE3dVVhCUKRwKJpwaxRSa3nesM6KQJzy9HbDUc4ZKPzjpePDgKQRvUpJwxaJMcM5ryrDB5LqM3JEVs83BaX4VSJ3LsZ3n28xO73xkygzi052sAG1eAeN0XV9viq5mMrWBuJedb_ZyfvXWQ5LypbhKF7Vq1H_dmajNRsGV4O_NnGUs',
  doctorArjun:
    'https://lh3.googleusercontent.com/aida/ALJJyrBMh4pY_KakK2CJPWOVTNuXH4KA9if9PgupO6X3Gea2IDfgGKyPLBVcgGALxNHukdlh5fq5eAuCqky9zhxHHcRbxmpvYbR2p-FfJhJc9ZWKiJ5ekC2FqZzFn85Yywkcd4XjF95snOzYr_tbR-unJyx2092VkhdvWaR0rWFVU324xN3MyJrfUKLamnBYtflZZ3oDOb--6rcLLVdFAWDimRcpq32aOR1NRe39wdf8HHVozoYMN7E6',
  nursePriya:
    'https://lh3.googleusercontent.com/aida/ALJJyrBhRflVZW0LVwWq0mc2UYh8XoT8KEE0wD15KvQCQAEcay-ci_XeA2RZd9HH7OdwhrgIpEVb07UE5nytfgZxUqeoj9yo5aCkbExDok4Cm6OIM7bB0bCVCQ4WGvvhSCxC8tBlkPSHCLAI4x6yXB1DdAovyJ4G7DzHasg9H9FGXvB4-PY1DNaAKbsdHsOvnEtXxkfK6UzFtKiMwpTaIDzn2Va0r5CkX6Qy1yZe4ORdE7N9uGKX00g',
  hospitalBed:
    'https://lh3.googleusercontent.com/aida/ALJJyrBfW0AEUuCeMg5L7O6apnQqpSvgE2Ukz_2YLkor7MRaAAwn36Lbuo_kGIjbVmZfIwZZ36cKfXZL5IF6Ycu1x9C_jsID1_gXZm8T4XyQTZ-Om8wMQH0pPgQDerMWXZ4qLXt9Njd7b7ybRB4VZ4jMkYFa5W84j5rpxw0p1Oid_AgLxBkflEqtSmSR1uXZyQW7eFYQG2vlFjejNpf8vKUl1lKbSE2LPevLg6776hbqrO2mU9pJXOyJjPsMhID0JorQ',
  oxygenConcentrator:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWoNYuxCU106NSHvGDlPWaFwI8T_rxw7eb3pq1X_55h6lo3_5uqkASrNIQddIhBS028RI5VGZK7TKYg226p972WSwQtQ3Y7M0x3sdsKkxltpqk7VA7sVxW5dL_0Il1AaMhd17mitUMbPi3tEGtQ-W8qOQzkj5O_dyrzUsvBqkl_2Z7CevpO-mTPKMwd2YGtASd7jH9SkTkoUHER5KMet6Kbvlc04YIvdotinv1R0foTRG8g7e0mhXldqa1ovM',
  pharmacyRxPack:
    'https://lh3.googleusercontent.com/aida/ALJJyrCgXDx7dpZNzk9aLAvj79-rzZ_ZzlOXtL7EQ4V1cWaEm06ZBHbmyalVKOvq2JBKDCFHhARfSn-OMJ35vUH2rAQ34m5kZjRHaWfHvxiKE00GVO12_s471OCim2FHeQgysiGKMeEmjuvjaScifKkIdOa90pki-S0QWvkiFjHCaSLLwymlahE85ThjcqpQZR-Ed3PNMn_WQusdlQAFkyVeqyLXmniXkpMyUY2O0J39bEezdwj5I2HAxsFvDHs',
  healthVaultBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrCx0YTWBa9NypdPLZYjPKtcuB-5h42WhLy2oRZ0ofpEmABiPc-hi0qaHnTujgvH5OYzmFnh4xsfr3C93uZ9crleHtQeRqJKU2ef2-imXIUWJpUVbz5ea84U8TlARZ1oz1hM8KWp7xgA0p-F1tge6cChD3gjIvblE0k0ARnkX6zafn8O62rPgSrRMKEhawmIqxQB-BS1zpwCkMf4axQKGjT6xHtkQqHuuDWQS_kLj6j4AjDxmlyfCm6jebHNHQ',
};

export const DELIVERY_LOCATIONS = [
  'Jaipur - 302021',
  'Jaipur - 302015',
  'Delhi - 110001',
  'Mumbai - 400001',
  'Bengaluru - 560001',
];

export const INITIAL_CART: MedicineItem[] = [
  {
    id: 'med-atorva',
    name: 'Atorva Gold 20 Tablet',
    composition: 'Atorvastatin (20mg) + Clopidogrel (75mg)',
    packSize: 'Strip of 15 tablets',
    rxRequired: true,
    price: 284,
    mrp: 335,
    quantity: 1,
    image: IMAGES.pharmacyRxPack,
    isGenericActive: false,
    genericOption: {
      name: 'Atorclop 20',
      composition: 'Atorvastatin (20mg) + Clopidogrel (75mg)',
      price: 118,
      savingsPercent: 58,
    },
    originalOption: {
      name: 'Atorva Gold 20 Tablet',
      composition: 'Atorvastatin (20mg) + Clopidogrel (75mg)',
      price: 284,
      mrp: 335,
    },
  },
  {
    id: 'med-neurobion',
    name: 'Neurobion Forte D3',
    composition: 'Methylcobalamin + Vitamin D3 (2000 IU)',
    packSize: 'Bottle of 60 capsules • OTC',
    rxRequired: false,
    price: 196,
    mrp: 196,
    quantity: 1,
  },
];

export const QUICK_ADD_CATALOG: MedicineItem[] = [
  {
    id: 'med-paracetamol',
    name: 'Dolo 650 Tablet',
    composition: 'Paracetamol (650mg)',
    packSize: 'Strip of 15 tablets • OTC',
    rxRequired: false,
    price: 32,
    mrp: 36,
    quantity: 1,
  },
  {
    id: 'med-ors',
    name: 'Electral ORS Hydration',
    composition: 'Sodium + Potassium + Dextrose',
    packSize: 'Pack of 5 sachets • OTC',
    rxRequired: false,
    price: 110,
    mrp: 125,
    quantity: 1,
  },
  {
    id: 'med-postop-kit',
    name: 'Post-Surgery Recovery Kit',
    composition: 'Sterile Dressing + Antiseptic + Gauze',
    packSize: '12-piece sterile kit • OTC',
    rxRequired: false,
    price: 649,
    mrp: 799,
    quantity: 1,
  },
];

export const DIAGNOSTIC_PACKAGES: DiagnosticPackage[] = [
  {
    id: 'pkg-full-body',
    title: 'Full Body Checkup - 75 Tests',
    shortTitle: 'Full Body Checkup',
    testCount: 75,
    summary: '75 Tests • CBC, Lipid, Liver, Thyroid',
    fastingLabel: 'Fasting 10–12h',
    fastingTone: 'warning',
    fastingNote: '10–12 hrs fasting required (water permitted)',
    reportTime: '24-hr report',
    sampleType: 'Blood & Urine',
    price: 1299,
    mrp: 2499,
    image: IMAGES.diagnosticLab,
    imageAlt: 'NABL Certified Clinical Diagnostic Laboratory',
    panels: [
      {
        name: 'Lipid Profile (8 Tests)',
        count: 8,
        icon: 'monitor_heart',
        colorClass: 'text-primary',
        details:
          'Total Cholesterol, HDL, LDL, VLDL, Triglycerides, Non-HDL Cholesterol, TC/HDL Ratio.',
      },
      {
        name: 'Thyroid Profile (3 Tests)',
        count: 3,
        icon: 'science',
        colorClass: 'text-secondary',
        details: 'Total T3, Total T4, Ultra-sensitive TSH.',
      },
      {
        name: 'Liver Function Test (11 Tests)',
        count: 11,
        icon: 'water_drop',
        colorClass: 'text-tertiary',
        details: 'SGOT, SGPT, Alkaline Phosphatase, Total Bilirubin, Albumin, Globulin.',
      },
    ],
  },
  {
    id: 'pkg-diabetes-cardiac',
    title: 'Diabetes & Cardiac Screen - 42 Tests',
    shortTitle: 'Diabetes & Cardiac',
    testCount: 42,
    summary: '42 Tests • HbA1c, hs-CRP, Lipid',
    fastingLabel: 'Fasting 8h',
    fastingTone: 'error',
    fastingNote: '8 hrs overnight fasting required before sample draw',
    reportTime: '24-hr report',
    sampleType: 'Blood',
    price: 899,
    mrp: 1650,
    image: IMAGES.hospitalBuilding,
    imageAlt: 'Cardiac Care Center',
    panels: [
      {
        name: 'HbA1c & Glucose Panel (5 Tests)',
        count: 5,
        icon: 'bloodtype',
        colorClass: 'text-error',
        details: 'HbA1c, Estimated Average Glucose, Fasting Blood Sugar, Insulin (Fasting).',
      },
      {
        name: 'Cardiac Risk Markers (6 Tests)',
        count: 6,
        icon: 'cardiology',
        colorClass: 'text-primary',
        details: 'hs-CRP, Apo A1, Apo B, Lipoprotein(a), Homocysteine.',
      },
      {
        name: 'Kidney Function Screen (9 Tests)',
        count: 9,
        icon: 'nephrology',
        colorClass: 'text-secondary',
        details: 'Serum Creatinine, Blood Urea, Uric Acid, Sodium, Potassium, eGFR.',
      },
    ],
  },
];

export const COLLECTION_DATES = [
  { id: '20-dec', label: 'Tomorrow', date: '20 Dec' },
  { id: '21-dec', label: 'Mon', date: '21 Dec' },
  { id: '22-dec', label: 'Tue', date: '22 Dec' },
];

export const COLLECTION_SLOTS = [
  '06:30 – 07:30 AM',
  '07:30 – 08:30 AM',
  '08:30 – 09:30 AM',
];

export const CAREGIVERS: Caregiver[] = [
  {
    id: 'cg-priya',
    name: 'Priya Sharma',
    role: 'Certified GNM Nurse',
    experience: '6 yrs exp',
    gender: 'Female',
    visitRate: 499,
    shift12Rate: 1199,
    shift24Rate: 1999,
    specialties: ['Post-Surgery', 'Elderly Care', 'Bedridden'],
    verified: true,
    image: IMAGES.nursePriya,
    imageAlt: 'Nurse Priya Sharma',
  },
  {
    id: 'cg-rohan',
    name: 'Rohan Nair',
    role: 'ICU-Trained B.Sc Nurse',
    experience: '8 yrs exp',
    gender: 'Male',
    visitRate: 549,
    shift12Rate: 1349,
    shift24Rate: 2199,
    specialties: ['Post-Surgery', 'Bedridden'],
    verified: true,
    image: IMAGES.doctorArjun,
    imageAlt: 'Nurse Rohan Nair',
  },
];

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: 'eq-icu-bed',
    name: 'Motorized ICU Hospital Bed',
    specs: '210 × 96 cm • Max Weight 180 kg • Dual Actuator',
    shortSpec: '5-Function Motorized Bed',
    badgeText: 'Free Home Installation & Demo',
    rentMonthly: 1200,
    rentWeekly: 450,
    buyPrice: 18500,
    deposit: 2500,
    inStock: true,
    image: IMAGES.hospitalBed,
    imageAlt: 'Motorized 5-Function ICU Hospital Bed',
  },
  {
    id: 'eq-oxygen',
    name: '5L Oxygen Concentrator',
    specs: '93% Purity • Whisper Quiet • Dual Flow Meter',
    shortSpec: '93% Purity • Whisper Quiet',
    badgeText: 'Sanitized & Ready to Dispatch',
    rentMonthly: 2400,
    rentWeekly: 850,
    buyPrice: 34900,
    deposit: 4000,
    inStock: true,
    image: IMAGES.oxygenConcentrator,
    imageAlt: 'Portable 5L Oxygen Concentrator',
  },
];

export const INITIAL_RECORDS: HealthRecord[] = [
  {
    id: 'rec-1',
    title: 'Cardiology Rx — Dr. Mehta',
    category: 'Prescriptions',
    member: 'Parents',
    date: '16 Dec 2026',
    size: '1.2 MB',
    accent: 'primary',
    issuer: 'Dr. Arjun Mehta, MD',
  },
  {
    id: 'rec-2',
    title: 'Post-Op Discharge Summary',
    category: 'Prescriptions',
    member: 'Self',
    date: '04 Dec 2026',
    size: '2.8 MB',
    accent: 'secondary',
    issuer: 'Manipal Hospital, Jaipur',
  },
  {
    id: 'rec-3',
    title: 'Orthopedic Follow-up Rx',
    category: 'Prescriptions',
    member: 'Self',
    date: '21 Nov 2026',
    size: '840 KB',
    accent: 'tertiary',
    issuer: 'Fortis Escorts, Jaipur',
  },
  {
    id: 'rec-4',
    title: 'Full Body Lipid & Thyroid Panel',
    category: 'Lab Reports',
    member: 'Self',
    date: '11 Dec 2026',
    size: '1.6 MB',
    accent: 'secondary',
    issuer: 'ArogyaPulse NABL Diagnostics',
  },
  {
    id: 'rec-5',
    title: 'HbA1c & Cardiac Risk Report',
    category: 'Lab Reports',
    member: 'Parents',
    date: '28 Nov 2026',
    size: '980 KB',
    accent: 'primary',
    issuer: 'ArogyaPulse NABL Diagnostics',
  },
  {
    id: 'rec-6',
    title: 'OPD Diagnostics Invoice #4092',
    category: 'Invoices',
    member: 'Self',
    date: '16 Dec 2026',
    size: '310 KB',
    accent: 'tertiary',
    issuer: 'ArogyaPulse Billing',
  },
  {
    id: 'rec-7',
    title: 'Pharmacy Express Order #AP-7721',
    category: 'Invoices',
    member: 'Parents',
    date: '09 Dec 2026',
    size: '245 KB',
    accent: 'primary',
    issuer: 'ArogyaPulse Pharmacy',
  },
];

export const INITIAL_CLAIMS: InsuranceClaim[] = [
  {
    id: 'CLM-4092',
    title: 'OPD Diagnostics',
    amount: 3450,
    date: '16 Dec 2026',
    step: 2,
    statusLabel: 'In Progress',
  },
  {
    id: 'CLM-3817',
    title: 'Dental Consultation & X-Ray',
    amount: 1850,
    date: '02 Nov 2026',
    step: 3,
    statusLabel: 'Approved',
  },
];

export const NETWORK_HOSPITALS = [
  {
    id: 'hosp-1',
    name: 'Fortis Escorts Hospital',
    area: 'Malviya Nagar, Jaipur',
    distance: '3.4 km',
    preAuth: 'Zero-Wait Cashless',
  },
  {
    id: 'hosp-2',
    name: 'Manipal Hospital',
    area: 'Vidhyadhar Nagar, Jaipur',
    distance: '6.1 km',
    preAuth: 'Express Pre-Auth',
  },
  {
    id: 'hosp-3',
    name: 'Apollo Spectra Hospital',
    area: 'C-Scheme, Jaipur',
    distance: '4.8 km',
    preAuth: 'Zero-Wait Cashless',
  },
  {
    id: 'hosp-4',
    name: 'Narayana Multispeciality',
    area: 'Pratap Nagar, Jaipur',
    distance: '8.2 km',
    preAuth: 'Cashless OPD + IPD',
  },
];

export const COMPARE_PLANS = [
  {
    id: 'plan-optima',
    name: 'Star Health Optima Restore',
    cover: '₹10L Family Floater',
    premium: '₹18,450/yr',
    highlights: '100% automatic restore • ₹15K OPD wallet',
    active: true,
  },
  {
    id: 'plan-hdfc',
    name: 'HDFC ERGO Optima Secure',
    cover: '₹15L Family Floater',
    premium: '₹22,900/yr',
    highlights: '2× Day-1 cover • Zero room rent cap',
    active: false,
  },
  {
    id: 'plan-care',
    name: 'Care Supreme Family',
    cover: '₹10L Family Floater',
    premium: '₹14,680/yr',
    highlights: 'Unlimited automatic recharge • Free checkup',
    active: false,
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Claim #CLM-4092 Under Review',
    body: 'TPA verification is underway for your ₹3,450 OPD Diagnostics claim.',
    time: '12 mins ago',
    unread: true,
    screen: 'insurance',
  },
  {
    id: 'notif-2',
    title: 'Dr. Arjun Mehta Available Now',
    body: 'Online video consultation slot open in 8 minutes.',
    time: '1 hr ago',
    unread: true,
    screen: 'symptom-checker',
  },
  {
    id: 'notif-3',
    title: 'Generic Savings Found in Cart',
    body: 'Switch Atorva Gold 20 to Atorclop 20 and save ₹166 (58%).',
    time: '3 hrs ago',
    unread: false,
    screen: 'pharmacy',
  },
];

export const DEFAULT_TRIAGE_RESULT: TriageResult = {
  urgencyLevel: 'moderate',
  urgencyLabel: 'Consult Doctor Today',
  urgencyMeta: 'Moderate Urgency',
  headline: 'Persistent Fever & Dry Cough (2–3 Days)',
  summary:
    'A 3-day fever with cough warrants a quick physician evaluation to rule out viral or bacterial respiratory infection. Stay hydrated and monitor temperature every 4 hours.',
  nextSteps: [
    'Track temperature every 4 hours and maintain oral fluids.',
    'Rest in a well-ventilated room and avoid cold irritants.',
    'Seek urgent care if breathing feels laboured or fever exceeds 103°F.',
  ],
  recommendedDoctorName: 'Dr. Arjun Mehta, MD',
  recommendedSpecialty: 'General Physician • Available in 8 mins',
  otcSuggestion: 'Hydration & fever relief basics available in Pharmacy.',
  followUpQuestion: 'Have you measured your highest temperature or noticed shortness of breath?',
};

export const formatINR = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString('en-IN')}`;
