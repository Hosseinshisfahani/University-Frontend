export type BlogPost = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  cover_image: string | null;
  is_published: boolean;
  published_at: string | null;
  author_name?: string | null;
  author_therapist_id?: number | null;
};

export type BlogPostWrite = {
  title: string;
  slug: string;
  excerpt?: string;
  body: string;
  cover_image?: string | null;
  is_published?: boolean;
  published_at?: string | null;
};

export type BlogPostPage = {
  count: number;
  next: string | null;
  previous: string | null;
  results: BlogPost[];
};

export type NewsSlide = {
  id: number;
  title: string;
  body: string;
  image: string | null;
  link_url: string;
  link_label: string;
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type SitePage = {
  id: number;
  key: string;
  title: string;
  body: string;
  updated_at: string;
};

export type NewsSlideWrite = {
  title: string;
  body?: string;
  image?: string | null;
  link_url?: string;
  link_label?: string;
  sort_order?: number;
  is_published?: boolean;
};
