export type CourseCertificate = {
  id: number;
  certificate_code: string;
  issued_at: string;
  file: string | null;
};

export type CourseResource = {
  id: number;
  sort_order: number;
  title: string;
  kind: string;
  has_file: boolean;
  file_url: string | null;
  is_locked: boolean;
  session_id: number | null;
  session?: number | null;
};

export type CourseSession = {
  id: number;
  sort_order: number;
  title: string;
  summary: string;
  starts_at: string | null;
  ends_at: string | null;
  has_meeting: boolean;
  has_recording: boolean;
  meeting_url: string | null;
  recording_url: string | null;
  is_locked: boolean;
  completed: boolean;
  resources: CourseResource[];
};

export type Course = {
  id: number;
  title: string;
  slug: string;
  description: string;
  body_md?: string;
  instructor_user_id: number | null;
  instructor_id: number | null;
  instructor_name: string | null;
  capacity: number;
  price: string;
  starts_at: string | null;
  ends_at: string | null;
  banner_image: string;
  recording_url: string;
  is_published: boolean;
  certificate_enabled: boolean;
  seats_taken: number;
  seats_remaining: number;
  is_full: boolean;
  viewer_has_access?: boolean;
  progress_percent?: number | null;
  certificate?: CourseCertificate | null;
  sessions?: CourseSession[];
  resources?: CourseResource[];
};

export type CourseWrite = {
  title: string;
  slug: string;
  description?: string;
  body_md?: string;
  instructor_user_id?: number | null;
  instructor_id?: number | null;
  capacity: number;
  price: string | number;
  starts_at?: string | null;
  ends_at?: string | null;
  banner_image?: string | null;
  recording_url?: string;
  is_published?: boolean;
  certificate_enabled?: boolean;
};

export type Enrollment = {
  id: number;
  course: number;
  course_title: string;
  course_slug: string;
  course_starts_at: string | null;
  course_ends_at: string | null;
  course_banner_image: string;
  user_id: number;
  user_name: string;
  workshop?: number;
  workshop_title?: string;
  workshop_slug?: string;
  workshop_starts_at?: string | null;
  workshop_ends_at?: string | null;
  workshop_banner_image?: string;
  instructor_name: string | null;
  patient?: number;
  patient_name?: string;
  patient_phone?: string;
  status: string;
  price_snapshot: string;
  hold_expires_at: string | null;
  payment_ref: string;
  enrolled_at: string;
};
