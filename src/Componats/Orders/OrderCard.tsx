"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaChevronDown,
  FaClock,
  FaCreditCard,
  FaListAlt,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaShoppingBag,
} from "react-icons/fa";
import { formatNumber } from "@/lib/shipping";
import type { Order } from "@/types/order.type";

// timeZone ثابتة عشان تاريخ السيرفر يطابق تاريخ المتصفح (من غير hydration error)
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Africa/Cairo",
  });

export default function OrderCard({ order }: { order: Order }) {
  const [open, setOpen] = useState(false);

  const itemsCount = order.cartItems.reduce((sum, item) => sum + item.count, 0);
  const extraProducts = order.cartItems.length - 1; // الشارة "+4" على الصورة
  const firstProduct = order.cartItems[0]?.product;
  const delivered = order.isDelivered;
  const PayIcon = order.paymentMethodType === "card" ? FaCreditCard : FaMoneyBillWave;
  const shippingPrice = order.shippingPrice ?? 0;

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      {/* ===== الجزء الأساسي ===== */}
      <div className="flex flex-col gap-5 p-6 sm:flex-row">
        {/* صورة أول منتج */}
        <div className="relative h-28 w-28 shrink-0 rounded-2xl bg-gray-50 p-3">
          {firstProduct && (
            <Image
              src={firstProduct.imageCover}
              alt={firstProduct.title}
              fill
              sizes="112px"
              className="object-contain p-3"
            />
          )}
          {extraProducts > 0 && (
            <span className="absolute -top-2 -right-2 flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-800 px-1.5 text-xs font-bold text-white">
              +{extraProducts}
            </span>
          )}
        </div>

        {/* البيانات */}
        <div className="min-w-0 flex-1">
          <span
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-1 text-sm font-medium ${
              delivered ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
            }`}
          >
            {delivered ? <FaCheckCircle size={14} /> : <FaClock size={14} />}
            {delivered ? "Delivered" : "Processing"}
          </span>

          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            <span className="mr-1 text-gray-400">#</span>
            {order.id}
          </h3>

          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-gray-500">
            <span className="flex items-center gap-2">
              <FaCalendarAlt size={14} className="text-gray-400" />
              {formatDate(order.createdAt)}
            </span>
            <Dot />
            <span className="flex items-center gap-2">
              <FaShoppingBag size={14} className="text-gray-400" />
              {itemsCount} {itemsCount === 1 ? "item" : "items"}
            </span>
            {order.shippingAddress?.city && (
              <>
                <Dot />
                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt size={14} className="text-gray-400" />
                  {order.shippingAddress.city}
                </span>
              </>
            )}
          </p>

          <p className="mt-4 text-3xl font-bold text-slate-900">
            {formatNumber(order.totalOrderPrice)}{" "}
            <span className="text-base font-medium text-gray-400">EGP</span>
          </p>
        </div>

        {/* أيقونة طريقة الدفع + زرار Details */}
        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
            <PayIcon size={16} />
          </span>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 items-center gap-2 rounded-xl bg-gray-100 px-5 text-base font-medium text-slate-800 transition hover:bg-gray-200"
          >
            {open ? "Hide" : "Details"}
            <FaChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {/* ===== التفاصيل (بتفتح وتقفل) ===== */}
      {open && (
        <div className="border-t border-gray-100 bg-gray-50/40 p-6">
          <h4 className="flex items-center gap-3 text-base font-semibold text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-600">
              <FaListAlt size={14} />
            </span>
            Order Items
          </h4>

          <ul className="mt-4 space-y-3">
            {order.cartItems.map(({ _id, count, price, product }) => (
              <li
                key={_id}
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4"
              >
                <div className="relative h-14 w-14 shrink-0 rounded-lg bg-gray-50">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    sizes="56px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-lg text-slate-900">{product.title}</p>
                  <p className="text-base text-gray-500">
                    {count} × {formatNumber(price)} EGP
                  </p>
                </div>
                <p className="text-right text-xl font-bold text-slate-900">
                  {formatNumber(price * count)}
                  <span className="block text-sm font-medium text-gray-400">EGP</span>
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* عنوان التوصيل */}
            <div className="rounded-xl border border-gray-100 bg-white p-5">
              <h4 className="flex items-center gap-3 text-base font-semibold text-slate-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <FaMapMarkerAlt size={14} />
                </span>
                Delivery Address
              </h4>
              <div className="mt-3 space-y-1 text-base text-gray-600">
                <p className="font-medium text-slate-900">{order.shippingAddress?.city}</p>
                <p>{order.shippingAddress?.details}</p>
                {order.shippingAddress?.phone && (
                  <p className="flex items-center gap-2 pt-1">
                    <FaPhoneAlt size={12} className="text-gray-400" />
                    {order.shippingAddress.phone}
                  </p>
                )}
              </div>
            </div>

            {/* ملخص الأوردر */}
            <div className="rounded-xl border border-amber-100 bg-amber-50 p-5">
              <h4 className="flex items-center gap-3 text-base font-semibold text-slate-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white">
                  <FaClock size={14} />
                </span>
                Order Summary
              </h4>
              <dl className="mt-3 space-y-1.5 text-base text-gray-600">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-slate-900">{formatNumber(order.totalOrderPrice)} EGP</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Shipping</dt>
                  <dd className="font-medium text-slate-900">
                    {shippingPrice === 0 ? "Free" : `${formatNumber(shippingPrice)} EGP`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-amber-200 pt-2 text-lg font-bold text-slate-900">
                  <dt>Total</dt>
                  <dd>{formatNumber(order.totalOrderPrice + shippingPrice)} EGP</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-gray-300" />;
}