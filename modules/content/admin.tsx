"use client";

import { FormEvent, useState } from "react";

import { useBlogPosts, useCreateBlogPost, useCreateNewsSlide, useNewsSlides, usePages, useSavePage } from "./hooks";

type Tab = "posts" | "slides" | "pages";

export function ContentAdmin() {
  const [tab, setTab] = useState<Tab>("posts");
  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold">مدیریت محتوا</h2>
      <div className="flex gap-2 text-sm">
        {(["posts", "slides", "pages"] as Tab[]).map((item) => (
          <button key={item} className="rounded border px-3 py-1" type="button" onClick={() => setTab(item)}>
            {item === "posts" ? "نوشته‌ها" : item === "slides" ? "اسلایدها" : "صفحه‌ها"}
          </button>
        ))}
      </div>
      {tab === "posts" ? <PostsTab /> : null}
      {tab === "slides" ? <SlidesTab /> : null}
      {tab === "pages" ? <PagesTab /> : null}
    </section>
  );
}

function PostsTab() {
  const posts = useBlogPosts();
  const createPost = useCreateBlogPost();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [body, setBody] = useState("");
  function onPost(event: FormEvent) {
    event.preventDefault();
    createPost.mutate({ title, slug, body, excerpt: "", is_published: true });
    setTitle("");
    setSlug("");
    setBody("");
  }
  return (
    <>
      <form onSubmit={onPost} className="grid gap-2 rounded-lg border p-4">
        <input className="rounded border bg-background px-3 py-2" placeholder="عنوان" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="شناسه" value={slug} onChange={(event) => setSlug(event.target.value)} required />
        <textarea className="rounded border bg-background px-3 py-2" placeholder="متن" value={body} onChange={(event) => setBody(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">انتشار نوشته</button>
      </form>
      <ul className="space-y-2 text-sm">{(posts.data?.results ?? []).map((post) => <li key={post.id}>{post.title}</li>)}</ul>
    </>
  );
}

function SlidesTab() {
  const slides = useNewsSlides();
  const createSlide = useCreateNewsSlide();
  return (
    <>
      <button
        className="rounded border px-3 py-2 text-sm"
        type="button"
        onClick={() => createSlide.mutate({ title: "اسلاید", body: "", link_url: "", link_label: "", sort_order: (slides.data?.length ?? 0) + 1, is_published: true })}
      >
        اسلاید تازه
      </button>
      <ul className="text-sm">{(slides.data ?? []).map((slide) => <li key={slide.id}>{slide.title}</li>)}</ul>
    </>
  );
}

function PagesTab() {
  const pages = usePages();
  const save = useSavePage();
  const [key, setKey] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const existing = (pages.data ?? []).some((page) => page.key === key) ? key : undefined;
    save.mutate({ key, title, body, existing });
  }
  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-2 rounded-lg border p-4">
        <input className="rounded border bg-background px-3 py-2" placeholder="کلید" value={key} onChange={(event) => setKey(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="عنوان" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <textarea className="rounded border bg-background px-3 py-2" placeholder="متن" value={body} onChange={(event) => setBody(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ذخیره صفحه</button>
      </form>
      <ul className="text-sm">{(pages.data ?? []).map((page) => <li key={page.id}>{page.key} · {page.title}</li>)}</ul>
    </>
  );
}
