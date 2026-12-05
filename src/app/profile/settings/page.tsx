import { ProfilePage } from "@/Componats/Storefront";
import { requireAuth } from "@/lib/require-auth";
export const metadata = { title: "Account Settings | FreshCart" };
export default async function Page() { const session = await requireAuth("/profile/settings"); return <ProfilePage page="settings" userName={session.user?.name || "FreshCart User"} email={session.user?.email || ""} />; }
