"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

import { useInstitute, useInstituteHref } from "@/features/tenancy/provider";

import { formsApi } from "./api";
import { useForm, useFormResponses, useForms } from "./hooks";
import { FormFields } from "./render";

export function MyResponses() {
  const { data, isError } = useFormResponses();
  if (isError || !data?.length) return null;
  return (
    <section className="mt-6 space-y-2">
      <h3 className="font-medium">پاسخ‌های من</h3>
      <ul className="text-sm">
        {data.map((row) => (
          <li key={row.id}>فرم {row.form} · نسخه {row.form_version} · {row.status}</li>
        ))}
      </ul>
    </section>
  );
}

export function FormList() {
  const href = useInstituteHref();
  const { data, isLoading } = useForms();
  return (
    <section className="mt-8 space-y-2">
      <h2 className="text-xl font-semibold">فرم‌ها</h2>
      {isLoading ? <p className="text-sm">در حال بارگذاری…</p> : null}
      <ul>
        {(data ?? []).filter((form) => form.is_published).map((form) => (
          <li key={form.id}>
            <Link href={href(`/forms/${form.slug}`)}>{form.title}</Link>
          </li>
        ))}
      </ul>
      <MyResponses />
    </section>
  );
}

export function FormFill({ slug }: { slug: string }) {
  const { slug: institute } = useInstitute();
  const { data } = useForm(slug);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [done, setDone] = useState(false);
  if (!data) return <p className="mt-8 text-sm">در حال بارگذاری…</p>;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!data) return;
    await formsApi.submit(institute, data.slug, answers);
    setDone(true);
  }

  return (
    <form className="mt-8 space-y-4" onSubmit={onSubmit}>
      <h2 className="text-2xl font-semibold">{data.title}</h2>
      <FormFields fields={data.schema.fields ?? []} answers={answers} onChange={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))} />
      <button className="rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ارسال</button>
      {done ? <p className="text-sm">پاسخ ثبت شد.</p> : null}
    </form>
  );
}
