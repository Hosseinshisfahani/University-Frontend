import { apiClient } from "@/lib/api/client";

import type {
  BlogPost,
  BlogPostPage,
  BlogPostWrite,
  NewsSlide,
  NewsSlideWrite,
  SitePage,
} from "./types";

function root(institute: string) {
  return `/institutes/${institute}/content`;
}

export const contentApi = {
  posts(institute: string, params?: { page?: number }): Promise<BlogPostPage> {
    const q = new URLSearchParams();
    if (params?.page) q.set("page", String(params.page));
    const qs = q.toString();
    return apiClient.get(`${root(institute)}/posts/${qs ? `?${qs}` : ""}`);
  },

  post(institute: string, slug: string): Promise<BlogPost> {
    return apiClient.get(`${root(institute)}/posts/${slug}/`);
  },

  createPost(institute: string, data: BlogPostWrite | FormData): Promise<BlogPost> {
    return apiClient.post(`${root(institute)}/posts/`, data);
  },

  updatePost(
    institute: string,
    slug: string,
    data: Partial<BlogPostWrite> | FormData,
  ): Promise<BlogPost> {
    return apiClient.patch(`${root(institute)}/posts/${slug}/`, data);
  },

  deletePost(institute: string, slug: string): Promise<void> {
    return apiClient.delete(`${root(institute)}/posts/${slug}/`);
  },

  slides(institute: string): Promise<NewsSlide[]> {
    return apiClient.get(`${root(institute)}/slides/`);
  },

  slide(institute: string, id: number): Promise<NewsSlide> {
    return apiClient.get(`${root(institute)}/slides/${id}/`);
  },

  createSlide(institute: string, data: NewsSlideWrite | FormData): Promise<NewsSlide> {
    return apiClient.post(`${root(institute)}/slides/`, data);
  },

  updateSlide(
    institute: string,
    id: number,
    data: Partial<NewsSlideWrite> | FormData,
  ): Promise<NewsSlide> {
    return apiClient.patch(`${root(institute)}/slides/${id}/`, data);
  },

  deleteSlide(institute: string, id: number): Promise<void> {
    return apiClient.delete(`${root(institute)}/slides/${id}/`);
  },

  pages(institute: string): Promise<SitePage[]> {
    return apiClient.get(`${root(institute)}/pages/`);
  },

  savePage(institute: string, data: { key: string; title: string; body: string }, existing?: string): Promise<SitePage> {
    if (existing) return apiClient.patch(`${root(institute)}/pages/${existing}/`, data);
    return apiClient.post(`${root(institute)}/pages/`, data);
  },
};
