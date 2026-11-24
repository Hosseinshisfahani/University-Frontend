"use client";

import { FormEvent, useState } from "react";

import { useInstitute } from "@/features/tenancy/provider";

import { bookingApi } from "./api";
import {
  useBookOnBehalf,
  useCancelAppointment,
  useLeaveAction,
  useLeaveRequests,
  useMoveAppointment,
  useMyAppointments,
  useProviderExceptions,
  useProviderOffers,
  useProviders,
  useRegenerateSlots,
  useSaveException,
  useSaveOffer,
  useSessionTypes,
} from "./hooks";

export function AppointmentsAdmin() {
  const { data } = useMyAppointments();
  const cancel = useCancelAppointment();
  const move = useMoveAppointment();
  const book = useBookOnBehalf();
  const [slotId, setSlotId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [serviceTypeId, setServiceTypeId] = useState("");
  const [payment, setPayment] = useState("pending");
  const [moves, setMoves] = useState<Record<number, string>>({});

  function onBook(event: FormEvent) {
    event.preventDefault();
    book.mutate({
      slotId: Number(slotId),
      sessionTypeId: Number(serviceTypeId),
      customerId: Number(customerId),
      payment,
    });
  }

  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold">نوبت‌ها</h2>
      <form onSubmit={onBook} className="grid gap-2 rounded border p-4">
        <h3 className="text-sm font-medium">رزرو برای عضو</h3>
        <input className="rounded border bg-background px-3 py-2" placeholder="شناسه کاربر" value={customerId} onChange={(event) => setCustomerId(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="شناسه بازه" value={slotId} onChange={(event) => setSlotId(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="شناسه خدمت" value={serviceTypeId} onChange={(event) => setServiceTypeId(event.target.value)} required />
        <select className="rounded border bg-background px-3 py-2" value={payment} onChange={(event) => setPayment(event.target.value)}>
          <option value="pending">در انتظار پرداخت</option>
          <option value="wallet">کیف پول</option>
          <option value="offline">حضوری</option>
        </select>
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ثبت نوبت</button>
      </form>
      <ul className="space-y-2 text-sm">
        {(data ?? []).map((item) => (
          <li key={item.id} className="rounded border px-3 py-2">
            {item.starts_at} · {item.customer_name ?? item.patient_name} · {item.provider_name ?? item.therapist_name} · {item.status}
            {item.status === "confirmed" || item.status === "pending_payment" ? (
              <span className="mr-2">
                <button className="underline" type="button" onClick={() => cancel.mutate({ id: item.id, reason: "admin" })}>لغو</button>
                <input className="mr-2 rounded border bg-background px-2 py-1" placeholder="بازه جدید" value={moves[item.id] ?? ""} onChange={(event) => setMoves((prev) => ({ ...prev, [item.id]: event.target.value }))} />
                <button className="underline" type="button" onClick={() => move.mutate({ id: item.id, newSlotId: Number(moves[item.id]) })}>جابه‌جایی</button>
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ScheduleAdmin() {
  const { data: providers } = useProviders();
  const { data: services } = useSessionTypes();
  const { slug } = useInstitute();
  const regenerate = useRegenerateSlots();
  const [providerId, setProviderId] = useState("");
  const id = Number(providerId);
  const offers = useProviderOffers(id);
  const exceptions = useProviderExceptions(id);
  const saveOffer = useSaveOffer();
  const saveException = useSaveException();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [serviceTypeId, setServiceTypeId] = useState("");
  const [dayOff, setDayOff] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    regenerate.mutate({ providerId: id, from, to });
  }

  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold">برنامه</h2>
      <select className="rounded border bg-background px-3 py-2" value={providerId} onChange={(event) => setProviderId(event.target.value)} required>
        <option value="">ارائه‌دهنده</option>
        {(providers ?? []).map((provider) => (
          <option key={provider.id} value={provider.id}>{provider.display_name}</option>
        ))}
      </select>
      <form onSubmit={onSubmit} className="grid gap-2">
        <input className="rounded border bg-background px-3 py-2" type="date" value={from} onChange={(event) => setFrom(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" type="date" value={to} onChange={(event) => setTo(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ساخت نوبت‌های باز</button>
        <button
          className="w-fit rounded border px-4 py-2 text-sm"
          type="button"
          onClick={() => bookingApi.saveAvailability(slug, id, { weekday: 0, start_time: "09:00", end_time: "17:00", valid_from: from })}
        >
          افزودن دوشنبه ۹ تا ۱۷
        </button>
      </form>
      {regenerate.data ? <p className="text-sm">{regenerate.data.created} بازه ساخته شد.</p> : null}
      <div className="grid gap-2 rounded border p-4">
        <h3 className="text-sm font-medium">خدمات ارائه‌دهنده</h3>
        <select className="rounded border bg-background px-3 py-2" value={serviceTypeId} onChange={(event) => setServiceTypeId(event.target.value)}>
          <option value="">خدمت</option>
          {(services ?? []).map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}
        </select>
        <button className="w-fit rounded border px-3 py-2 text-sm" type="button" onClick={() => saveOffer.mutate({ providerId: id, serviceTypeId: Number(serviceTypeId) })}>افزودن خدمت</button>
        <ul className="text-sm">{(offers.data ?? []).map((offer) => <li key={offer.id}>{offer.service_type.name}</li>)}</ul>
      </div>
      <div className="grid gap-2 rounded border p-4">
        <h3 className="text-sm font-medium">تعطیلی</h3>
        <input className="rounded border bg-background px-3 py-2" type="date" value={dayOff} onChange={(event) => setDayOff(event.target.value)} />
        <button className="w-fit rounded border px-3 py-2 text-sm" type="button" onClick={() => saveException.mutate({ providerId: id, date: dayOff, reason: "تعطیل" })}>ثبت روز تعطیل</button>
        <ul className="text-sm">{(exceptions.data ?? []).map((row) => <li key={row.id}>{row.date} · {row.reason}</li>)}</ul>
      </div>
    </section>
  );
}

export function LeaveAdmin() {
  const { data } = useLeaveRequests();
  const action = useLeaveAction();
  return (
    <section className="mt-8 space-y-2">
      <h2 className="text-xl font-semibold">مرخصی‌ها</h2>
      <ul className="space-y-2 text-sm">
        {(data ?? []).map((row) => (
          <li key={row.id}>
            {row.provider_name} · {row.starts_on} · {row.status}
            {row.status === "pending" ? (
              <>
                <button className="mr-2 underline" type="button" onClick={() => action.mutate({ id: row.id, action: "approve" })}>تایید</button>
                <button className="underline" type="button" onClick={() => action.mutate({ id: row.id, action: "reject" })}>رد</button>
              </>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
