import { redirect } from "next/navigation";
import { FaShoppingBag } from "react-icons/fa";
import { getUserOrders } from "@/api/services/shop.service";
import EmptyCart from "@/Componats/Cart/EmptyCart";
import OrderCard from "@/Componats/Orders/OrderCard";
import PageHeader from "@/Componats/Shared/PageHeader";
import { getApiToken } from "@/lib/api-token";
import type { Order } from "@/types/order.type";

export default async function OrdersPage() {
  if (!(await getApiToken())) redirect("/login");

  let orders: Order[];
  try {
    orders = await getUserOrders();
  } catch {
    return (
      <EmptyCart
        title="We couldn't load your orders"
        text="Something went wrong while loading your orders. Please try again in a moment."
      />
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-10 pb-16">
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "My Orders" }]}
        icon={FaShoppingBag}
        title="My Orders"
        subtitle={`Track and manage your ${orders.length} ${orders.length === 1 ? "order" : "orders"}`}
        action={{ label: "Continue Shopping", href: "/products", icon: FaShoppingBag }}
      />

      {orders.length === 0 ? (
        <p className="mt-16 text-center text-base text-gray-500">You haven&apos;t placed any orders yet.</p>
      ) : (
        <div className="mt-10 space-y-6">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </div>
      )}
    </main>
  );
}