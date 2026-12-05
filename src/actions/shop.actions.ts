"use server";

import { revalidatePath } from "next/cache";
import {
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  getAddresses,
  createCashOrder,
  createCheckoutSession,
  getUserOrders,
} from "@/api/services/shop.service";
import type { CartResponse, Order, SavedAddress, ShippingAddress } from "@/types";

export type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string };

export async function getCartAction(): Promise<ActionResult<CartResponse | null>> {
  try {
    const cart = await getCart();
    return { ok: true, data: cart };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to fetch cart" };
  }
}

export async function updateQuantityAction(productId: string, count: number): Promise<ActionResult<CartResponse>> {
  try {
    const cart = await updateCartItem(productId, count) as CartResponse;
    revalidatePath("/cart");
    return { ok: true, data: cart };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to update quantity" };
  }
}

export async function removeItemAction(productId: string): Promise<ActionResult<CartResponse>> {
  try {
    const cart = await removeCartItem(productId) as CartResponse;
    revalidatePath("/cart");
    return { ok: true, data: cart };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to remove item" };
  }
}

export async function clearCartAction(): Promise<ActionResult<CartResponse>> {
  try {
    const cart = await clearCart() as CartResponse;
    revalidatePath("/cart");
    return { ok: true, data: cart };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to clear cart" };
  }
}

export async function getAddressesAction(): Promise<ActionResult<SavedAddress[]>> {
  try {
    const addresses = await getAddresses();
    return { ok: true, data: addresses };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to fetch addresses" };
  }
}

export async function createCashOrderAction(
  cartId: string,
  shippingAddress: ShippingAddress,
): Promise<ActionResult<Order>> {
  try {
    const order = await createCashOrder(cartId, shippingAddress) as Order;
    revalidatePath("/cart");
    revalidatePath("/orders");
    return { ok: true, data: order };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to create order" };
  }
}

export async function createCheckoutSessionAction(
  cartId: string,
  shippingAddress: ShippingAddress,
): Promise<ActionResult<string>> {
  try {
    const origin = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    // Route's checkout-session endpoint redirects the customer to this URL
    // after the hosted card payment is completed.
    const returnUrl = new URL("/products", origin).toString();
    const url = await createCheckoutSession(cartId, returnUrl, shippingAddress);
    return { ok: true, data: url };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to create checkout session" };
  }
}

export async function getUserOrdersAction(): Promise<ActionResult<Order[]>> {
  try {
    const orders = await getUserOrders();
    return { ok: true, data: orders };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to fetch orders" };
  }
}
