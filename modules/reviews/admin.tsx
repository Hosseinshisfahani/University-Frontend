"use client";

import { useModerateReview, useReviewModeration } from "./hooks";

export function ReviewModeration() {
  const { data } = useReviewModeration();
  const act = useModerateReview();
  return (
    <section className="mt-8 space-y-2">
      <h2 className="text-xl font-semibold">بررسی نظرها</h2>
      <ul className="space-y-2 text-sm">
        {(data ?? []).map((review) => (
          <li key={review.id}>
            {review.author_name} · {review.rating} · {review.body}
            <button className="mr-2 underline" type="button" onClick={() => act.mutate({ id: review.id, action: "approve" })}>تایید</button>
            <button className="underline" type="button" onClick={() => act.mutate({ id: review.id, action: "reject" })}>رد</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
