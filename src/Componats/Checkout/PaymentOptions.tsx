import { FaCheck, FaCreditCard, FaMoneyBillWave, FaShieldAlt } from "react-icons/fa";

export type PaymentMethod = "cash" | "card";

export default function PaymentOptions({
  value,
  onChange,
}: {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}) {
  const isCash = value === "cash";
  const isCard = value === "card";

  return (
    <div className="space-y-4">
      {/* ===== Cash on Delivery ===== */}
      <button
        type="button"
        role="radio"
        aria-checked={isCash}
        onClick={() => onChange("cash")}
        className={`flex w-full items-center gap-4 rounded-xl border-2 p-5 text-left transition ${
          isCash ? "border-green-500 bg-green-50" : "border-gray-200 bg-white hover:border-gray-300"
        }`}
      >
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${
            isCash ? "bg-linear-to-br from-green-400 to-green-600 text-white" : "bg-gray-100 text-gray-400"
          }`}
        >
          <FaMoneyBillWave size={22} />
        </span>
        <span className="flex-1">
          <span className={`block text-lg font-semibold ${isCash ? "text-green-700" : "text-slate-900"}`}>
            Cash on Delivery
          </span>
          <span className="block text-base text-gray-500">Pay when your order arrives at your doorstep</span>
        </span>
        <Radio checked={isCash} />
      </button>

      {/* ===== Pay Online ===== */}
      <button
        type="button"
        role="radio"
        aria-checked={isCard}
        onClick={() => onChange("card")}
        className={`flex w-full items-center gap-4 rounded-xl border-2 p-5 text-left transition ${
          isCard
            ? "border-green-500 bg-linear-to-r from-green-50 to-blue-50"
            : "border-gray-200 bg-white hover:border-gray-300"
        }`}
      >
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${
            isCard ? "bg-linear-to-br from-green-400 to-blue-500 text-white" : "bg-gray-100 text-gray-400"
          }`}
        >
          <FaCreditCard size={22} />
        </span>
        <span className="flex-1">
          <span className={`block text-lg font-semibold ${isCard ? "text-green-700" : "text-slate-900"}`}>
            Pay Online
          </span>
          <span className="block text-base text-gray-500">
            Secure payment with Credit/Debit Card via Stripe
          </span>
          <span className="mt-2 flex items-center gap-2">
            <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-blue-700 ring-1 ring-gray-200">
              VISA
            </span>
            <span className="flex items-center rounded bg-white px-1.5 py-1 ring-1 ring-gray-200">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="-ml-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
            </span>
            <span className="rounded bg-blue-500 px-1.5 py-0.5 text-[9px] font-bold text-white">AMEX</span>
          </span>
        </span>
        <Radio checked={isCard} />
      </button>

      {/* ===== Secure & Encrypted ===== */}
      <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
          <FaShieldAlt size={18} />
        </span>
        <div>
          <p className="text-base font-medium text-green-800">Secure &amp; Encrypted</p>
          <p className="text-sm text-green-600">Your payment info is protected with 256-bit SSL encryption</p>
        </div>
      </div>
    </div>
  );
}

// الدايرة اللي على اليمين: فاضية أو خضرا بعلامة صح
function Radio({ checked }: { checked: boolean }) {
  return checked ? (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
      <FaCheck size={12} />
    </span>
  ) : (
    <span className="h-7 w-7 shrink-0 rounded-full border-2 border-gray-200" />
  );
}