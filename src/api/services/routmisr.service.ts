import type { ProductType, Brand, SubCategory } from "@/types/product.type";
import type { CategoryType } from "@/types/category.type";

const API = "https://ecommerce.routemisr.com/api/v1";

type ApiEnvelope<T> = { data?: T; message?: string; token?: string; user?: unknown; [key: string]: unknown };
type RequestOptions = Omit<RequestInit, "body"> & { body?: unknown; token?: string; revalidate?: number };

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, token, revalidate, headers, ...init } = options;
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...(token ? { token, Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(revalidate === undefined ? {} : { next: { revalidate } }),
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const result = await response.json().catch(() => null) as ApiEnvelope<unknown> | null;
  if (!response.ok) throw new Error(result?.message || `Request failed (${response.status})`);
  return result as T;
}

function queryString(params: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value !== undefined && value !== "") query.set(key, String(value));
  return query.size ? `?${query.toString()}` : "";
}

export async function getAllProducts(params: { limit?: number; page?: number; keyword?: string; category?: string; brand?: string; sort?: string } = {}): Promise<ProductType[]> {
  try {
    const result = await request<ApiEnvelope<ProductType[]>>(`/products${queryString(params)}`, { revalidate: 1800 });
    return Array.isArray(result.data) ? result.data : [];
  } catch { return []; }
}

export async function getProductById(id: string): Promise<ProductType | null> {
  try {
    const result = await request<ApiEnvelope<ProductType>>(`/products/${encodeURIComponent(id)}`, { revalidate: 1800 });
    return result.data ?? null;
  } catch { return null; }
}

export async function getAllCategories(options: { limit?: number; page?: number; keyword?: string } = {}): Promise<CategoryType[]> {
  try {
    const result = await request<ApiEnvelope<CategoryType[]>>(`/categories${queryString(options)}`, { revalidate: 3600 });
    return Array.isArray(result.data) ? result.data : [];
  } catch { return []; }
}

export async function getCategoryById(id: string): Promise<CategoryType | null> {
  try {
    const result = await request<ApiEnvelope<CategoryType>>(`/categories/${encodeURIComponent(id)}`, { revalidate: 3600 });
    return result.data ?? null;
  } catch { return null; }
}

export async function getSubCategories(options: { categoryId?: string; limit?: number; page?: number } = {}): Promise<SubCategory[]> {
  try {
    const { categoryId, ...params } = options;
    const result = await request<ApiEnvelope<SubCategory[]>>(`${categoryId ? `/categories/${encodeURIComponent(categoryId)}/subcategories` : "/subcategories"}${queryString(params)}`, { revalidate: 3600 });
    return Array.isArray(result.data) ? result.data : [];
  } catch { return []; }
}

export async function getAllBrands(options: { limit?: number; page?: number; keyword?: string } = {}): Promise<Brand[]> {
  try {
    const result = await request<ApiEnvelope<Brand[]>>(`/brands${queryString(options)}`, { revalidate: 3600 });
    return Array.isArray(result.data) ? result.data : [];
  } catch { return []; }
}

export async function getBrandById(id: string): Promise<Brand | null> {
  try {
    const result = await request<ApiEnvelope<Brand>>(`/brands/${encodeURIComponent(id)}`, { revalidate: 3600 });
    return result.data ?? null;
  } catch { return null; }
}

export type ProductReview = { _id: string; review: string; rating: number; createdAt: string; user?: { name?: string } };
export async function getProductReviews(productId: string): Promise<ProductReview[]> {
  try {
    const result = await request<ApiEnvelope<ProductReview[]>>(`/products/${encodeURIComponent(productId)}/reviews`, { revalidate: 900 });
    return Array.isArray(result.data) ? result.data : [];
  } catch { return []; }
}

export type Address = { _id: string; name: string; details: string; phone: string; city: string };
export const accountApi = {
  signUp: (payload: { name: string; email: string; password: string; rePassword: string; phone: string }) => request<ApiEnvelope<unknown>>("/auth/signup", { method: "POST", body: payload }),
  signIn: (payload: { email: string; password: string }) => request<ApiEnvelope<unknown>>("/auth/signin", { method: "POST", body: payload }),
  forgotPassword: (email: string) => request<ApiEnvelope<unknown>>("/auth/forgotPasswords", { method: "POST", body: { email } }),
  verifyResetCode: (resetCode: string) => request<ApiEnvelope<unknown>>("/auth/verifyResetCode", { method: "POST", body: { resetCode } }),
  resetPassword: (email: string, newPassword: string) => request<ApiEnvelope<unknown>>("/auth/resetPassword", { method: "PUT", body: { email, newPassword } }),
  changePassword: (token: string, currentPassword: string, password: string, rePassword: string) => request<ApiEnvelope<unknown>>("/users/changeMyPassword", { method: "PUT", token, body: { currentPassword, password, rePassword } }),
  updateProfile: (token: string, payload: { name: string; email: string; phone: string }) => request<ApiEnvelope<unknown>>("/users/updateMe", { method: "PUT", token, body: payload }),
  getAddresses: (token: string) => request<ApiEnvelope<Address[]>>("/addresses", { token }),
  addAddress: (token: string, address: Omit<Address, "_id">) => request<ApiEnvelope<Address>>("/addresses", { method: "POST", token, body: address }),
  deleteAddress: (token: string, id: string) => request<ApiEnvelope<unknown>>(`/addresses/${encodeURIComponent(id)}`, { method: "DELETE", token }),
  getWishlist: (token: string) => request<ApiEnvelope<ProductType[]>>("/wishlist", { token }),
  toggleWishlist: (token: string, productId: string) => request<ApiEnvelope<unknown>>("/wishlist", { method: "POST", token, body: { productId } }),
  removeWishlistItem: (token: string, productId: string) => request<ApiEnvelope<unknown>>(`/wishlist/${encodeURIComponent(productId)}`, { method: "DELETE", token }),
  getCart: (token: string) => request<ApiEnvelope<unknown>>("/cart", { token }),
  addCartItem: (token: string, productId: string) => request<ApiEnvelope<unknown>>("/cart", { method: "POST", token, body: { productId } }),
  setCartItemCount: (token: string, productId: string, count: number) => request<ApiEnvelope<unknown>>(`/cart/${encodeURIComponent(productId)}`, { method: "PUT", token, body: { count } }),
  removeCartItem: (token: string, productId: string) => request<ApiEnvelope<unknown>>(`/cart/${encodeURIComponent(productId)}`, { method: "DELETE", token }),
  clearCart: (token: string) => request<ApiEnvelope<unknown>>("/cart", { method: "DELETE", token }),
  getOrders: (token: string, userId: string) => request<ApiEnvelope<unknown[]>>(`/orders/user/${encodeURIComponent(userId)}`, { token }),
  createCashOrder: (token: string, cartId: string, shippingAddress: Record<string, string>) => request<ApiEnvelope<unknown>>(`/orders/${encodeURIComponent(cartId)}`, { method: "POST", token, body: { shippingAddress } }),
  createCheckoutSession: (token: string, cartId: string, url: string) => request<ApiEnvelope<unknown>>(`/orders/checkout-session/${encodeURIComponent(cartId)}${queryString({ url })}`, { method: "POST", token }),
  getReviews: (token: string) => request<ApiEnvelope<ProductReview[]>>("/reviews", { token }),
  getReview: (token: string, id: string) => request<ApiEnvelope<ProductReview>>(`/reviews/${encodeURIComponent(id)}`, { token }),
  addReview: (token: string, payload: { product: string; rating: number; review: string }) => request<ApiEnvelope<ProductReview>>("/reviews", { method: "POST", token, body: payload }),
  updateReview: (token: string, id: string, payload: { rating: number; review: string }) => request<ApiEnvelope<ProductReview>>(`/reviews/${encodeURIComponent(id)}`, { method: "PUT", token, body: payload }),
  deleteReview: (token: string, id: string) => request<ApiEnvelope<unknown>>(`/reviews/${encodeURIComponent(id)}`, { method: "DELETE", token }),
};
