import { ProfilePage } from "@/Componats/Storefront";
import { requireAuth } from "@/lib/require-auth";
export const metadata = { title: "My Addresses | FreshCart" };
export default async function Page() { const session = await requireAuth("/profile/addresses"); return <ProfilePage page="addresses" userName={session.user?.name || "FreshCart User"} email={session.user?.email || ""} />; }
