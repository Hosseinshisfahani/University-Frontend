"use client";

import { Suspense } from "react";

import PaymentReturn from "@/features/finance/components/PaymentReturn";

export default function PaymentResultPage() {
  return (
    <main className="mx-auto max-w-lg px-4 py-16">
      <Suspense fallback={<p className="text-center">در حال بارگذاری…</p>}>
        <PaymentReturn />
      </Suspense>
    </main>
  );
}
