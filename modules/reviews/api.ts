import { apiClient } from "@/lib/api/client";

export type ReviewRecord = {
  id: number;
  rating: number;
  body: string;
  text_status: string;
  author_name: string;
  admin_note: string;
  created_at: string;
};

function root(institute: string) {
  return `/institutes/${institute}/reviews`;
}

export const reviewsApi = {
  list(institute: string, targetId: number): Promise<ReviewRecord[]> {
    return apiClient.get(`${root(institute)}/?target=provider&target_id=${targetId}`);
  },
  moderation(institute: string, status?: string): Promise<ReviewRecord[]> {
    const query = status ? `?status=${status}` : "";
    return apiClient.get(`${root(institute)}/moderation/${query}`);
  },
  act(institute: string, id: number, action: "approve" | "reject"): Promise<ReviewRecord> {
    return apiClient.post(`${root(institute)}/moderation/${id}/${action}/`, {});
  },
};
