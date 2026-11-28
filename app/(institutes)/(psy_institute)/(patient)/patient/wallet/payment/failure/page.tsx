"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

function Redirect() {
  const params = useSearchParams();
  const router = useRouter();
  useEffect(() => {
    const paymentId = params.get("payment_id") ?? "";
    const query = new URLSearchParams({ status: "failed" });
    if (paymentId) query.set("payment_id", paymentId);
    router.replace(`/patient/wallet?${query.toString()}`);
  }, [params, router]);
  return <p className="text-center">در حال انتقال…</p>;
}

export default function PaymentFailurePage() {
  return (
    <Suspense fallback={<p className="text-center">در حال بارگذاری…</p>}>
      <Redirect />
    </Suspense>
  );
}
