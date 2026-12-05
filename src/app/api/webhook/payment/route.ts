import { NextRequest, NextResponse } from "next/server";

type WebhookData = Record<string, unknown>;

function asRecord(value: unknown): WebhookData {
  return value !== null && typeof value === "object" ? value as WebhookData : {};
}

function asId(value: unknown): string | undefined {
  return typeof value === "string" || typeof value === "number" ? String(value) : undefined;
}

// This endpoint handles payment gateway webhooks
// The payment provider (Paymob, Stripe, etc.) will call this URL after payment completion
export async function POST(req: NextRequest) {
  try {
    const body = asRecord(await req.json());

    console.log("Payment webhook received:", body);

    // Handle different payment events
    const type = body.type;
    const data = asRecord(body.data);

    switch (type) {
      case "payment.succeeded":
      case "checkout.session.completed":
        // Payment successful - update order status
        await handleSuccessfulPayment(data);
        break;

      case "payment.failed":
      case "checkout.session.expired":
        // Payment failed - update order status
        await handleFailedPayment(data);
        break;

      default:
        console.log("Unhandled webhook type:", type);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

async function handleSuccessfulPayment(data: WebhookData) {
  try {
    // Extract order information from webhook data
    // The structure depends on the payment provider
    const metadata = asRecord(data.metadata);
    const orderId = asId(data.order_id) ?? asId(metadata.order_id) ?? asId(data.cart_id);
    const transactionId = asId(data.id) ?? asId(data.transaction_id);

    if (!orderId) {
      console.warn("No order ID in webhook data");
      return;
    }

    // Here you would typically:
    // 1. Update order status in database to "paid"
    // 2. Clear user's cart
    // 3. Send confirmation email
    // 4. Trigger fulfillment process

    console.log(`Payment successful for order ${orderId}, transaction ${transactionId}`);

    // If using the Route API, you might need to call an endpoint to confirm
    // await accountApi.confirmOrder(token, orderId, transactionId);
  } catch (error) {
    console.error("Failed to handle successful payment:", error);
  }
}

async function handleFailedPayment(data: WebhookData) {
  try {
    const metadata = asRecord(data.metadata);
    const orderId = asId(data.order_id) ?? asId(metadata.order_id) ?? asId(data.cart_id);

    if (!orderId) {
      console.warn("No order ID in failed payment webhook");
      return;
    }

    // Handle failed payment:
    // 1. Update order status to "failed"
    // 2. Notify user
    // 3. Release inventory if reserved

    console.log(`Payment failed for order ${orderId}`);
  } catch (error) {
    console.error("Failed to handle failed payment:", error);
  }
}
