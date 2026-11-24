"use client";

import { FormEvent, useState } from "react";

import { useFormResponses, useForms, useSaveForm } from "./hooks";

export function FormsAdmin() {
  const { data, isLoading } = useForms();
  const responses = useFormResponses();
  const save = useSaveForm();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [question, setQuestion] = useState("");
  const [selected, setSelected] = useState("");
  const current = (data ?? []).find((form) => form.slug === selected);

  async function onCreate(event: FormEvent) {
    event.preventDefault();
    await save.mutateAsync({
      data: {
        title,
        slug,
        description: "",
        is_published: false,
        schema: {
          fields: question ? [{ id: "q1", label: question, type: "text", required: true }] : [],
          scoring: { mode: "sum", fields: [] },
        },
      },
    });
    setTitle("");
    setSlug("");
    setQuestion("");
  }

  function addField(event: FormEvent) {
    event.preventDefault();
    if (!current || !question) return;
    const fields = [...(current.schema.fields ?? []), { id: `q${(current.schema.fields?.length ?? 0) + 1}`, label: question, type: "text", required: false }];
    save.mutate({ slug: current.slug, data: { schema: { ...current.schema, fields } } });
    setQuestion("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">فرم‌ها و آزمون‌ها</h1>
        <p className="mt-1 text-sm opacity-55">نسخه‌ای که پاسخ دارد دیگر تغییر نمی‌کند.</p>
      </div>
      <form onSubmit={onCreate} className="grid gap-3 rounded-lg border p-4">
        <input className="rounded-md border bg-background px-3 py-2" placeholder="عنوان" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <input className="rounded-md border bg-background px-3 py-2" placeholder="شناسه" value={slug} onChange={(event) => setSlug(event.target.value)} required />
        <input className="rounded-md border bg-background px-3 py-2" placeholder="سؤال اول" value={question} onChange={(event) => setQuestion(event.target.value)} />
        <button className="w-fit rounded-md bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ساخت فرم</button>
      </form>
      {isLoading ? <p className="text-sm opacity-60">در حال بارگذاری…</p> : null}
      <ul className="space-y-2">
        {(data ?? []).map((form) => (
          <li key={form.id} className="rounded-lg border px-4 py-3 text-sm">
            <button className="underline" type="button" onClick={() => setSelected(form.slug)}>{form.title}</button>
            {" "}· نسخه {form.version} · {form.is_published ? "منتشر" : "پیش‌نویس"}
            <button
              className="mr-2 underline"
              type="button"
              onClick={() => save.mutate({ slug: form.slug, data: { is_published: !form.is_published } })}
            >
              {form.is_published ? "بازگشت به پیش‌نویس" : "انتشار"}
            </button>
          </li>
        ))}
      </ul>
      {current ? (
        <form onSubmit={addField} className="grid gap-2 rounded border p-4">
          <h2 className="text-sm font-medium">ویرایش سؤال‌های {current.title}</h2>
          <ul className="text-sm">{(current.schema.fields ?? []).map((field) => <li key={field.id}>{field.label}</li>)}</ul>
          <input className="rounded border bg-background px-3 py-2" placeholder="سؤال تازه" value={question} onChange={(event) => setQuestion(event.target.value)} />
          <button className="w-fit rounded border px-3 py-2 text-sm" type="submit">افزودن سؤال</button>
        </form>
      ) : null}
      <section className="space-y-2">
        <h2 className="text-sm font-medium">پاسخ‌ها</h2>
        <ul className="text-sm">
          {(responses.data ?? []).map((row) => (
            <li key={row.id}>فرم {row.form} · {row.status} · {row.submitted_at}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
