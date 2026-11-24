"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { psyApi } from "./api";
import type { AvailabilityWrite, ExceptionWrite, LeaveRequestWrite, ClinicalReportWrite } from "./types";

export const psyKeys = {
  therapists: ["psy", "therapists"] as const,
  sessionTypes: ["psy", "session-types"] as const,
  slots: (therapistId: number, from?: string, to?: string, st?: number) =>
    ["psy", "slots", therapistId, from, to, st] as const,
  appointments: ["psy", "appointments"] as const,
  appointment: (id: number) => ["psy", "appointments", id] as const,
  notes: ["psy", "notes"] as const,
  clinicalReports: ["psy", "clinical-reports"] as const,
  missingReports: ["psy", "clinical-reports", "missing"] as const,
  fileAccessRequests: ["psy", "file-access-requests"] as const,
  forms: ["psy", "forms"] as const,
  form: (slug: string) => ["psy", "forms", slug] as const,
  responses: ["psy", "responses"] as const,
  response: (id: number) => ["psy", "responses", id] as const,
  availability: ["psy", "therapist", "availability"] as const,
  exceptions: ["psy", "therapist", "exceptions"] as const,
  offers: ["psy", "therapist", "offers"] as const,
  leaveRequests: ["psy", "therapist", "leave-requests"] as const,
  patients: ["psy", "therapist", "patients"] as const,
  patient: (id: number) => ["psy", "therapist", "patients", id] as const,
  workshops: (upcoming?: boolean) => ["psy", "workshops", upcoming] as const,
  workshop: (slug: string) => ["psy", "workshops", slug] as const,
  myWorkshopEnrollments: ["psy", "workshop-enrollments"] as const,
  therapistWorkshops: ["psy", "therapist", "workshops"] as const,
  therapistFinance: (start?: string, end?: string) =>
    ["psy", "therapist", "finance", start, end] as const,
  workshopRoster: (slug: string) => ["psy", "workshops", slug, "roster"] as const,
  blogPosts: (page?: number) => ["psy", "blog", page ?? 1] as const,
  blogPost: (slug: string) => ["psy", "blog", "detail", slug] as const,
  newsSlides: ["psy", "news"] as const,
  newsSlide: (id: number) => ["psy", "news", id] as const,
  therapistPublicReviews: (id: number) =>
    ["psy", "therapists", id, "reviews"] as const,
  therapistReviews: ["psy", "therapist", "reviews"] as const,
  shopCategories: ["psy", "shop", "categories"] as const,
  shopProducts: (params: Record<string, unknown>) =>
    ["psy", "shop", "products", params] as const,
  shopProduct: (slug: string) => ["psy", "shop", "products", slug] as const,
  cart: ["psy", "shop", "cart"] as const,
  shopOrders: ["psy", "shop", "orders"] as const,
  shopOrder: (id: number) => ["psy", "shop", "orders", id] as const,
};

export function useTherapists() {
  return useQuery({ queryKey: psyKeys.therapists, queryFn: () => psyApi.therapists() });
}


export function useSubmitAppointmentReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; rating: number; body?: string }) =>
      psyApi.submitAppointmentReview(args.id, {
        rating: args.rating,
        body: args.body,
      }),
    onSuccess: (_data, args) => {
      qc.invalidateQueries({ queryKey: psyKeys.appointments });
      qc.invalidateQueries({ queryKey: psyKeys.appointment(args.id) });
      qc.invalidateQueries({ queryKey: psyKeys.therapists });
    },
  });
}

export function useTherapistPublicReviews(therapistId: number) {
  return useQuery({
    queryKey: psyKeys.therapistPublicReviews(therapistId),
    queryFn: () => psyApi.therapistPublicReviews(therapistId),
    enabled: therapistId > 0,
  });
}

export function useTherapistReviews() {
  return useQuery({
    queryKey: psyKeys.therapistReviews,
    queryFn: () => psyApi.therapistReviews(),
  });
}

export function useSharedNotes() {
  return useQuery({
    queryKey: psyKeys.notes,
    queryFn: () => psyApi.sessionNotes(),
  });
}

export function useSessionNotes() {
  return useQuery({
    queryKey: psyKeys.notes,
    queryFn: () => psyApi.sessionNotes(),
  });
}

export function useCreateSessionNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      appointment: number;
      body: string;
      shared_with_patient?: boolean;
    }) => psyApi.createSessionNote(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.notes });
    },
  });
}

export function useUpdateSessionNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: number;
      data: Partial<{ body: string; shared_with_patient: boolean }>;
    }) => psyApi.updateSessionNote(args.id, args.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.notes });
    },
  });
}

export function useDeleteSessionNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => psyApi.deleteSessionNote(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.notes });
    },
  });
}

export function useMissingReports() {
  return useQuery({
    queryKey: psyKeys.missingReports,
    queryFn: () => psyApi.missingReports(),
    staleTime: 15_000,
    refetchInterval: 60_000,
  });
}

export function useCreateClinicalReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ClinicalReportWrite) => psyApi.createClinicalReport(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.missingReports });
      qc.invalidateQueries({ queryKey: psyKeys.clinicalReports });
      qc.invalidateQueries({ queryKey: psyKeys.patients });
    },
  });
}

export function useUpdateClinicalReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: number;
      data: Partial<Omit<ClinicalReportWrite, "appointment">>;
    }) => psyApi.updateClinicalReport(args.id, args.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.clinicalReports });
      qc.invalidateQueries({ queryKey: psyKeys.patients });
    },
  });
}

export function useMyFileAccessRequests() {
  return useQuery({
    queryKey: psyKeys.fileAccessRequests,
    queryFn: () => psyApi.fileAccessRequests(),
  });
}

export function useCreateFileAccessRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { patient: number; reason?: string }) =>
      psyApi.createFileAccessRequest(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.fileAccessRequests });
      qc.invalidateQueries({ queryKey: psyKeys.patients });
    },
  });
}

export function usePsychometricForms() {
  return useQuery({
    queryKey: psyKeys.forms,
    queryFn: () => psyApi.psychometricForms(),
  });
}

export function usePsychometricForm(slug: string) {
  return useQuery({
    queryKey: psyKeys.form(slug),
    queryFn: () => psyApi.psychometricForm(slug),
    enabled: Boolean(slug),
  });
}

export function useSubmitPsychometric(slug: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      answers: Record<string, unknown>;
      routedTherapistId?: number | null;
    }) => psyApi.submitPsychometric(slug, args.answers, args.routedTherapistId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.responses });
    },
  });
}

export function useMyPsychometricResponses() {
  return useQuery({
    queryKey: psyKeys.responses,
    queryFn: () => psyApi.psychometricResponses(),
  });
}

export function useRoutedPsychometricResponses() {
  return useQuery({
    queryKey: psyKeys.responses,
    queryFn: () => psyApi.psychometricResponses(),
  });
}

export function usePsychometricResponse(id: number) {
  return useQuery({
    queryKey: psyKeys.response(id),
    queryFn: () => psyApi.psychometricResponse(id),
    enabled: id > 0,
  });
}

export function useUpdatePsychometricResponse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; reviewer_notes: string }) =>
      psyApi.updatePsychometricResponse(args.id, {
        reviewer_notes: args.reviewer_notes,
      }),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: psyKeys.responses });
      qc.invalidateQueries({ queryKey: psyKeys.response(vars.id) });
    },
  });
}

// --- Therapist schedule ---

export function useMyAvailability() {
  return useQuery({
    queryKey: psyKeys.availability,
    queryFn: () => psyApi.myAvailability(),
  });
}

export function useCreateAvailability() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: AvailabilityWrite) => psyApi.createAvailability(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.availability });
    },
  });
}

export function useUpdateAvailability() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; data: Partial<AvailabilityWrite> }) =>
      psyApi.updateAvailability(args.id, args.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.availability });
    },
  });
}

export function useDeleteAvailability() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => psyApi.deleteAvailability(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.availability });
    },
  });
}

export function useMyExceptions() {
  return useQuery({
    queryKey: psyKeys.exceptions,
    queryFn: () => psyApi.myExceptions(),
  });
}

export function useCreateException() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ExceptionWrite) => psyApi.createException(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.exceptions });
    },
  });
}

export function useUpdateException() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; data: Partial<ExceptionWrite> }) =>
      psyApi.updateException(args.id, args.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.exceptions });
    },
  });
}

export function useDeleteException() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => psyApi.deleteException(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.exceptions });
    },
  });
}

export function useMySessionOffers() {
  return useQuery({
    queryKey: psyKeys.offers,
    queryFn: () => psyApi.mySessionOffers(),
  });
}

export function useCreateSessionOffer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { session_type_id: number; is_active?: boolean }) =>
      psyApi.createSessionOffer(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.offers });
    },
  });
}

export function useUpdateSessionOffer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; is_active: boolean }) =>
      psyApi.updateSessionOffer(args.id, { is_active: args.is_active }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.offers });
    },
  });
}

export function useDeleteSessionOffer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => psyApi.deleteSessionOffer(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.offers });
    },
  });
}

export function useSetMeetingLink() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; meetingLink: string }) =>
      psyApi.setMeetingLink(args.id, args.meetingLink),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: psyKeys.appointments });
      qc.invalidateQueries({ queryKey: psyKeys.appointment(vars.id) });
    },
  });
}

export function useMyLeaveRequests() {
  return useQuery({
    queryKey: psyKeys.leaveRequests,
    queryFn: () => psyApi.myLeaveRequests(),
  });
}

export function useCreateLeaveRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: LeaveRequestWrite) => psyApi.createLeaveRequest(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.leaveRequests });
    },
  });
}

export function useCancelLeaveRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => psyApi.cancelLeaveRequest(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: psyKeys.leaveRequests });
    },
  });
}

export function useMyPatients() {
  return useQuery({
    queryKey: psyKeys.patients,
    queryFn: () => psyApi.myPatients(),
  });
}

export function useMyPatient(id: number) {
  return useQuery({
    queryKey: psyKeys.patient(id),
    queryFn: () => psyApi.myPatient(id),
    enabled: id > 0,
  });
}

export function useTherapistFinance(start?: string, end?: string) {
  return useQuery({
    queryKey: psyKeys.therapistFinance(start, end),
    queryFn: () => psyApi.therapistFinance({ start_date: start, end_date: end }),
  });
}

