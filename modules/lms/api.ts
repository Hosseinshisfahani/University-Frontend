import { apiClient } from "@/lib/api/client";

import type { Course, CourseCertificate, CourseResource, CourseSession, CourseWrite, Enrollment } from "./types";

function root(institute: string) {
  return `/institutes/${institute}/lms`;
}

export const lmsApi = {
  courses(institute: string, upcoming = false): Promise<Course[]> {
    return apiClient.get(`${root(institute)}/courses/${upcoming ? "?upcoming=1" : ""}`);
  },
  course(institute: string, slug: string): Promise<Course> {
    return apiClient.get(`${root(institute)}/courses/${slug}/`);
  },
  create(institute: string, data: CourseWrite | FormData): Promise<Course> {
    return apiClient.post(`${root(institute)}/courses/`, data);
  },
  update(institute: string, slug: string, data: Partial<CourseWrite> | FormData): Promise<Course> {
    return apiClient.patch(`${root(institute)}/courses/${slug}/`, data);
  },
  remove(institute: string, slug: string): Promise<void> {
    return apiClient.delete(`${root(institute)}/courses/${slug}/`);
  },
  enroll(institute: string, slug: string): Promise<Enrollment> {
    return apiClient.post(`${root(institute)}/courses/${slug}/enroll/`, {});
  },
  confirm(
    institute: string,
    slug: string,
    enrollmentId: number,
    paymentRef: string,
  ): Promise<Enrollment> {
    return apiClient.post(`${root(institute)}/courses/${slug}/enrollments/${enrollmentId}/confirm/`, {
      payment_ref: paymentRef,
    });
  },
  gateway(
    institute: string,
    slug: string,
    enrollmentId: number,
  ): Promise<{ redirect_url: string; payment_id: string; sandbox: boolean }> {
    return apiClient.post(`${root(institute)}/courses/${slug}/enrollments/${enrollmentId}/gateway/`, {});
  },
  cancel(institute: string, slug: string, enrollmentId: number, reason = ""): Promise<Enrollment> {
    return apiClient.post(`${root(institute)}/courses/${slug}/enrollments/${enrollmentId}/cancel/`, { reason });
  },
  roster(institute: string, slug: string): Promise<Enrollment[]> {
    return apiClient.get(`${root(institute)}/courses/${slug}/roster/`);
  },
  mine(institute: string): Promise<Enrollment[]> {
    return apiClient.get(`${root(institute)}/enrollments/`);
  },
  teaching(institute: string): Promise<Course[]> {
    return apiClient.get(`${root(institute)}/teaching/`);
  },
  sessions(institute: string, slug: string): Promise<CourseSession[]> {
    return apiClient.get(`${root(institute)}/courses/${slug}/sessions/`);
  },
  createSession(institute: string, slug: string, data: Partial<CourseSession>): Promise<CourseSession> {
    return apiClient.post(`${root(institute)}/courses/${slug}/sessions/`, data);
  },
  deleteSession(institute: string, slug: string, id: number): Promise<void> {
    return apiClient.delete(`${root(institute)}/courses/${slug}/sessions/${id}/`);
  },
  resources(institute: string, slug: string): Promise<CourseResource[]> {
    return apiClient.get(`${root(institute)}/courses/${slug}/resources/`);
  },
  createResource(institute: string, slug: string, data: Partial<CourseResource>): Promise<CourseResource> {
    return apiClient.post(`${root(institute)}/courses/${slug}/resources/`, data);
  },
  deleteResource(institute: string, slug: string, id: number): Promise<void> {
    return apiClient.delete(`${root(institute)}/courses/${slug}/resources/${id}/`);
  },
  complete(institute: string, slug: string, sessionId: number): Promise<Course> {
    return apiClient.post(`${root(institute)}/courses/${slug}/sessions/${sessionId}/complete/`, {});
  },
  issueCertificate(institute: string, slug: string): Promise<CourseCertificate> {
    return apiClient.post(`${root(institute)}/courses/${slug}/certificate/issue/`, {});
  },
};
