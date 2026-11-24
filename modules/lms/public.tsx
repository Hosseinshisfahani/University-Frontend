"use client";

import Link from "next/link";

import { useInstituteHref } from "@/features/tenancy/provider";

import { useEnrollWorkshop, useMyWorkshopEnrollments, useWorkshop, useWorkshops } from "./hooks";

export function CourseCatalog() {
  const href = useInstituteHref();
  const { data, isLoading } = useWorkshops();
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">دوره‌ها</h2>
      {isLoading ? <p className="text-sm">در حال بارگذاری…</p> : null}
      <ul className="space-y-2">
        {(data ?? []).map((course) => (
          <li key={course.id}>
            <Link href={href(`/courses/${course.slug}`)}>{course.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CourseDetail({ slug }: { slug: string }) {
  const { data } = useWorkshop(slug);
  const enroll = useEnrollWorkshop();
  if (!data) return <p className="mt-8 text-sm">در حال بارگذاری…</p>;
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-2xl font-semibold">{data.title}</h2>
      <p className="text-sm">{data.description}</p>
      <button className="rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="button" onClick={() => enroll.mutate(data.slug)}>
        ثبت‌نام
      </button>
      <ul className="text-sm">
        {(data.sessions ?? []).map((session) => (
          <li key={session.id}>{session.title}{session.completed ? " · انجام شده" : ""}</li>
        ))}
      </ul>
      <ul className="text-sm">
        {(data.resources ?? []).map((resource) => (
          <li key={resource.id}>{resource.title}{resource.file_url ? ` · ${resource.file_url}` : ""}</li>
        ))}
      </ul>
    </section>
  );
}

export function MyCourses() {
  const { data } = useMyWorkshopEnrollments();
  return (
    <section className="mt-8 space-y-2">
      <h2 className="text-xl font-semibold">دوره‌های من</h2>
      <ul className="text-sm">
        {(data ?? []).map((row) => (
          <li key={row.id}>{row.course_title || row.workshop_title}</li>
        ))}
      </ul>
    </section>
  );
}
