"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import { useInstituteHref } from "@/features/tenancy/provider";

import {
  useBookAppointment,
  useCancelAppointment,
  useMyAppointments,
  useProviderReviews,
  useProviders,
  useReviewAppointment,
  useSessionTypes,
  useTherapistSlots,
} from "./hooks";

export function ProviderDirectory() {
  const href = useInstituteHref();
  const { data, isLoading } = useProviders();
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">نوبت‌دهی</h2>
      {isLoading ? <p className="text-sm">در حال بارگذاری…</p> : null}
      <ul className="space-y-2">
        {(data ?? []).map((provider) => (
          <li key={provider.id}>
            <Link href={href(`/book/${provider.id}`)}>{provider.display_name}</Link>
            <span className="mr-2 text-sm opacity-60">{provider.rating_count ? `${provider.rating_avg} از ${provider.rating_count}` : "بدون نظر"}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BookingFlow({ providerId }: { providerId: number }) {
  const { data: services } = useSessionTypes();
  const [serviceTypeId, setServiceTypeId] = useState(0);
  const { data: slots } = useTherapistSlots(providerId, serviceTypeId ? { session_type: serviceTypeId } : undefined);
  const book = useBookAppointment();
  function onBook(event: FormEvent, slotId: number) {
    event.preventDefault();
    if (!serviceTypeId) return;
    book.mutate({ slotId, sessionTypeId: serviceTypeId });
  }
  return (
    <form className="space-y-3">
      <label className="block text-sm">
        خدمت
        <select className="mt-1 w-full rounded border bg-background px-3 py-2" value={serviceTypeId} onChange={(event) => setServiceTypeId(Number(event.target.value))}>
          <option value={0}>انتخاب کنید</option>
          {(services ?? []).map((service) => (
            <option key={service.id} value={service.id}>{service.name} · {service.price}</option>
          ))}
        </select>
      </label>
      <ul className="space-y-2 text-sm">
        {(slots ?? []).map((slot) => (
          <li key={slot.id}>
            <button className="underline" type="button" onClick={(event) => onBook(event, slot.id)}>{slot.starts_at}</button>
          </li>
        ))}
      </ul>
      {book.isSuccess ? <p className="text-sm">نوبت ثبت شد و در انتظار پرداخت است.</p> : null}
      {book.isError ? <p className="text-sm">ثبت نوبت انجام نشد.</p> : null}
    </form>
  );
}

export function ProviderDetail({ providerId }: { providerId: number }) {
  const { data: reviews } = useProviderReviews(providerId);
  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold">انتخاب زمان</h2>
      <BookingFlow providerId={providerId} />
      <h3 className="font-medium">نظرها</h3>
      <ul className="text-sm">
        {(reviews ?? []).map((review) => (
          <li key={review.id}>{review.rating} · {review.body}</li>
        ))}
      </ul>
    </section>
  );
}

export function MyAppointments() {
  const { data } = useMyAppointments();
  const review = useReviewAppointment();
  const cancel = useCancelAppointment();
  return (
    <section className="mt-8 space-y-2">
      <h2 className="text-xl font-semibold">نوبت‌های من</h2>
      <ul className="space-y-2 text-sm">
        {(data ?? []).map((item) => (
          <li key={item.id} className="rounded border px-3 py-2">
            {item.provider_name ?? item.therapist_name} · {item.service_type_name ?? item.session_type_name} · {item.status}
            {item.status === "pending_payment" || item.status === "confirmed" ? (
              <button className="mr-3 underline" type="button" onClick={() => cancel.mutate({ id: item.id, reason: "انصراف" })}>لغو</button>
            ) : null}
            {item.status === "completed" ? (
              <button className="mr-3 underline" type="button" onClick={() => review.mutate({ id: item.id, rating: 5, body: "خوب بود" })}>ثبت نظر</button>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
