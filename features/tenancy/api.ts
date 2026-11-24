import { apiClient } from "@/lib/api/client";
import type { InstituteCapabilities } from "./types";

export function fetchCapabilities(slug: string): Promise<InstituteCapabilities> {
  return apiClient.get(`/institutes/${slug}/capabilities/`);
}
