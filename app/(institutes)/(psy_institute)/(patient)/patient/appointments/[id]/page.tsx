import { Suspense } from "react";
import { AppointmentDetailClient } from "@/app/(institutes)/(psy_institute)/(patient)/_components/appointments";
import PaymentReturn from "@/features/finance/components/PaymentReturn";

type Props = { params: Promise<{ id: string }> };

export default async function AppointmentDetailPage({ params }: Props) {
  const { id } = await params;
  return (
    <>
      <Suspense fallback={null}>
        <PaymentReturn />
      </Suspense>
      <AppointmentDetailClient id={Number(id)} />
    </>
  );
}
