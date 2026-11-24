"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useInstitute } from "@/features/tenancy/provider";

import { reviewsApi } from "./api";

export function useTargetReviews(targetId: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["reviews", slug, targetId],
    queryFn: () => reviewsApi.list(slug, targetId),
    enabled: targetId > 0,
  });
}

export function useReviewModeration() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["reviews", slug, "moderation"],
    queryFn: () => reviewsApi.moderation(slug, "pending"),
  });
}

export function useModerateReview() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: number; action: "approve" | "reject" }) => reviewsApi.act(slug, args.id, args.action),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reviews", slug, "moderation"] }),
  });
}
