"use client";

import { FormEvent, useState } from "react";

import { useCompleteAppointment, useLeaveRequests, useMyAppointments, useMyProviderReviews, useSetMeetingLink, useSubmitLeave } from "./hooks";

export function ProviderAgenda() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const { data } = useMyAppointments({ from: from || undefined, to: to || undefined });
  const complete = useCompleteAppointment();
  const link = useSetMeetingLink();
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">برنامه من</h2>
      <div className="flex gap-2">
        <input className="rounded border bg-background px-3 py-2" type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
        <input className="rounded border bg-background px-3 py-2" type="date" value={to} onChange={(event) => setTo(event.target.value)} />
      </div>
      <ul className="space-y-2 text-sm">
        {(data ?? []).map((item) => (
          <li key={item.id} className="rounded border px-3 py-2">
            {item.starts_at} · {item.customer_name ?? item.patient_name} · {item.status}
            <div className="mt-2 flex gap-2">
              <input
                className="flex-1 rounded border bg-background px-2 py-1"
                placeholder="پیوند جلسه"
                value={drafts[item.id] ?? item.meeting_link ?? ""}
                onChange={(event) => setDrafts((prev) => ({ ...prev, [item.id]: event.target.value }))}
              />
              <button className="underline" type="button" onClick={() => link.mutate({ id: item.id, meetingLink: drafts[item.id] ?? "" })}>ثبت پیوند</button>
              {item.status === "confirmed" ? (
                <button className="underline" type="button" onClick={() => complete.mutate(item.id)}>انجام شد</button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LeaveRequests() {
  const { data } = useLeaveRequests();
  const submit = useSubmitLeave();
  const [starts, setStarts] = useState("");
  const [ends, setEnds] = useState("");
  const [reason, setReason] = useState("");
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    submit.mutate({ starts_on: starts, ends_on: ends, reason });
  }
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">مرخصی</h2>
      <form onSubmit={onSubmit} className="grid gap-2">
        <input className="rounded border bg-background px-3 py-2" type="date" value={starts} onChange={(event) => setStarts(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" type="date" value={ends} onChange={(event) => setEnds(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="دلیل" value={reason} onChange={(event) => setReason(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">درخواست</button>
      </form>
      <ul className="text-sm">{(data ?? []).map((row) => <li key={row.id}>{row.starts_on} · {row.status}</li>)}</ul>
    </section>
  );
}

export function MyReviews() {
  const { data } = useMyProviderReviews();
  return (
    <section className="mt-8 space-y-2">
      <h2 className="text-xl font-semibold">نظرهای من</h2>
      <ul className="text-sm">{(data ?? []).map((row) => <li key={row.id}>{row.rating} · {row.text_status} · {row.body}</li>)}</ul>
    </section>
  );
}
