export type Appointment = {
  id: number;
  slot: number;
  patient: number;
  patient_name: string;
  therapist: number;
  therapist_name: string;
  session_type: number;
  session_type_name: string;
  session_type_modality: string;
  starts_at: string;
  ends_at: string;
  status: string;
  price_snapshot: string;
  payment_ref: string;
  canceled_at: string | null;
  cancellation_reason: string;
  refund_policy_applied: string;
  meeting_link: string;
  created_at: string;
  provider?: number;
  provider_name?: string;
  customer?: number;
  customer_name?: string;
  service_type?: number;
  service_type_name?: string;
  service_type_modality?: string;
};

export type AppointmentSlot = {
  id: number;
  therapist: {
    id: number;
    display_name: string;
    bio: string;
    specialties: string[];
    is_accepting_patients: boolean;
    is_active: boolean;
  };
  session_type: {
    id: number;
    name: string;
    slug: string;
    modality: string;
    duration_minutes: number;
    price: string;
    buffer_minutes: number;
    is_active: boolean;
  } | null;
  starts_at: string;
  ends_at: string;
  status: string;
  hold_expires_at: string | null;
};

export type SessionType = {
  id: number;
  name: string;
  slug: string;
  modality: string;
  duration_minutes: number;
  price: string;
  buffer_minutes: number;
  is_active: boolean;
};
