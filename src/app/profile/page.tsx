import { ProfilePage } from "@/Componats/Storefront";
import { requireAuth } from "@/lib/require-auth";
export const metadata = { title: "My Account | FreshCart" };
export default async function Page() { const session = await requireAuth("/profile"); return <ProfilePage page="profile" userName={session.user?.name || "FreshCart User"} email={session.user?.email || ""} />; }
