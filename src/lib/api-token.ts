import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOption";

/**
 * بيجيب توكن الـ API (اللي بيتبعت في header اسمه token) من كوكي next-auth.
 * اسم الخاصية لازم يطابق اللي بيتخزن في jwt callback داخل authOption.ts.
 */
export async function getApiToken(): Promise<string | null> {
  const session = await getServerSession(authOptions);
  return session?.apiToken ?? null;
}

/** الـ API محتاج userId في طلب الأوردرات، وهو موجود جوه التوكن نفسه */
export function getUserIdFromToken(token: string): string | null {
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
    return payload.id ?? null;
  } catch {
    return null;
  }
}
