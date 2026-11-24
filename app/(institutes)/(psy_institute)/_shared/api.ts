import { apiClient } from "@/lib/api/client";
import type {
  Appointment,
  AvailabilityException,
  AvailabilityWrite,
  ExceptionWrite,
  LeaveRequest,
  LeaveRequestWrite,
  ClinicalReport,
  ClinicalReportWrite,
  FileAccessRequest,
  MissingReportsPayload,
  PsychometricForm,
  PsychometricResponse,
  SessionNote,
  Therapist,
  TherapistAvailability,
  TherapistPatientDetail,
  TherapistPatientSummary,
  TherapistSessionOffer,
  TherapistFinanceReport,
  TherapistReview,
  PublicTherapistReview,
} from "./types";

export const psyApi = {
  therapists(): Promise<Therapist[]> {
    return apiClient.get("/psy/therapists/");
  },

  cancelAppointment(id: number, reason = ""): Promise<Appointment> {
    return apiClient.post(`/psy/appointments/${id}/cancel/`, { reason });
  },

  submitAppointmentReview(
    id: number,
    data: { rating: number; body?: string },
  ): Promise<TherapistReview> {
    return apiClient.post(`/psy/appointments/${id}/review/`, data);
  },

  therapistPublicReviews(therapistId: number): Promise<PublicTherapistReview[]> {
    return apiClient.get(`/psy/therapists/${therapistId}/reviews/`);
  },

  therapistReviews(): Promise<TherapistReview[]> {
    return apiClient.get("/psy/therapist/reviews/");
  },

  moveAppointment(id: number, newSlotId: number): Promise<Appointment> {
    return apiClient.post(`/psy/appointments/${id}/move/`, {
      new_slot_id: newSlotId,
    });
  },

  regenerateSlots(data: {
    therapist_id: number;
    range_start: string;
    range_end: string;
  }): Promise<{ created: number }> {
    return apiClient.post("/psy/slots/regenerate/", data);
  },

  sessionNotes(): Promise<SessionNote[]> {
    return apiClient.get("/psy/session-notes/");
  },

  createSessionNote(data: {
    appointment: number;
    body: string;
    shared_with_patient?: boolean;
  }): Promise<SessionNote> {
    return apiClient.post("/psy/session-notes/", data);
  },

  updateSessionNote(
    id: number,
    data: Partial<{ body: string; shared_with_patient: boolean }>,
  ): Promise<SessionNote> {
    return apiClient.patch(`/psy/session-notes/${id}/`, data);
  },

  deleteSessionNote(id: number): Promise<void> {
    return apiClient.delete(`/psy/session-notes/${id}/`);
  },

  clinicalReports(): Promise<ClinicalReport[]> {
    return apiClient.get("/psy/clinical-reports/");
  },

  createClinicalReport(data: ClinicalReportWrite): Promise<ClinicalReport> {
    return apiClient.post("/psy/clinical-reports/", data);
  },

  updateClinicalReport(
    id: number,
    data: Partial<Omit<ClinicalReportWrite, "appointment">>,
  ): Promise<ClinicalReport> {
    return apiClient.patch(`/psy/clinical-reports/${id}/`, data);
  },

  missingReports(): Promise<MissingReportsPayload> {
    return apiClient.get("/psy/clinical-reports/missing/");
  },

  fileAccessRequests(params?: { status?: string }): Promise<FileAccessRequest[]> {
    const q = params?.status ? `?status=${encodeURIComponent(params.status)}` : "";
    return apiClient.get(`/psy/file-access-requests/${q}`);
  },

  createFileAccessRequest(data: {
    patient: number;
    reason?: string;
  }): Promise<FileAccessRequest> {
    return apiClient.post("/psy/file-access-requests/", data);
  },

  psychometricForms(): Promise<PsychometricForm[]> {
    return apiClient.get("/psy/psychometric-forms/");
  },

  psychometricForm(slug: string): Promise<PsychometricForm> {
    return apiClient.get(`/psy/psychometric-forms/${slug}/`);
  },

  submitPsychometric(
    slug: string,
    answers: Record<string, unknown>,
    routedTherapistId?: number | null,
  ): Promise<PsychometricResponse> {
    return apiClient.post(`/psy/psychometric-forms/${slug}/submit/`, {
      answers,
      routed_therapist_id: routedTherapistId ?? null,
    });
  },

  psychometricResponses(): Promise<PsychometricResponse[]> {
    return apiClient.get("/psy/psychometric-responses/");
  },

  psychometricResponse(id: number): Promise<PsychometricResponse> {
    return apiClient.get(`/psy/psychometric-responses/${id}/`);
  },

  updatePsychometricResponse(
    id: number,
    data: Partial<{ reviewer_notes: string }>,
  ): Promise<PsychometricResponse> {
    return apiClient.patch(`/psy/psychometric-responses/${id}/`, data);
  },

  // --- Therapist schedule ---

  myAvailability(): Promise<TherapistAvailability[]> {
    return apiClient.get("/psy/therapist/availability/");
  },

  createAvailability(data: AvailabilityWrite): Promise<TherapistAvailability> {
    return apiClient.post("/psy/therapist/availability/", data);
  },

  updateAvailability(
    id: number,
    data: Partial<AvailabilityWrite>,
  ): Promise<TherapistAvailability> {
    return apiClient.patch(`/psy/therapist/availability/${id}/`, data);
  },

  deleteAvailability(id: number): Promise<void> {
    return apiClient.delete(`/psy/therapist/availability/${id}/`);
  },

  myExceptions(): Promise<AvailabilityException[]> {
    return apiClient.get("/psy/therapist/exceptions/");
  },

  createException(data: ExceptionWrite): Promise<AvailabilityException> {
    return apiClient.post("/psy/therapist/exceptions/", data);
  },

  updateException(
    id: number,
    data: Partial<ExceptionWrite>,
  ): Promise<AvailabilityException> {
    return apiClient.patch(`/psy/therapist/exceptions/${id}/`, data);
  },

  deleteException(id: number): Promise<void> {
    return apiClient.delete(`/psy/therapist/exceptions/${id}/`);
  },

  mySessionOffers(): Promise<TherapistSessionOffer[]> {
    return apiClient.get("/psy/therapist/session-offers/");
  },

  createSessionOffer(data: {
    session_type_id: number;
    is_active?: boolean;
  }): Promise<TherapistSessionOffer> {
    return apiClient.post("/psy/therapist/session-offers/", data);
  },

  updateSessionOffer(
    id: number,
    data: Partial<{ is_active: boolean; session_type_id: number }>,
  ): Promise<TherapistSessionOffer> {
    return apiClient.patch(`/psy/therapist/session-offers/${id}/`, data);
  },

  deleteSessionOffer(id: number): Promise<void> {
    return apiClient.delete(`/psy/therapist/session-offers/${id}/`);
  },

  setMeetingLink(id: number, meetingLink: string): Promise<Appointment> {
    return apiClient.post(`/psy/appointments/${id}/set_meeting_link/`, {
      meeting_link: meetingLink,
    });
  },

  myPatients(): Promise<TherapistPatientSummary[]> {
    return apiClient.get("/psy/therapist/patients/");
  },

  myPatient(id: number): Promise<TherapistPatientDetail> {
    return apiClient.get(`/psy/therapist/patients/${id}/`);
  },

  myLeaveRequests(): Promise<LeaveRequest[]> {
    return apiClient.get("/psy/therapist/leave-requests/");
  },

  createLeaveRequest(data: LeaveRequestWrite): Promise<LeaveRequest> {
    return apiClient.post("/psy/therapist/leave-requests/", data);
  },

  cancelLeaveRequest(id: number): Promise<LeaveRequest> {
    return apiClient.post(`/psy/therapist/leave-requests/${id}/cancel/`, {});
  },

  therapistFinance(params?: {
    start_date?: string;
    end_date?: string;
  }): Promise<TherapistFinanceReport> {
    const q = new URLSearchParams();
    if (params?.start_date) q.set("start_date", params.start_date);
    if (params?.end_date) q.set("end_date", params.end_date);
    const qs = q.toString();
    return apiClient.get(`/psy/therapist/finance/${qs ? `?${qs}` : ""}`);
  },

};
