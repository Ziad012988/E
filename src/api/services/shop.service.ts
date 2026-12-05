// ⚠️ ده ملف سيرفر بس: بيقرأ التوكن من كوكي next-auth. متستوردوش جوه "use client".
import { getApiToken, getUserIdFromToken } from "@/lib/api-token";
import type { CartResponse } from "@/types/cart.type";
import type { Order, SavedAddress, ShippingAddress } from "@/types/order.type";

const BASE = "https://ecommerce.routemisr.com/api/v1";

/** كل الطلبات بتعدي من هنا: بتضيف التوكن وبترمي Error برسالة السيرفر */
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getApiToken();
  if (!token) throw new Error("Please sign in first");

  const res = await fetch(`${BASE}${path}`, {
    ...init,
    cache: "no-store",
    headers: { "Content-Type": "application/json", token },
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) throw new Error(json?.message ?? "Something went wrong, please try again");
  return json as T;
}

/* ===================== Cart ===================== */

// السيرفر بيرجّع 404 لو مفيش كارت لسه، فنعتبرها "كارت فاضي" بدل ما نعرضها كخطأ
export async function getCart(): Promise<CartResponse | null> {
  try {
    return await request<CartResponse>("/cart");
  } catch (e) {
    if (e instanceof Error && /no cart/i.test(e.message)) return null;
    throw e;
  }
}

export const updateCartItem = (productId: string, count: number) =>
  request(`/cart/${productId}`, { method: "PUT", body: JSON.stringify({ count }) });

export const removeCartItem = (productId: string) =>
  request(`/cart/${productId}`, { method: "DELETE" });

export const clearCart = () => request("/cart", { method: "DELETE" });

/* ===================== Orders ===================== */

// دفع كاش عند الاستلام
export const createCashOrder = (cartId: string, shippingAddress: ShippingAddress) =>
  request(`/orders/${cartId}`, { method: "POST", body: JSON.stringify({ shippingAddress }) });

// دفع أونلاين: بيرجّع رابط صفحة Stripe
export async function createCheckoutSession(
  cartId: string,
  returnUrl: string,
  shippingAddress: ShippingAddress,
): Promise<string> {
  const data = await request<{ session: { url: string } }>(
    `/orders/checkout-session/${cartId}?url=${encodeURIComponent(returnUrl)}`,
    { method: "POST", body: JSON.stringify({ shippingAddress }) },
  );
  return data.session.url;
}

export async function getUserOrders(): Promise<Order[]> {
  const token = await getApiToken();
  const userId = token ? getUserIdFromToken(token) : null;
  if (!userId) throw new Error("Please sign in first");

  const data = await request<Order[] | { data: Order[] }>(`/orders/user/${userId}`);
  return Array.isArray(data) ? data : (data.data ?? []);
}

/* ===================== Addresses ===================== */

export async function getAddresses(): Promise<SavedAddress[]> {
  const data = await request<{ data: SavedAddress[] }>("/addresses");
  return data.data ?? [];
}
