export type ScreenId =
  | 'home'
  | 'pharmacy'
  | 'diagnostics'
  | 'nursing'
  | 'equipment'
  | 'symptom-checker'
  | 'records'
  | 'insurance'
  | 'profile';

export interface MedicineItem {
  id: string;
  name: string;
  composition: string;
  packSize: string;
  rxRequired: boolean;
  price: number;
  mrp: number;
  quantity: number;
  image?: string;
  isGenericActive?: boolean;
  genericOption?: {
    name: string;
    composition: string;
    price: number;
    savingsPercent: number;
  };
  originalOption?: {
    name: string;
    composition: string;
    price: number;
    mrp: number;
  };
}

export interface DiagnosticPanel {
  name: string;
  count: number;
  icon: string;
  colorClass: string;
  details: string;
}

export interface DiagnosticPackage {
  id: string;
  title: string;
  shortTitle: string;
  testCount: number;
  summary: string;
  fastingLabel: string;
  fastingTone: 'warning' | 'error';
  fastingNote: string;
  reportTime: string;
  sampleType: string;
  price: number;
  mrp: number;
  image: string;
  imageAlt: string;
  panels: DiagnosticPanel[];
}

export interface Caregiver {
  id: string;
  name: string;
  role: string;
  experience: string;
  gender: 'Female' | 'Male';
  visitRate: number;
  shift12Rate: number;
  shift24Rate: number;
  specialties: string[];
  verified: boolean;
  image: string;
  imageAlt: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  specs: string;
  shortSpec: string;
  badgeText: string;
  rentMonthly: number;
  rentWeekly: number;
  buyPrice: number;
  deposit: number;
  inStock: boolean;
  image: string;
  imageAlt: string;
}

export type RecordCategory = 'Prescriptions' | 'Lab Reports' | 'Invoices';
export type RecordMember = 'Self' | 'Parents';

export interface HealthRecord {
  id: string;
  title: string;
  category: RecordCategory;
  member: RecordMember;
  date: string;
  size: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  issuer: string;
  fileName?: string;
}

export interface InsuranceClaim {
  id: string;
  title: string;
  amount: number;
  date: string;
  step: 1 | 2 | 3; // 1 = Submitted, 2 = Under Review, 3 = Approved
  statusLabel: string;
}

export interface BookingRecord {
  id: string;
  type: 'Pharmacy' | 'Lab Test' | 'Home Nursing' | 'Equipment' | 'Video Consult';
  title: string;
  subtitle: string;
  amount: number;
  date: string;
  status: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  screen: ScreenId;
}

export interface TriageResult {
  urgencyLevel: 'low' | 'moderate' | 'high';
  urgencyLabel: string;
  urgencyMeta: string;
  headline: string;
  summary: string;
  nextSteps: string[];
  recommendedDoctorName: string;
  recommendedSpecialty: string;
  otcSuggestion: string;
  followUpQuestion: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
