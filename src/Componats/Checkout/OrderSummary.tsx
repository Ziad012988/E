import Image from "next/image";
import { FaBoxOpen, FaShieldAlt, FaShoppingBag, FaTruck } from "react-icons/fa";
import type { PaymentMethod } from "@/Componats/Checkout/PaymentOptions";
import { calcTotals, formatNumber } from "@/lib/shipping";
import type { CartResponse } from "@/types/cart.type";
import SectionCard from "../Shared/SectionCard";

export default function OrderSummary({
  cart,
  method,
  loading,
}: {
  cart: CartResponse;
  method: PaymentMethod;
  loading: boolean;
}) {
  const items = cart.data.products;
  const { subtotal, shipping, total } = calcTotals(cart.data.totalCartPrice);

  return (
    <SectionCard
      icon={FaShoppingBag}
      title="Order Summary"
      subtitle={`${items.length} ${items.length === 1 ? "item" : "items"}`}
    >
      {/* المنتجات */}
      <ul className="max-h-72 space-y-3 overflow-y-auto">
        {items.map(({ _id, count, price, product }) => (
          <li key={_id} className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <div className="relative h-14 w-14 shrink-0 rounded-lg bg-white">
              <Image
                src={product.imageCover}
                alt={product.title}
                fill
                sizes="56px"
                className="object-contain p-1"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-base font-medium text-slate-900">{product.title}</p>
              <p className="text-sm text-gray-500">
                {count} × {formatNumber(price)} EGP
              </p>
            </div>
            <p className="font-bold text-slate-900">{formatNumber(price * count)}</p>
          </li>
        ))}
      </ul>

      {/* الأسعار */}
      <dl className="mt-5 space-y-3 border-t border-gray-100 pt-5 text-lg text-gray-600">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd className="font-medium text-slate-900">{formatNumber(subtotal)} EGP</dd>
        </div>
        <div className="flex justify-between">
          <dt className="flex items-center gap-2">
            <FaTruck size={16} className="text-gray-400" />
            Shipping
          </dt>
          <dd className="font-medium text-slate-900">{shipping === 0 ? "Free" : `${shipping} EGP`}</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="text-xl font-bold text-slate-900">Total</span>
        <span className="text-3xl font-bold text-green-600">
          {formatNumber(total)} <span className="text-base font-medium text-gray-500">EGP</span>
        </span>
      </div>

      {/* زرار الإرسال: بيتغير حسب طريقة الدفع */}
      <button
        type="submit"
        disabled={loading}
        className="mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-green-500 to-green-600 text-lg font-semibold text-white shadow-lg shadow-green-600/25 transition hover:from-green-600 hover:to-green-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-dotted border-white" />
            Processing...
          </>
        ) : method === "cash" ? (
          <>
            <FaShoppingBag size={16} />
            Place Order
          </>
        ) : (
          <>
            <FaShieldAlt size={16} />
            Proceed to Payment
          </>
        )}
      </button>

      <div className="mt-5 flex items-center justify-center gap-3 border-t border-gray-100 pt-5 text-sm text-gray-600">
        <span className="flex items-center gap-1.5">
          <FaShieldAlt className="text-green-500" />
          Secure
        </span>
        <span className="h-4 w-px bg-gray-200" />
        <span className="flex items-center gap-1.5">
          <FaTruck className="text-blue-500" />
          Fast Delivery
        </span>
        <span className="h-4 w-px bg-gray-200" />
        <span className="flex items-center gap-1.5">
          <FaBoxOpen className="text-orange-500" />
          Easy Returns
        </span>
      </div>
    </SectionCard>
  );
}