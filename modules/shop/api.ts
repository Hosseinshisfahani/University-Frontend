import { apiClient } from "@/lib/api/client";

import type {
  Cart,
  Coupon,
  CouponWrite,
  Product,
  ProductCategory,
  ProductPage,
  ProductWrite,
  ShippingAddress,
  ShopCatalogQuery,
  ShopGatewayStart,
  ShopOrder,
  ShopOrderPage,
  ShopOrderUpdate,
  ShopStats,
} from "./types";

function root(institute: string) {
  return `/institutes/${institute}/shop`;
}

export const shopApi = {
  categories(institute: string): Promise<ProductCategory[]> {
    return apiClient.get(`${root(institute)}/categories/`);
  },
  createCategory(institute: string, data: Partial<ProductCategory>): Promise<ProductCategory> {
    return apiClient.post(`${root(institute)}/categories/`, data);
  },
  updateCategory(
    institute: string,
    slug: string,
    data: Partial<ProductCategory>,
  ): Promise<ProductCategory> {
    return apiClient.patch(`${root(institute)}/categories/${slug}/`, data);
  },
  deleteCategory(institute: string, slug: string): Promise<void> {
    return apiClient.delete(`${root(institute)}/categories/${slug}/`);
  },
  products(institute: string, params?: ShopCatalogQuery): Promise<ProductPage> {
    const q = new URLSearchParams();
    if (params?.category) q.set("category", params.category);
    if (params?.q) q.set("q", params.q);
    if (params?.kind) q.set("kind", params.kind);
    if (params?.ordering) q.set("ordering", params.ordering);
    if (params?.page) q.set("page", String(params.page));
    const qs = q.toString();
    return apiClient.get(`${root(institute)}/products/${qs ? `?${qs}` : ""}`);
  },
  product(institute: string, slug: string): Promise<Product> {
    return apiClient.get(`${root(institute)}/products/${slug}/`);
  },
  createProduct(institute: string, data: ProductWrite | FormData): Promise<Product> {
    return apiClient.post(`${root(institute)}/products/`, data);
  },
  updateProduct(
    institute: string,
    slug: string,
    data: Partial<ProductWrite> | FormData,
  ): Promise<Product> {
    return apiClient.patch(`${root(institute)}/products/${slug}/`, data);
  },
  deleteProduct(institute: string, slug: string): Promise<void> {
    return apiClient.delete(`${root(institute)}/products/${slug}/`);
  },
  coupons(institute: string): Promise<Coupon[]> {
    return apiClient.get(`${root(institute)}/coupons/`);
  },
  createCoupon(institute: string, data: CouponWrite) {
    return apiClient.post(`${root(institute)}/coupons/`, data);
  },
  updateCoupon(institute: string, id: number, data: Partial<CouponWrite>) {
    return apiClient.patch(`${root(institute)}/coupons/${id}/`, data);
  },
  deleteCoupon(institute: string, id: number): Promise<void> {
    return apiClient.delete(`${root(institute)}/coupons/${id}/`);
  },
  cart(institute: string): Promise<Cart> {
    return apiClient.get(`${root(institute)}/cart/`);
  },
  addItem(
    institute: string,
    data: { slug?: string; product_id?: number; quantity?: number },
  ): Promise<Cart> {
    return apiClient.post(`${root(institute)}/cart/items/`, data);
  },
  updateItem(institute: string, id: number, quantity: number): Promise<Cart> {
    return apiClient.patch(`${root(institute)}/cart/items/${id}/`, { quantity });
  },
  removeItem(institute: string, id: number): Promise<Cart> {
    return apiClient.delete(`${root(institute)}/cart/items/${id}/`);
  },
  applyCoupon(institute: string, code: string): Promise<Cart> {
    return apiClient.post(`${root(institute)}/cart/coupon/`, { code });
  },
  removeCoupon(institute: string): Promise<Cart> {
    return apiClient.delete(`${root(institute)}/cart/coupon/`);
  },
  orders(institute: string): Promise<ShopOrder[]> {
    return apiClient.get(`${root(institute)}/orders/`);
  },
  order(institute: string, id: number): Promise<ShopOrder> {
    return apiClient.get(`${root(institute)}/orders/${id}/`);
  },
  checkout(institute: string, data: Partial<ShippingAddress>): Promise<ShopOrder> {
    return apiClient.post(`${root(institute)}/orders/`, data);
  },
  pay(institute: string, id: number, idempotencyKey: string): Promise<ShopOrder> {
    return apiClient.post(`${root(institute)}/orders/${id}/pay/`, {
      idempotency_key: idempotencyKey,
    });
  },
  gateway(institute: string, id: number): Promise<ShopGatewayStart> {
    return apiClient.post(`${root(institute)}/orders/${id}/gateway/`, {});
  },
  cancel(institute: string, id: number, reason = ""): Promise<ShopOrder> {
    return apiClient.post(`${root(institute)}/orders/${id}/cancel/`, { reason });
  },
  adminOrders(
    institute: string,
    params?: { status?: string; q?: string; page?: number; page_size?: number },
  ): Promise<ShopOrderPage> {
    const q = new URLSearchParams();
    if (params?.status) q.set("status", params.status);
    if (params?.q) q.set("q", params.q);
    if (params?.page) q.set("page", String(params.page));
    if (params?.page_size) q.set("page_size", String(params.page_size));
    const qs = q.toString();
    return apiClient.get(`${root(institute)}/admin/orders/${qs ? `?${qs}` : ""}`);
  },
  adminOrder(institute: string, id: number): Promise<ShopOrder> {
    return apiClient.get(`${root(institute)}/admin/orders/${id}/`);
  },
  updateAdminOrder(institute: string, id: number, data: ShopOrderUpdate): Promise<ShopOrder> {
    return apiClient.patch(`${root(institute)}/admin/orders/${id}/`, data);
  },
  refundAdminOrder(institute: string, id: number, reason = ""): Promise<ShopOrder> {
    return apiClient.post(`${root(institute)}/admin/orders/${id}/refund/`, { reason });
  },
  stats(institute: string): Promise<ShopStats> {
    return apiClient.get(`${root(institute)}/admin/stats/`);
  },
};
