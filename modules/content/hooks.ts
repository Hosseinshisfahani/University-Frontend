"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useInstitute } from "@/features/tenancy/provider";

import { contentApi } from "./api";
import type { BlogPostWrite, NewsSlideWrite } from "./types";

export function useBlogPosts(page = 1) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["content", slug, "posts", page],
    queryFn: () => contentApi.posts(slug, { page }),
  });
}

export function useBlogPost(slugOrId: string) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["content", slug, "post", slugOrId],
    queryFn: () => contentApi.post(slug, slugOrId),
    enabled: Boolean(slugOrId),
  });
}

export function useCreateBlogPost() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: BlogPostWrite | FormData) => contentApi.createPost(slug, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["content", slug, "posts"] });
    },
  });
}

export function useUpdateBlogPost() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug: string; data: Partial<BlogPostWrite> | FormData }) =>
      contentApi.updatePost(slug, vars.slug, vars.data),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["content", slug, "post", vars.slug] });
      qc.invalidateQueries({ queryKey: ["content", slug, "posts"] });
    },
  });
}

export function useDeleteBlogPost() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (postSlug: string) => contentApi.deletePost(slug, postSlug),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["content", slug, "posts"] });
    },
  });
}

export function useNewsSlides() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["content", slug, "slides"],
    queryFn: () => contentApi.slides(slug),
  });
}

export function useNewsSlide(id: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["content", slug, "slide", id],
    queryFn: () => contentApi.slide(slug, id),
    enabled: id > 0,
  });
}

export function useCreateNewsSlide() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: NewsSlideWrite | FormData) => contentApi.createSlide(slug, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["content", slug, "slides"] });
    },
  });
}

export function useUpdateNewsSlide() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { id: number; data: Partial<NewsSlideWrite> | FormData }) =>
      contentApi.updateSlide(slug, vars.id, vars.data),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["content", slug, "slide", vars.id] });
      qc.invalidateQueries({ queryKey: ["content", slug, "slides"] });
    },
  });
}

export function usePages() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: ["content", slug, "pages"],
    queryFn: () => contentApi.pages(slug),
  });
}

export function useSavePage() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { key: string; title: string; body: string; existing?: string }) =>
      contentApi.savePage(slug, data, data.existing),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content", slug, "pages"] }),
  });
}

export function useDeleteNewsSlide() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => contentApi.deleteSlide(slug, id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["content", slug, "slides"] });
    },
  });
}
