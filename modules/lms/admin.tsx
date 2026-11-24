"use client";

import { FormEvent, useState } from "react";

import {
  useCompleteWorkshopSession,
  useCreateCourseResource,
  useCreateCourseSession,
  useCreateWorkshop,
  useIssueWorkshopCertificate,
  useUpdateWorkshop,
  useWorkshopRoster,
  useWorkshopSessionsAdmin,
  useWorkshops,
} from "./hooks";

export function CourseAdmin() {
  const { data } = useWorkshops();
  const create = useCreateWorkshop();
  const update = useUpdateWorkshop();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [selected, setSelected] = useState("");
  const sessions = useWorkshopSessionsAdmin(selected);
  const roster = useWorkshopRoster(selected);
  const addSession = useCreateCourseSession();
  const addResource = useCreateCourseResource();
  const complete = useCompleteWorkshopSession();
  const certificate = useIssueWorkshopCertificate();
  const [sessionTitle, setSessionTitle] = useState("");
  const [resourceTitle, setResourceTitle] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    create.mutate({ title, slug, capacity: 20, price: "0", is_published: false });
  }

  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold">مدیریت دوره‌ها</h2>
      <form onSubmit={onSubmit} className="grid gap-2 rounded border p-4">
        <input className="rounded border bg-background px-3 py-2" placeholder="عنوان" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="شناسه" value={slug} onChange={(event) => setSlug(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ساخت دوره</button>
      </form>
      <ul className="space-y-1 text-sm">
        {(data ?? []).map((course) => (
          <li key={course.id}>
            <button className="underline" type="button" onClick={() => setSelected(course.slug)}>{course.title}</button>
            <button className="mr-2 underline" type="button" onClick={() => update.mutate({ slug: course.slug, data: { title: course.title, slug: course.slug, capacity: course.capacity, price: course.price, is_published: !course.is_published } })}>
              {course.is_published ? "پیش‌نویس" : "انتشار"}
            </button>
          </li>
        ))}
      </ul>
      {selected ? (
        <div className="space-y-3 rounded border p-4">
          <h3 className="font-medium">{selected}</h3>
          <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); addSession.mutate({ slug: selected, data: { title: sessionTitle, sort_order: (sessions.data?.length ?? 0) + 1 } }); }}>
            <input className="rounded border bg-background px-3 py-2" placeholder="عنوان جلسه" value={sessionTitle} onChange={(event) => setSessionTitle(event.target.value)} required />
            <button className="rounded border px-3 py-2 text-sm" type="submit">جلسه</button>
          </form>
          <ul className="text-sm">
            {(sessions.data ?? []).map((session) => (
              <li key={session.id}>
                {session.title}
                <button className="mr-2 underline" type="button" onClick={() => complete.mutate({ slug: selected, sessionId: session.id })}>ثبت انجام</button>
              </li>
            ))}
          </ul>
          <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); addResource.mutate({ slug: selected, data: { title: resourceTitle, kind: "link" } }); }}>
            <input className="rounded border bg-background px-3 py-2" placeholder="عنوان منبع" value={resourceTitle} onChange={(event) => setResourceTitle(event.target.value)} required />
            <button className="rounded border px-3 py-2 text-sm" type="submit">منبع</button>
          </form>
          <h4 className="text-sm font-medium">شرکت‌کنندگان</h4>
          <ul className="text-sm">{(roster.data ?? []).map((row) => <li key={row.id}>{row.user_name || row.patient_name} · {row.status}</li>)}</ul>
          <button className="rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="button" onClick={() => certificate.mutate(selected)}>صدور گواهی</button>
        </div>
      ) : null}
    </section>
  );
}
