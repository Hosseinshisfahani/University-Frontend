"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState, useSyncExternalStore } from "react";

import { useInstituteHref } from "@/features/tenancy/provider";

import { useAddToCart, useApplyCoupon, useCart, useCheckout, useMyOrders, usePayOrder, useShopProduct, useShopProducts, useStartGatewayPayment } from "./hooks";

function emptySubscribe() {
  return () => {};
}

function emptySnapshot() {
  return "";
}

export function ProductCatalog() {
  const href = useInstituteHref();
  const { data, isLoading } = useShopProducts({});
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">فروشگاه</h2>
      {isLoading ? <p className="text-sm">در حال بارگذاری…</p> : null}
      <ul className="space-y-2">
        {(data?.results ?? []).map((product) => (
          <li key={product.id} className="rounded-lg border px-4 py-3">
            <Link href={href(`/shop/${product.slug}`)}>{product.title}</Link>
            <p className="text-sm opacity-70">{product.price} ریال</p>
          </li>
        ))}
      </ul>
      <Link className="text-sm underline" href={href("/cart")}>سبد خرید</Link>
    </section>
  );
}

export function ProductDetail({ slug }: { slug: string }) {
  const { data } = useShopProduct(slug);
  const add = useAddToCart();
  if (!data) return <p className="mt-8 text-sm">در حال بارگذاری…</p>;
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-2xl font-semibold">{data.title}</h2>
      <p className="text-sm">{data.description}</p>
      <p>{data.price} ریال</p>
      <button className="rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="button" onClick={() => add.mutate({ product_id: data.id, quantity: 1 })}>
        افزودن به سبد
      </button>
    </section>
  );
}

export function CartPage() {
  const { data } = useCart();
  const checkout = useCheckout();
  const apply = useApplyCoupon();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    checkout.mutate({ phone, full_name: "خریدار", province: "-", city: "-", address: "-", postal_code: "-" });
  }
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">سبد خرید</h2>
      <ul className="text-sm">
        {(data?.items ?? []).map((item) => (
          <li key={item.id}>{item.product.title} × {item.quantity}</li>
        ))}
      </ul>
      <p className="text-sm">جمع: {data?.total ?? "0"}</p>
      <div className="flex gap-2">
        <input className="rounded border bg-background px-3 py-2" placeholder="کد تخفیف" value={code} onChange={(event) => setCode(event.target.value)} />
        <button className="rounded border px-3 py-2 text-sm" type="button" onClick={() => apply.mutate(code)}>اعمال</button>
      </div>
      <form onSubmit={onSubmit} className="flex gap-2">
        <input className="rounded border bg-background px-3 py-2" placeholder="تلفن" value={phone} onChange={(event) => setPhone(event.target.value)} required />
        <button className="rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ثبت سفارش</button>
      </form>
    </section>
  );
}

function paymentSearch() {
  return window.location.search;
}

export function MyOrders() {
  const { data, refetch } = useMyOrders();
  const pay = usePayOrder();
  const gateway = useStartGatewayPayment();
  const search = useSyncExternalStore(emptySubscribe, paymentSearch, emptySnapshot);
  const params = new URLSearchParams(search);
  const paymentId = params.get("payment_id");
  const notice = !paymentId
    ? null
    : params.get("status") === "failed"
      ? "پرداخت ناموفق بود."
      : `پرداخت ${paymentId} ثبت شد.`;
  useEffect(() => {
    if (paymentId) void refetch();
  }, [paymentId, refetch]);
  return (
    <section className="mt-8 space-y-2">
      <h2 className="text-xl font-semibold">سفارش‌ها</h2>
      {notice ? <p className="text-sm">{notice}</p> : null}
      <ul className="space-y-2 text-sm">
        {(data ?? []).map((order) => (
          <li key={order.id} className="rounded border px-3 py-2">
            {order.number} · {order.status} · {order.total}
            {order.status === "pending_payment" ? (
              <>
                <button className="mr-3 underline" type="button" onClick={() => pay.mutate({ id: order.id, idempotencyKey: `order-pay:${order.id}` })}>
                  پرداخت از کیف پول
                </button>
                <button className="underline" type="button" onClick={() => gateway.mutate(order.id)}>پرداخت آنلاین</button>
              </>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
