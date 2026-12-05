"use client";

import Link from "next/link";
import { FaShoppingCart, FaArrowLeft } from "react-icons/fa";

interface EmptyCartProps {
  title?: string;
  text?: string;
}

export default function EmptyCart({ title = "Your cart is empty", text = "Looks like you haven&apos;t added anything to your cart yet. Start exploring our products!" }: EmptyCartProps) {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="relative">
        <span className="absolute inset-0 -m-3 rounded-full bg-green-50" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-500">
          <FaShoppingCart size={38} />
        </div>
      </div>

      <h1 className="mt-8 text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500">{text}</p>

      <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        <Link
          href="/products"
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-green-600 px-6 text-sm font-medium text-white shadow-[0_6px_16px_rgba(22,163,74,0.25)] transition hover:bg-green-700"
        >
          <FaShoppingCart size={16} />
          Start Shopping
        </Link>
        <Link
          href="/"
          className="flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-6 text-sm font-medium text-gray-800 transition hover:bg-gray-50"
        >
          <FaArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}