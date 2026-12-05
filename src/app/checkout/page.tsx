import { redirect } from "next/navigation";
import { getCart } from "@/api/services/shop.service";
import CheckoutView from "@/Componats/Checkout/CheckoutView";
import { getApiToken } from "@/lib/api-token";
import type { CartResponse } from "@/types/cart.type";

export default async function CheckoutPage() {
  if (!(await getApiToken())) {
    redirect(`/login?callbackUrl=${encodeURIComponent("/checkout")}`);
  }

  let cart: CartResponse | null = null;
  try {
    cart = await getCart();
  } catch {
    redirect("/cart"); // صفحة الكارت بتعرض رسالة الخطأ
  }

  // مفيش حاجة تتشتري → ارجع للكارت
  if (!cart || cart.data.products.length === 0) redirect("/cart");

  return <CheckoutView cart={cart} />;
}
