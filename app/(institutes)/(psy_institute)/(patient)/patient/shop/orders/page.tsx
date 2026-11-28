"use client";

import { Suspense } from "react";
import { PatientOrdersClient } from "@/app/(institutes)/(psy_institute)/(patient)/_components/shop";
import PaymentReturn from "@/features/finance/components/PaymentReturn";

export default function PatientOrdersPage() {
  return (
    <div className="space-y-4">
      <Suspense fallback={null}>
        <PaymentReturn />
      </Suspense>
      <PatientOrdersClient />
    </div>
  );
}
