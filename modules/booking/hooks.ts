"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { financeKeys } from "@/features/finance/hooks";
import { useInstitute } from "@/features/tenancy/provider";

import { bookingApi } from "./api";

function key(institute: string, ...parts: unknown[]) {
  return ["booking", institute, ...parts];
}

export function useCreateSessionType() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      name: string;
      modality: string;
      duration_minutes: number;
      price: string;
      buffer_minutes?: number;
    }) => bookingApi.createSessionType(slug, { ...data, is_active: true }),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "session-types") }),
  });
}

export function useSessionTypes() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "session-types"),
    queryFn: () => bookingApi.sessionTypes(slug),
  });
}

export function useTherapistSlots(
  therapistId: number | null,
  params?: { from?: string; to?: string; session_type?: number },
) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "slots", therapistId, params),
    queryFn: () => bookingApi.slots(slug, therapistId!, params),
    enabled: Boolean(therapistId),
  });
}

export function useMyAppointments(params?: { from?: string; to?: string; status?: string }) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "appointments", params),
    queryFn: () => bookingApi.appointments(slug, params),
  });
}

export function useAppointment(id: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "appointment", id),
    queryFn: () => bookingApi.appointment(slug, id),
    enabled: id > 0,
  });
}

export function useBookAppointment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { slotId: number; sessionTypeId: number }) =>
      bookingApi.book(slug, args.slotId, args.sessionTypeId),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "appointments") }),
  });
}

export function useConfirmAppointmentPayment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; paymentRef: string }) =>
      bookingApi.confirm(slug, args.id, args.paymentRef),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: key(slug, "appointments") });
      qc.invalidateQueries({ queryKey: financeKeys.wallet });
    },
  });
}

export function usePayAppointmentGateway() {
  const { slug } = useInstitute();
  return useMutation({
    mutationFn: (id: number) => bookingApi.gateway(slug, id),
    onSuccess: (data) => {
      window.location.href = data.redirect_url;
    },
  });
}

export function useCancelAppointment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; reason?: string }) => bookingApi.cancel(slug, args.id, args.reason),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: key(slug, "appointments") });
      qc.invalidateQueries({ queryKey: financeKeys.wallet });
    },
  });
}

export function useProviders() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "providers"),
    queryFn: () => bookingApi.providers(slug),
  });
}

export function useLeaveRequests() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "leave"),
    queryFn: () => bookingApi.leaveRequests(slug),
  });
}

export function useSubmitLeave() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { starts_on: string; ends_on: string; reason: string }) =>
      bookingApi.submitLeave(slug, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "leave") }),
  });
}

export function useLeaveAction() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; action: string }) => bookingApi.leaveAction(slug, args.id, args.action),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "leave") }),
  });
}

export function useProviderReviews(providerId: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "reviews", providerId),
    queryFn: () => bookingApi.providerReviews(slug, providerId),
    enabled: providerId > 0,
  });
}

export function useMyProviderReviews() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "my-reviews"),
    queryFn: () => bookingApi.myReviews(slug),
  });
}

export function useReviewAppointment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; rating: number; body: string }) =>
      bookingApi.reviewAppointment(slug, args.id, args.rating, args.body),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "appointments") }),
  });
}

export function useRegenerateSlots() {
  const { slug } = useInstitute();
  return useMutation({
    mutationFn: (args: { providerId: number; from: string; to: string }) =>
      bookingApi.regenerate(slug, args.providerId, args.from, args.to),
  });
}

export function useMoveAppointment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; newSlotId: number }) => bookingApi.move(slug, args.id, args.newSlotId),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "appointments") }),
  });
}

export function useSetMeetingLink() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; meetingLink: string }) =>
      bookingApi.setMeetingLink(slug, args.id, args.meetingLink),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "appointments") }),
  });
}

export function useBookOnBehalf() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { slotId: number; sessionTypeId: number; customerId: number; payment: string }) =>
      bookingApi.book(slug, args.slotId, args.sessionTypeId, { customer_id: args.customerId, payment: args.payment }),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "appointments") }),
  });
}

export function useProviderOffers(providerId: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "offers", providerId),
    queryFn: () => bookingApi.offers(slug, providerId),
    enabled: providerId > 0,
  });
}

export function useSaveOffer() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { providerId: number; serviceTypeId: number }) =>
      bookingApi.saveOffer(slug, args.providerId, args.serviceTypeId),
    onSuccess: (_data, args) => qc.invalidateQueries({ queryKey: key(slug, "offers", args.providerId) }),
  });
}

export function useProviderExceptions(providerId: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "exceptions", providerId),
    queryFn: () => bookingApi.exceptions(slug, providerId),
    enabled: providerId > 0,
  });
}

export function useSaveException() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { providerId: number; date: string; reason: string }) =>
      bookingApi.saveException(slug, args.providerId, { date: args.date, is_day_off: true, reason: args.reason }),
    onSuccess: (_data, args) => qc.invalidateQueries({ queryKey: key(slug, "exceptions", args.providerId) }),
  });
}

export function useCompleteAppointment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => bookingApi.complete(slug, id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: key(slug, "appointments") });
      qc.invalidateQueries({ queryKey: key(slug, "appointment", id) });
    },
  });
}
