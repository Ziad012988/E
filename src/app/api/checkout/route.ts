import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOption";
import { accountApi } from "@/api/services/routmisr.service";
import { NextResponse } from "next/server";

type CheckoutSessionResponse = {
  data?: {
    session?: { url?: string; id?: string };
    url?: string;
    id?: string;
  };
  [key: string]: unknown;
};

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.apiToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { cartId, shippingAddress } = await req.json();

    if (!cartId || !shippingAddress) {
      return NextResponse.json(
        { error: "Cart ID and shipping address are required" },
        { status: 400 }
      );
    }

    // Get the user's cart first to verify it exists and get the cart ID
    const cartResponse = await accountApi.getCart(session.apiToken);
    const cartData = cartResponse.data as { _id?: string } | null;

    if (!cartData) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const actualCartId = cartData._id || cartId;

    // Create checkout session for online payment
    // The API expects a return URL for success/cancel
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const result = await accountApi.createCheckoutSession(
      session.apiToken,
      actualCartId,
      `${baseUrl}/checkout/success`
    ) as CheckoutSessionResponse;

    const sessionData = result.data;
    const checkoutUrl = sessionData?.session?.url || sessionData?.url;
    const sessionId = sessionData?.session?.id || sessionData?.id;

    return NextResponse.json({
      success: true,
      session: sessionData,
      checkoutUrl,
      sessionId,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Checkout failed" },
      { status: 500 }
    );
  }
}