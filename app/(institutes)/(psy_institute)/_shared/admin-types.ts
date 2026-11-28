import type {
  Appointment,
  ClinicalReport,
  PsychometricResponse,
  Therapist,
  TherapistSessionOffer,
} from "./types";

export type Paginated<T> = {
  count: number;
  page: number;
  page_size: number;
  results: T[];
};

export type AdminOverview = {
  upcoming_confirmed_count: number;
  canceled_this_week: number;
  patients_count: number;
  therapists_active_count: number;
  pending_reviews_count: number;
  revenue_7d: string;
  capture_7d: string;
  refund_7d: string;
  recent_appointments: Appointment[];
};

export type AdminPatientSummary = {
  id: number;
  username: string;
  display_name: string;
  email: string;
  phone: string;
  national_id: string;
  appointments_count: number;
  last_appointment_at: string | null;
  last_appointment_status: string | null;
};

export type AdminPatientDetail = AdminPatientSummary & {
  first_name: string;
  last_name: string;
  birth_date: string | null;
  recent_appointments: Appointment[];
  recent_responses: PsychometricResponse[];
  clinical_reports: ClinicalReport[];
};

export type AdminTherapistSummary = Therapist & {
  username: string;
  email: string;
  appointments_count: number;
  open_slots_14d: number;
};

export type AdminTherapistDetail = AdminTherapistSummary & {
  availability_count: number;
  offers: TherapistSessionOffer[];
  recent_appointments: Appointment[];
};

export type FinanceSummary = {
  from: string;
  to: string;
  gateway_succeeded_total: string;
  gateway_succeeded_count: number;
  appointment_capture_total: string;
  appointment_capture_count: number;
  refund_total: string;
  refund_count: number;
  shop_purchase_total: string;
  shop_purchase_count: number;
  net_appointment_revenue: string;
  topups?: { total: string; count: number };
  net?: string;
  gateway_checkout?: Record<string, { total: string; count: number }>;
};

export type FinanceLedgerRow = {
  id: number;
  username: string;
  wallet_id: number;
  direction: string;
  amount: string;
  entry_type: string;
  reference: string;
  description: string;
  created_at: string;
};

export type FinancePaymentRow = {
  id: number;
  username: string;
  amount: string;
  status: string;
  provider: string;
  provider_ref: string;
  purpose: string;
  created_at: string;
};

export type FinanceRevenueRow = {
  id: number;
  username: string;
  entry_type: string;
  direction: string;
  amount: string;
  reference: string;
  appointment_id: number | null;
  created_at: string;
};

export type SmsRecipient = {
  id: number;
  username: string;
  display_name: string;
  phone: string;
  role: "patient" | "therapist" | "";
};

export type SmsMessageRow = {
  id: number;
  phone: string;
  purpose: string;
  status: string;
  body: string;
  user: number | null;
  created_at: string;
};

export type SmsSendResult = {
  sent: number;
  skipped: number;
};

export type AppointmentListFilters = {
  page?: number;
  page_size?: number;
  therapist?: number;
  patient?: number;
  status?: string;
  from?: string;
  to?: string;
};
