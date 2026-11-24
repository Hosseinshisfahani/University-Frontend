"use client";

import { FormEvent, useState } from "react";

import { useAdminCoupons, useAdminShopOrders, useRefundAdminShopOrder, useSaveCoupon, useSaveShopCategory, useSaveShopProduct, useShopCategories, useShopProducts, useUpdateAdminShopOrder } from "./hooks";

type Tab = "products" | "categories" | "coupons" | "orders";

export function ShopAdmin() {
  const [tab, setTab] = useState<Tab>("products");
  const labels: Record<Tab, string> = { products: "محصول‌ها", categories: "دسته‌ها", coupons: "کوپن‌ها", orders: "سفارش‌ها" };
  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold">مدیریت فروشگاه</h2>
      <div className="flex gap-2 text-sm">
        {(Object.keys(labels) as Tab[]).map((item) => (
          <button key={item} className="rounded border px-3 py-1" type="button" onClick={() => setTab(item)}>{labels[item]}</button>
        ))}
      </div>
      {tab === "products" ? <ProductsTab /> : null}
      {tab === "categories" ? <CategoriesTab /> : null}
      {tab === "coupons" ? <CouponsTab /> : null}
      {tab === "orders" ? <OrdersTab /> : null}
    </section>
  );
}

function ProductsTab() {
  const products = useShopProducts({});
  const save = useSaveShopProduct();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [price, setPrice] = useState("");
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    save.mutate({ data: { title, slug, kind: "physical", price, is_published: true, is_available: true } });
  }
  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-2 rounded border p-4">
        <input className="rounded border bg-background px-3 py-2" placeholder="عنوان" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="شناسه" value={slug} onChange={(event) => setSlug(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="قیمت" value={price} onChange={(event) => setPrice(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ثبت محصول</button>
      </form>
      <ul className="text-sm">{(products.data?.results ?? []).map((product) => <li key={product.id}>{product.title} · {product.price}</li>)}</ul>
    </>
  );
}

function CategoriesTab() {
  const categories = useShopCategories();
  const save = useSaveShopCategory();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    save.mutate({ data: { name, slug, is_active: true } });
  }
  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-2 rounded border p-4">
        <input className="rounded border bg-background px-3 py-2" placeholder="نام" value={name} onChange={(event) => setName(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="شناسه" value={slug} onChange={(event) => setSlug(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ثبت دسته</button>
      </form>
      <ul className="text-sm">{(categories.data ?? []).map((category) => <li key={category.id}>{category.name}</li>)}</ul>
    </>
  );
}

function CouponsTab() {
  const coupons = useAdminCoupons();
  const save = useSaveCoupon();
  const [code, setCode] = useState("");
  const [value, setValue] = useState("");
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    save.mutate({ data: { code, kind: "percent", value, is_active: true } });
  }
  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-2 rounded border p-4">
        <input className="rounded border bg-background px-3 py-2" placeholder="کد" value={code} onChange={(event) => setCode(event.target.value)} required />
        <input className="rounded border bg-background px-3 py-2" placeholder="درصد" value={value} onChange={(event) => setValue(event.target.value)} required />
        <button className="w-fit rounded bg-[var(--institute-primary)] px-4 py-2 text-sm text-white" type="submit">ثبت کوپن</button>
      </form>
      <ul className="text-sm">{(coupons.data ?? []).map((coupon) => <li key={coupon.id}>{coupon.code} · {coupon.value}</li>)}</ul>
    </>
  );
}

function OrdersTab() {
  const orders = useAdminShopOrders({});
  const update = useUpdateAdminShopOrder();
  const refund = useRefundAdminShopOrder();
  const [tracking, setTracking] = useState("");
  return (
    <ul className="space-y-2 text-sm">
      {(orders.data?.results ?? []).map((order) => (
        <li key={order.id} className="rounded border px-3 py-2">
          {order.number} · {order.customer_name || order.patient_name} · {order.status} · {order.total}
          {order.requires_shipping && order.status === "processing" ? (
            <span className="mr-2 inline-flex gap-2">
              <input className="rounded border bg-background px-2 py-1" placeholder="کد رهگیری" value={tracking} onChange={(event) => setTracking(event.target.value)} />
              <button className="underline" type="button" onClick={() => update.mutate({ id: order.id, status: "shipped", tracking_code: tracking })}>ارسال</button>
            </span>
          ) : null}
          {order.status === "paid" ? (
            <button className="mr-2 underline" type="button" onClick={() => update.mutate({ id: order.id, status: order.requires_shipping ? "processing" : "delivered" })}>
              مرحله بعد
            </button>
          ) : null}
          {order.status !== "refunded" && order.status !== "canceled" ? (
            <button className="mr-2 underline" type="button" onClick={() => refund.mutate({ id: order.id, reason: "بازپرداخت مدیر" })}>بازپرداخت</button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
