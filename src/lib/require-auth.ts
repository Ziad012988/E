import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/next-auth/authOption";

export async function requireAuth(callbackUrl: string) {
  const session = await getServerSession(authOptions);
  if (!session) redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  return session;
}
