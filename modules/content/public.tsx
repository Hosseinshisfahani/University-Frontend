"use client";

import Link from "next/link";

import { useInstituteHref } from "@/features/tenancy/provider";

import { useBlogPost, useBlogPosts, useNewsSlides } from "./hooks";

export function NewsStrip() {
  const { data } = useNewsSlides();
  const slides = (data ?? []).filter((item) => item.is_published);
  if (!slides.length) return null;
  return (
    <ul className="mb-6 space-y-2">
      {slides.map((slide) => (
        <li key={slide.id} className="rounded-lg border px-4 py-3 text-sm">
          <strong>{slide.title}</strong>
          <p>{slide.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function BlogList() {
  const href = useInstituteHref();
  const { data, isLoading } = useBlogPosts();
  const posts = data?.results ?? [];
  return (
    <section className="mt-8 space-y-4">
      <NewsStrip />
      <h2 className="text-xl font-semibold">نوشته‌ها</h2>
      {isLoading ? <p className="text-sm opacity-60">در حال بارگذاری…</p> : null}
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.id} className="rounded-lg border px-4 py-3">
            <Link href={href(`/blog/${post.slug}`)} className="font-medium">
              {post.title}
            </Link>
            <p className="text-sm opacity-70">{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlogDetail({ slug }: { slug: string }) {
  const { data, isLoading } = useBlogPost(slug);
  if (isLoading) return <p className="mt-8 text-sm">در حال بارگذاری…</p>;
  if (!data) return <p className="mt-8 text-sm">نوشته پیدا نشد.</p>;
  return (
    <article className="mt-8 space-y-4">
      <h2 className="text-2xl font-semibold">{data.title}</h2>
      <p className="whitespace-pre-wrap text-sm leading-7">{data.body}</p>
    </article>
  );
}
