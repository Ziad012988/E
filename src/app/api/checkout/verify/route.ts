import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOption";
import { accountApi } from "@/api/services/routmisr.service";
import { NextRequest, NextResponse } from "next/server";

type OrderResponse = {
  data?: Array<{ _id?: string; id?: string }>;
  [key: string]: unknown;
};

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.apiToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const sessionId = req.nextUrl.searchParams.get("session_id");
    if (!sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    // Verify payment with the backend
    // Note: The actual API endpoint might differ based on the provider
    // This is a placeholder - you may need to adjust based on actual API
    const result = await accountApi.getOrders(session.apiToken, session.user?.id || "") as OrderResponse;

    return NextResponse.json({
      success: true,
      orderId: result.data?.[0]?._id || result.data?.[0]?.id,
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Verification failed" },
      { status: 500 }
    );
  }
}