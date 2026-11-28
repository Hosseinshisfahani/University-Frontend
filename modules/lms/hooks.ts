"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { financeKeys } from "@/features/finance/hooks";
import { useInstitute } from "@/features/tenancy/provider";

import { lmsApi } from "./api";
import type { CourseResource, CourseSession, CourseWrite } from "./types";

function key(institute: string, ...parts: unknown[]) {
  return ["lms", institute, ...parts];
}

export function useWorkshops(upcoming = false) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "courses", upcoming),
    queryFn: () => lmsApi.courses(slug, upcoming),
  });
}

export function useWorkshop(courseSlug: string) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "course", courseSlug),
    queryFn: () => lmsApi.course(slug, courseSlug),
    enabled: Boolean(courseSlug),
  });
}

export function useMyWorkshopEnrollments() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "enrollments"),
    queryFn: () => lmsApi.mine(slug),
  });
}

export function useTherapistWorkshops() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "teaching"),
    queryFn: () => lmsApi.teaching(slug),
  });
}

export function useWorkshopRoster(courseSlug: string) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "roster", courseSlug),
    queryFn: () => lmsApi.roster(slug, courseSlug),
    enabled: Boolean(courseSlug),
  });
}

export function useEnrollWorkshop() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (courseSlug: string) => lmsApi.enroll(slug, courseSlug),
    onSuccess: (_data, courseSlug) => {
      qc.invalidateQueries({ queryKey: key(slug, "course", courseSlug) });
      qc.invalidateQueries({ queryKey: key(slug, "courses") });
      qc.invalidateQueries({ queryKey: key(slug, "enrollments") });
    },
  });
}

export function useConfirmWorkshopEnrollment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug: string; enrollmentId: number; paymentRef: string }) =>
      lmsApi.confirm(slug, vars.slug, vars.enrollmentId, vars.paymentRef),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: key(slug, "course", vars.slug) });
      qc.invalidateQueries({ queryKey: key(slug, "enrollments") });
      qc.invalidateQueries({ queryKey: financeKeys.wallet });
    },
  });
}

export function usePayCourseGateway() {
  const { slug } = useInstitute();
  return useMutation({
    mutationFn: (vars: { slug: string; enrollmentId: number }) =>
      lmsApi.gateway(slug, vars.slug, vars.enrollmentId),
    onSuccess: (data) => {
      window.location.href = data.redirect_url;
    },
  });
}

export function useCancelWorkshopEnrollment() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug: string; enrollmentId: number; reason?: string }) =>
      lmsApi.cancel(slug, vars.slug, vars.enrollmentId, vars.reason ?? ""),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: key(slug, "course", vars.slug) });
      qc.invalidateQueries({ queryKey: key(slug, "roster", vars.slug) });
      qc.invalidateQueries({ queryKey: key(slug, "enrollments") });
      qc.invalidateQueries({ queryKey: key(slug, "courses") });
      qc.invalidateQueries({ queryKey: financeKeys.wallet });
    },
  });
}

export function useCreateWorkshop() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CourseWrite | FormData) => lmsApi.create(slug, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "courses") }),
  });
}

export function useUpdateWorkshop() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug: string; data: Partial<CourseWrite> | FormData }) =>
      lmsApi.update(slug, vars.slug, vars.data),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: key(slug, "course", vars.slug) });
      qc.invalidateQueries({ queryKey: key(slug, "courses") });
    },
  });
}

export function useDeleteWorkshop() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (courseSlug: string) => lmsApi.remove(slug, courseSlug),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "courses") }),
  });
}

export function useWorkshopSessionsAdmin(courseSlug: string) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "sessions", courseSlug),
    queryFn: () => lmsApi.sessions(slug, courseSlug),
    enabled: Boolean(courseSlug),
  });
}

export function useWorkshopResourcesAdmin(courseSlug: string) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "resources", courseSlug),
    queryFn: () => lmsApi.resources(slug, courseSlug),
    enabled: Boolean(courseSlug),
  });
}

export function useCompleteWorkshopSession() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug: string; sessionId: number }) => lmsApi.complete(slug, vars.slug, vars.sessionId),
    onSuccess: (data) => {
      qc.setQueryData(key(slug, "course", data.slug), data);
      qc.invalidateQueries({ queryKey: key(slug, "course", data.slug) });
    },
  });
}

export function useIssueWorkshopCertificate() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (courseSlug: string) => lmsApi.issueCertificate(slug, courseSlug),
    onSuccess: (_data, courseSlug) => {
      qc.invalidateQueries({ queryKey: key(slug, "course", courseSlug) });
    },
  });
}

export function useCreateCourseSession() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug: string; data: Partial<CourseSession> }) =>
      lmsApi.createSession(slug, vars.slug, vars.data),
    onSuccess: (_data, vars) => qc.invalidateQueries({ queryKey: key(slug, "sessions", vars.slug) }),
  });
}

export function useCreateCourseResource() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug: string; data: Partial<CourseResource> }) =>
      lmsApi.createResource(slug, vars.slug, vars.data),
    onSuccess: (_data, vars) => qc.invalidateQueries({ queryKey: key(slug, "resources", vars.slug) }),
  });
}

export const lmsKeys = { course: (institute: string, courseSlug: string) => key(institute, "course", courseSlug) };
