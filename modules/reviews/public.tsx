"use client";

import { useState } from "react";

import { useTargetReviews } from "./hooks";

export function ReviewList({ targetId }: { targetId: number }) {
  const { data } = useTargetReviews(targetId);
  if (!targetId) return <p className="mt-8 text-sm">ارائه‌دهنده‌ای انتخاب نشده است.</p>;
  return (
    <ul className="mt-4 space-y-2 text-sm">
      {(data ?? []).map((review) => (
        <li key={review.id}>{review.author_name}: {review.rating} · {review.body}</li>
      ))}
    </ul>
  );
}

export function ReviewForm() {
  const [target, setTarget] = useState("");
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">نظرها</h2>
      <input className="rounded border px-3 py-2" placeholder="شناسه ارائه‌دهنده" value={target} onChange={(e) => setTarget(e.target.value)} />
      <ReviewList targetId={Number(target) || 0} />
    </section>
  );
}
