"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Loader2, Truck, ShieldCheck, CreditCard } from "lucide-react";
import toast from "react-hot-toast";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const paymentStatus = searchParams.get("payment_status");
  const [verification, setVerification] = useState<{
    status: "loading" | "success" | "failed";
    orderId: string | null;
  }>({ status: "loading", orderId: null });

  useEffect(() => {
    if (!sessionId) return;

    const currentSessionId = sessionId;
    let cancelled = false;
    async function verifyPayment() {
      try {
        const response = await fetch(`/api/checkout/verify?session_id=${encodeURIComponent(currentSessionId)}`);
        const data = await response.json();
        if (!cancelled) {
          setVerification({
            status: data.success ? "success" : "failed",
            orderId: data.success ? data.orderId ?? null : null,
          });
          if (!data.success) toast.error(data.message || "Payment verification failed");
        }
      } catch {
        if (!cancelled) {
          setVerification({ status: "failed", orderId: null });
          toast.error("Could not verify payment status");
        }
      }
    }

    void verifyPayment();
    return () => { cancelled = true; };
  }, [sessionId]);

  const status = sessionId
    ? verification.status
    : paymentStatus === "failed" || paymentStatus === "cancelled"
      ? "failed"
      : "success";
  const orderId = sessionId ? verification.orderId : searchParams.get("order_id");

  if (status === "loading") {
    return (
      <main className="store-page wrap">
        <div className="checkout-success loading">
          <Loader2 className="animate-spin text-green-600" size={48} />
          <h2 className="mt-4 text-xl font-semibold text-slate-900">Verifying your payment...</h2>
          <p className="mt-2 text-gray-600">Please wait while we confirm your order</p>
        </div>
      </main>
    );
  }

  return (
    <main className="store-page wrap">
      <div className={`checkout-success ${status}`}>
        {status === "success" ? (
          <>
            <div className="success-icon">
              <CheckCircle className="text-green-600" size={64} />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-slate-900">Order Confirmed!</h1>
            <p className="mt-2 text-gray-600">
              Thank you for your order. Your payment has been processed successfully.
            </p>
            {orderId && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="text-sm text-green-800">
                  <strong>Order ID:</strong> {orderId}
                </p>
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100">
                <div className="p-2 bg-green-100 rounded-full">
                  <Truck className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Fast Delivery</p>
                  <p className="text-sm text-gray-600">Your order will be shipped soon</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100">
                <div className="p-2 bg-blue-100 rounded-full">
                  <ShieldCheck className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Secure Payment</p>
                  <p className="text-sm text-gray-600">Your payment is protected</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100">
                <div className="p-2 bg-purple-100 rounded-full">
                  <CreditCard className="text-purple-600" size={20} />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Order Tracking</p>
                  <p className="text-sm text-gray-600">Track your order in real-time</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/profile/orders"
                className="button-primary full-button"
              >
                View Order Details
              </Link>
              <Link href="/products" className="button-primary full-button bg-gray-100 text-gray-800 hover:bg-gray-200">
                Continue Shopping
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="error-icon">
              <CheckCircle className="text-red-600" size={64} strokeWidth={2} />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-slate-900">Payment Not Completed</h1>
            <p className="mt-2 text-gray-600">
              We could not confirm your payment. This could be due to a timeout or cancellation.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/checkout" className="button-primary full-button">
                Try Again
              </Link>
              <Link href="/cart" className="button-primary full-button bg-gray-100 text-gray-800 hover:bg-gray-200">
                Back to Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
