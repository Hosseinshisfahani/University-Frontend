import { apiClient } from "@/lib/api/client";

import type { Appointment, AppointmentSlot, SessionType } from "./types";

function root(institute: string) {
  return `/institutes/${institute}/booking`;
}

export const bookingApi = {
  sessionTypes(institute: string): Promise<SessionType[]> {
    return apiClient.get(`${root(institute)}/session-types/`);
  },
  createSessionType(institute: string, data: Record<string, unknown>): Promise<SessionType> {
    return apiClient.post(`${root(institute)}/session-types/`, data);
  },
  slots(
    institute: string,
    therapistId: number,
    params?: { from?: string; to?: string; session_type?: number },
  ): Promise<AppointmentSlot[]> {
    const q = new URLSearchParams();
    if (params?.from) q.set("from", params.from);
    if (params?.to) q.set("to", params.to);
    if (params?.session_type) q.set("session_type", String(params.session_type));
    const qs = q.toString();
    return apiClient.get(
      `${root(institute)}/therapists/${therapistId}/slots/${qs ? `?${qs}` : ""}`,
    );
  },
  appointments(
    institute: string,
    params?: { from?: string; to?: string; status?: string; provider?: number },
  ): Promise<Appointment[]> {
    const q = new URLSearchParams();
    if (params?.from) q.set("from", params.from);
    if (params?.to) q.set("to", params.to);
    if (params?.status) q.set("status", params.status);
    if (params?.provider) q.set("provider", String(params.provider));
    const qs = q.toString();
    return apiClient.get(`${root(institute)}/appointments/${qs ? `?${qs}` : ""}`);
  },
  appointment(institute: string, id: number): Promise<Appointment> {
    return apiClient.get(`${root(institute)}/appointments/${id}/`);
  },
  book(
    institute: string,
    slotId: number,
    sessionTypeId: number,
    extra?: { customer_id?: number; payment?: string },
  ): Promise<Appointment> {
    return apiClient.post(`${root(institute)}/appointments/`, {
      slot_id: slotId,
      session_type_id: sessionTypeId,
      ...extra,
    });
  },
  confirm(institute: string, id: number, paymentRef: string): Promise<Appointment> {
    return apiClient.post(`${root(institute)}/appointments/${id}/confirm_payment/`, {
      payment_ref: paymentRef,
    });
  },
  gateway(institute: string, id: number): Promise<{ redirect_url: string; payment_id: string; sandbox: boolean }> {
    return apiClient.post(`${root(institute)}/appointments/${id}/pay_gateway/`, {});
  },
  cancel(institute: string, id: number, reason = ""): Promise<Appointment> {
    return apiClient.post(`${root(institute)}/appointments/${id}/cancel/`, { reason });
  },
  complete(institute: string, id: number): Promise<Appointment> {
    return apiClient.post(`${root(institute)}/appointments/${id}/complete/`, {});
  },
  move(institute: string, id: number, newSlotId: number): Promise<Appointment> {
    return apiClient.post(`${root(institute)}/appointments/${id}/move/`, { new_slot_id: newSlotId });
  },
  setMeetingLink(institute: string, id: number, meetingLink: string): Promise<Appointment> {
    return apiClient.post(`${root(institute)}/appointments/${id}/set_meeting_link/`, { meeting_link: meetingLink });
  },
  providers(institute: string): Promise<Provider[]> {
    return apiClient.get(`${root(institute)}/providers/`);
  },
  leaveRequests(institute: string): Promise<LeaveRequest[]> {
    return apiClient.get(`${root(institute)}/leave-requests/`);
  },
  submitLeave(institute: string, data: Record<string, unknown>): Promise<LeaveRequest> {
    return apiClient.post(`${root(institute)}/leave-requests/`, data);
  },
  leaveAction(institute: string, id: number, action: string, adminNote = ""): Promise<LeaveRequest> {
    return apiClient.post(`${root(institute)}/leave-requests/${id}/${action}/`, { admin_note: adminNote });
  },
  providerReviews(institute: string, id: number): Promise<ReviewRow[]> {
    return apiClient.get(`${root(institute)}/providers/${id}/reviews/`);
  },
  myReviews(institute: string): Promise<ReviewRow[]> {
    return apiClient.get(`${root(institute)}/providers/me/reviews/`);
  },
  reviewAppointment(institute: string, id: number, rating: number, body: string): Promise<ReviewRow> {
    return apiClient.post(`${root(institute)}/appointments/${id}/review/`, { rating, body });
  },
  availability(institute: string, providerId: number): Promise<AvailabilityRow[]> {
    return apiClient.get(`${root(institute)}/providers/${providerId}/availability/`);
  },
  saveAvailability(institute: string, providerId: number, data: Record<string, unknown>): Promise<AvailabilityRow> {
    return apiClient.post(`${root(institute)}/providers/${providerId}/availability/`, data);
  },
  regenerate(institute: string, providerId: number, rangeStart: string, rangeEnd: string): Promise<{ created: number }> {
    return apiClient.post(`${root(institute)}/slots/regenerate/`, {
      provider_id: providerId,
      range_start: rangeStart,
      range_end: rangeEnd,
    });
  },
  offers(institute: string, providerId: number): Promise<OfferRow[]> {
    return apiClient.get(`${root(institute)}/providers/${providerId}/offers/`);
  },
  saveOffer(institute: string, providerId: number, serviceTypeId: number): Promise<OfferRow> {
    return apiClient.post(`${root(institute)}/providers/${providerId}/offers/`, { service_type_id: serviceTypeId });
  },
  deleteOffer(institute: string, providerId: number, id: number): Promise<void> {
    return apiClient.delete(`${root(institute)}/providers/${providerId}/offers/${id}/`);
  },
  exceptions(institute: string, providerId: number): Promise<ExceptionRow[]> {
    return apiClient.get(`${root(institute)}/providers/${providerId}/exceptions/`);
  },
  saveException(institute: string, providerId: number, data: { date: string; is_day_off: boolean; reason?: string }): Promise<ExceptionRow> {
    return apiClient.post(`${root(institute)}/providers/${providerId}/exceptions/`, data);
  },
  deleteException(institute: string, providerId: number, id: number): Promise<void> {
    return apiClient.delete(`${root(institute)}/providers/${providerId}/exceptions/${id}/`);
  },
};

export type Provider = {
  id: number;
  display_name: string;
  is_active: boolean;
  is_accepting: boolean;
  rating_avg: number | null;
  rating_count: number;
};

export type LeaveRequest = {
  id: number;
  provider: number;
  provider_name: string;
  starts_on: string;
  ends_on: string;
  reason: string;
  status: string;
  admin_note: string;
};

export type ReviewRow = { id: number; rating: number; body: string; text_status: string; author_name: string };
export type AvailabilityRow = { id: number; weekday: number; start_time: string; end_time: string; valid_from: string };
export type OfferRow = { id: number; is_active: boolean; service_type: { id: number; name: string } };
export type ExceptionRow = { id: number; date: string; is_day_off: boolean; reason: string };
