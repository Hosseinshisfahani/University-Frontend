import { apiClient } from "@/lib/api/client";

export type FormRecord = {
  id: number;
  title: string;
  slug: string;
  description: string;
  schema: { fields?: Array<{ id: string; label: string; type?: string; required?: boolean; options?: string[] }>; scoring?: { mode: string; fields?: string[] } };
  version: number;
  is_published: boolean;
};

function root(institute: string) {
  return `/institutes/${institute}`;
}

export const formsApi = {
  list(institute: string): Promise<FormRecord[]> {
    return apiClient.get(`${root(institute)}/forms/`);
  },
  one(institute: string, slug: string): Promise<FormRecord> {
    return apiClient.get(`${root(institute)}/forms/${slug}/`);
  },
  create(institute: string, data: Partial<FormRecord>): Promise<FormRecord> {
    return apiClient.post(`${root(institute)}/forms/`, data);
  },
  update(institute: string, slug: string, data: Partial<FormRecord>): Promise<FormRecord> {
    return apiClient.patch(`${root(institute)}/forms/${slug}/`, data);
  },
  submit(institute: string, slug: string, answers: Record<string, unknown>): Promise<unknown> {
    return apiClient.post(`${root(institute)}/forms/${slug}/submit/`, { answers });
  },
  responses(institute: string): Promise<FormResponse[]> {
    return apiClient.get(`${root(institute)}/responses/`);
  },
};

export type FormResponse = {
  id: number;
  form: number;
  form_version: number;
  answers: Record<string, unknown>;
  status: string;
  score: string | number | null;
  submitted_at: string;
};
