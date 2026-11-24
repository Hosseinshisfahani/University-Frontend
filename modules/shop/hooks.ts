"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { financeKeys } from "@/features/finance/hooks";
import { useInstitute } from "@/features/tenancy/provider";

import { shopApi } from "./api";
import type { CouponWrite, ProductCategory, ProductWrite, ShippingAddress, ShopCatalogQuery } from "./types";

function key(institute: string, ...parts: unknown[]) {
  return ["shop", institute, ...parts];
}

export function useShopCategories() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "categories"),
    queryFn: () => shopApi.categories(slug),
  });
}

export function useShopProducts(params: ShopCatalogQuery) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "products", params),
    queryFn: () => shopApi.products(slug, params),
  });
}

export function useShopProduct(productSlug: string) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "product", productSlug),
    queryFn: () => shopApi.product(slug, productSlug),
    enabled: Boolean(productSlug),
  });
}

export function useCart(enabled = true) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "cart"),
    queryFn: () => shopApi.cart(slug),
    enabled,
  });
}

function useInvalidateCart() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: key(slug, "cart") });
}

export function useAddToCart() {
  const { slug } = useInstitute();
  const invalidate = useInvalidateCart();
  return useMutation({
    mutationFn: (vars: { slug?: string; product_id?: number; quantity?: number }) =>
      shopApi.addItem(slug, vars),
    onSuccess: invalidate,
  });
}

export function useUpdateCartItem() {
  const { slug } = useInstitute();
  const invalidate = useInvalidateCart();
  return useMutation({
    mutationFn: (vars: { id: number; quantity: number }) =>
      shopApi.updateItem(slug, vars.id, vars.quantity),
    onSuccess: invalidate,
  });
}

export function useRemoveCartItem() {
  const { slug } = useInstitute();
  const invalidate = useInvalidateCart();
  return useMutation({
    mutationFn: (id: number) => shopApi.removeItem(slug, id),
    onSuccess: invalidate,
  });
}

export function useApplyCoupon() {
  const { slug } = useInstitute();
  const invalidate = useInvalidateCart();
  return useMutation({
    mutationFn: (code: string) => shopApi.applyCoupon(slug, code),
    onSuccess: invalidate,
  });
}

export function useRemoveCoupon() {
  const { slug } = useInstitute();
  const invalidate = useInvalidateCart();
  return useMutation({
    mutationFn: () => shopApi.removeCoupon(slug),
    onSuccess: invalidate,
  });
}

export function useMyOrders() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "orders"),
    queryFn: () => shopApi.orders(slug),
  });
}

export function useOrder(id: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "order", id),
    queryFn: () => shopApi.order(slug, id),
    enabled: id > 0,
  });
}

export function useCheckout() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<ShippingAddress>) => shopApi.checkout(slug, data),
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: key(slug, "cart") });
      qc.invalidateQueries({ queryKey: key(slug, "orders") });
      qc.setQueryData(key(slug, "order", order.id), order);
    },
  });
}

export function usePayOrder() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { id: number; idempotencyKey: string }) =>
      shopApi.pay(slug, vars.id, vars.idempotencyKey),
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: key(slug, "orders") });
      qc.invalidateQueries({ queryKey: key(slug, "order", order.id) });
      qc.invalidateQueries({ queryKey: financeKeys.wallet });
    },
  });
}

export function useStartGatewayPayment() {
  const { slug } = useInstitute();
  return useMutation({
    mutationFn: (id: number) => shopApi.gateway(slug, id),
    onSuccess: (data) => {
      window.location.href = data.redirect_url;
    },
  });
}

export function useCancelOrder() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { id: number; reason?: string }) =>
      shopApi.cancel(slug, vars.id, vars.reason ?? ""),
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: key(slug, "orders") });
      qc.invalidateQueries({ queryKey: key(slug, "order", order.id) });
      qc.invalidateQueries({ queryKey: financeKeys.wallet });
    },
  });
}

export function useSaveShopCategory() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug?: string; data: Partial<ProductCategory> }) =>
      vars.slug
        ? shopApi.updateCategory(slug, vars.slug, vars.data)
        : shopApi.createCategory(slug, vars.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "categories") }),
  });
}

export function useDeleteShopCategory() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (categorySlug: string) => shopApi.deleteCategory(slug, categorySlug),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "categories") }),
  });
}

export function useSaveShopProduct() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { slug?: string; data: ProductWrite | FormData }) =>
      vars.slug ? shopApi.updateProduct(slug, vars.slug, vars.data) : shopApi.createProduct(slug, vars.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "products") }),
  });
}

export function useDeleteShopProduct() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (productSlug: string) => shopApi.deleteProduct(slug, productSlug),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "products") }),
  });
}

export function useAdminCoupons() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "coupons"),
    queryFn: () => shopApi.coupons(slug),
  });
}

export function useSaveCoupon() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { id?: number; data: CouponWrite }) =>
      vars.id ? shopApi.updateCoupon(slug, vars.id, vars.data) : shopApi.createCoupon(slug, vars.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "coupons") }),
  });
}

export function useDeleteCoupon() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => shopApi.deleteCoupon(slug, id),
    onSuccess: () => qc.invalidateQueries({ queryKey: key(slug, "coupons") }),
  });
}

export function useShopStats() {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "admin", "stats"),
    queryFn: () => shopApi.stats(slug),
  });
}

export function useAdminShopOrders(params: { status?: string; q?: string; page?: number }) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "admin", "orders", params),
    queryFn: () => shopApi.adminOrders(slug, { ...params, page_size: 25 }),
  });
}

export function useAdminShopOrder(id: number) {
  const { slug } = useInstitute();
  return useQuery({
    queryKey: key(slug, "admin", "order", id),
    queryFn: () => shopApi.adminOrder(slug, id),
    enabled: id > 0,
  });
}

export function useUpdateAdminShopOrder() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { id: number; status?: string; tracking_code?: string; admin_note?: string }) =>
      shopApi.updateAdminOrder(slug, vars.id, vars),
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: key(slug, "admin") });
      qc.setQueryData(key(slug, "admin", "order", order.id), order);
    },
  });
}

export function useRefundAdminShopOrder() {
  const { slug } = useInstitute();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (vars: { id: number; reason?: string }) => shopApi.refundAdminOrder(slug, vars.id, vars.reason ?? ""),
    onSuccess: (order) => {
      qc.invalidateQueries({ queryKey: key(slug, "admin") });
      qc.setQueryData(key(slug, "admin", "order", order.id), order);
    },
  });
}
