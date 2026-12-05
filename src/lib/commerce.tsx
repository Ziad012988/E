"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ProductType } from "@/types/product.type";

type CartLine = { product: ProductType; quantity: number };
export type OrderRecord = { id: string; items: CartLine[]; total: number; createdAt: string; paymentMethod: string };
type CommerceState = {
  cart: CartLine[];
  wishlist: ProductType[];
  orders: OrderRecord[];
  addToCart: (product: ProductType, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  toggleWishlist: (product: ProductType) => void;
  placeOrder: (paymentMethod: string) => void;
};

const CommerceContext = createContext<CommerceState | null>(null);
const CART_KEY = "freshcart-cart-v1";
const WISHLIST_KEY = "freshcart-wishlist-v1";
const ORDERS_KEY = "freshcart-orders-v1";

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<ProductType[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setCart(JSON.parse(localStorage.getItem(CART_KEY) || "[]"));
        setWishlist(JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]"));
        setOrders(JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"));
      } catch {
        setCart([]);
        setWishlist([]);
        setOrders([]);
      }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [cart, wishlist, orders, ready]);

  const value = useMemo<CommerceState>(() => ({
    cart,
    wishlist,
    orders,
    addToCart: (product, quantity = 1) => setCart((current) => {
      const existing = current.find((line) => line.product._id === product._id);
      return existing
        ? current.map((line) => line.product._id === product._id ? { ...line, quantity: line.quantity + quantity } : line)
        : [...current, { product, quantity }];
    }),
    setQuantity: (id, quantity) => setCart((current) => current.map((line) => line.product._id === id ? { ...line, quantity: Math.max(1, quantity) } : line)),
    removeFromCart: (id) => setCart((current) => current.filter((line) => line.product._id !== id)),
    toggleWishlist: (product) => setWishlist((current) => current.some((item) => item._id === product._id) ? current.filter((item) => item._id !== product._id) : [...current, product]),
    placeOrder: (paymentMethod) => {
      if (!cart.length) return;
      const total = cart.reduce((sum, line) => sum + (line.product.priceAfterDiscount || line.product.price) * line.quantity, 0);
      const order: OrderRecord = { id: `FC-${Date.now().toString().slice(-8)}`, items: cart, total: total + (total < 500 ? 45 : 0), createdAt: new Date().toISOString(), paymentMethod };
      setOrders((current) => [order, ...current]);
      setCart([]);
    },
  }), [cart, wishlist, orders, ready]);

  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>;
}

export function useCommerce() {
  const value = useContext(CommerceContext);
  if (!value) throw new Error("useCommerce must be used inside CommerceProvider");
  return value;
}
