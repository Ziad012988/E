import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOption";
import { accountApi } from "@/api/services/routmisr.service";
import { NextRequest, NextResponse } from "next/server";

type CartData = { _id?: string; id?: string } | null;

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.apiToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { shippingAddress, items } = await req.json();

    if (!shippingAddress || !items?.length) {
      return NextResponse.json(
        { error: "Shipping address and items are required" },
        { status: 400 }
      );
    }

    // Get user's cart
    const cartResponse = await accountApi.getCart(session.apiToken);
    const cartData = cartResponse.data as CartData;

    if (!cartData) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Create cash order
    const result = await accountApi.createCashOrder(
      session.apiToken,
      cartData._id || cartData.id || "current",
      shippingAddress
    );

    return NextResponse.json({ success: true, order: result.data });
  } catch (error) {
    console.error("Cash order error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create order" },
      { status: 500 }
    );
  }
}