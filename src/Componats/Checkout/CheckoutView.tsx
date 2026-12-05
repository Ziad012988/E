"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaArrowLeft,
  FaCity,
  FaHome,
  FaInfo,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaReceipt,
  FaWallet,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { createCheckoutSessionAction, createCashOrderAction } from "@/actions/shop.actions";
import FormField from "@/Componats/Checkout/FormField";
import OrderSummary from "@/Componats/Checkout/OrderSummary";
import PaymentOptions, { type PaymentMethod } from "@/Componats/Checkout/PaymentOptions";
import SavedAddresses from "@/Componats/Checkout/SavedAddresses";
import PageHeader from "@/Componats/Shared/PageHeader";
import { checkoutSchema, type CheckoutValues } from "@/Schema/Checkout.schema";
import type { CartResponse } from "@/types/cart.type";
import SectionCard from "../Shared/SectionCard";

// نفس ستايل الـ input/textarea جوه FormField
const controlClass = "w-full bg-transparent text-lg text-slate-900 outline-none placeholder:text-gray-400";

export default function CheckoutView({ cart }: { cart: CartResponse }) {
  const router = useRouter();
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [redirecting, setRedirecting] = useState(false); // بنفضل "Processing..." لحد ما نروح لـ Stripe

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({ resolver: zodResolver(checkoutSchema), mode: "onTouched" });

  async function onSubmit(values: CheckoutValues) {
    if (method === "cash") {
      // 1) كاش: بنعمل الأوردر على طول ونروح على صفحة الأوردرز
      const res = await createCashOrderAction(cart.cartId, {
        city: values.city,
        details: values.details,
        phone: values.phone,
      });
      if (!res.ok) return void toast.error(res.error);

      toast.success("Order placed successfully!");
      router.push("/orders?success=true");
      return;
    }

    // 2) أونلاين: بنعمل Stripe session ونحوّل المستخدم لرابطها
    const res = await createCheckoutSessionAction(cart.cartId, {
      city: values.city,
      details: values.details,
      phone: values.phone,
    });
    if (!res.ok) return void toast.error(res.error);

    setRedirecting(true);
    window.location.assign(res.data);
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-10 pb-16">
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]}
        icon={FaReceipt}
        title="Complete Your Order"
        subtitle="Review your items and complete your purchase"
        action={{ label: "Back to Cart", href: "/cart", icon: FaArrowLeft }}
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* ===== Shipping Address ===== */}
          <SectionCard icon={FaHome} title="Shipping Address" subtitle="Where should we deliver your order?">
            <SavedAddresses
              onSelect={(a) => {
                setValue("city", a.city, { shouldValidate: true });
                setValue("details", a.details, { shouldValidate: true });
                setValue("phone", a.phone, { shouldValidate: true });
              }}
            />

            <div className="mb-6 flex items-center gap-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <FaInfo size={14} />
              </span>
              <div>
                <p className="text-base font-medium text-blue-700">Delivery Information</p>
                <p className="text-sm text-blue-600">Please ensure your address is accurate for smooth delivery</p>
              </div>
            </div>

            <div className="space-y-6">
              <FormField label="City" icon={FaCity} error={errors.city?.message}>
                <input
                  {...register("city")}
                  placeholder="e.g. Cairo, Alexandria, Giza"
                  autoComplete="address-level2"
                  className={`${controlClass} h-[52px]`}
                />
              </FormField>

              <FormField label="Street Address" icon={FaMapMarkerAlt} error={errors.details?.message} multiline>
                <textarea
                  {...register("details")}
                  rows={3}
                  placeholder="Street name, building number, floor, apartment..."
                  autoComplete="street-address"
                  className={`${controlClass} resize-none py-3`}
                />
              </FormField>

              <FormField
                label="Phone Number"
                icon={FaPhoneAlt}
                error={errors.phone?.message}
                hint="Egyptian numbers only"
              >
                <input
                  {...register("phone")}
                  type="tel"
                  inputMode="numeric"
                  maxLength={11}
                  placeholder="01xxxxxxxxx"
                  autoComplete="tel"
                  className={`${controlClass} h-[52px]`}
                />
              </FormField>
            </div>
          </SectionCard>

          {/* ===== Payment Method ===== */}
          <SectionCard icon={FaWallet} title="Payment Method" subtitle="Choose how you'd like to pay">
            <PaymentOptions value={method} onChange={setMethod} />
          </SectionCard>
        </div>

        {/* ===== Order Summary ===== */}
        <div className="lg:sticky lg:top-4 lg:self-start">
          <OrderSummary cart={cart} method={method} loading={isSubmitting || redirecting} />
        </div>
      </form>
    </main>
  );
}
