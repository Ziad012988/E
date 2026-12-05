import { OrdersPage } from "@/Componats/Storefront";
import { requireAuth } from "@/lib/require-auth";

export const metadata = { title: "My Orders | FreshCart" };
export default async function Page() {
  const session = await requireAuth("/profile/orders");
  return <OrdersPage userName={session.user?.name || "FreshCart User"} />;
}
