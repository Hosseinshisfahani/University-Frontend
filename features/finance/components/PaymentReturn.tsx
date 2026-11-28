"use client";

import { useSearchParams } from "next/navigation";

import { usePayment } from "../hooks";
import { formatIrr } from "../types";

function outcome(status: string | undefined, fulfillment: string | undefined, hinted: string | null) {
  if (fulfillment === "refunded_to_wallet") {
    return "پرداخت انجام شد، اما سفارش قابل تحویل نبود. مبلغ به کیف پول برگشت.";
  }
  if (status === "succeeded" || hinted === "success") {
    return "پرداخت موفق بود.";
  }
  if (status === "failed" || status === "canceled" || hinted === "failed") {
    return "پرداخت انجام نشد.";
  }
  return "نتیجه پرداخت هنوز مشخص نیست. چند لحظه بعد دوباره بررسی می‌شود.";
}

export default function PaymentReturn() {
  const params = useSearchParams();
  const paymentId = params.get("payment_id");
  const hinted = params.get("status");
  const payment = usePayment(paymentId);
  if (!paymentId) return null;

  return (
    <div className="rounded-2xl border border-primary/30 bg-white/80 p-5 text-sm dark:bg-[#121212]">
      <p className="font-medium">{outcome(payment.data?.status, payment.data?.fulfillment_status, hinted)}</p>
      <p className="mt-2 text-foreground/60">شناسه پرداخت: {paymentId}</p>
      {payment.data ? <p className="mt-1">مبلغ: {formatIrr(payment.data.amount)}</p> : null}
    </div>
  );
}
