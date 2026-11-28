import { Suspense } from "react";
import { PatientWorkshopsClient } from "@/app/(institutes)/(psy_institute)/(patient)/_components/workshops";
import PaymentReturn from "@/features/finance/components/PaymentReturn";

export default function PatientWorkshopsPage() {
  return (
    <>
      <Suspense fallback={null}>
        <PaymentReturn />
      </Suspense>
      <PatientWorkshopsClient />
    </>
  );
}
