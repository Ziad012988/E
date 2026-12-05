"use client";

import { useEffect, useState } from "react";
import { FaBookmark, FaMapMarkerAlt } from "react-icons/fa";
import { getAddressesAction } from "@/actions/shop.actions";
import type { SavedAddress } from "@/types/order.type";

/**
 * - أثناء التحميل: skeleton (زي الفيديو)
 * - لو مفيش عناوين محفوظة أو حصل خطأ: القسم كله بيختفي
 * - الضغط على عنوان بيملا الفورم
 */
export default function SavedAddresses({ onSelect }: { onSelect: (address: SavedAddress) => void }) {
  const [addresses, setAddresses] = useState<SavedAddress[] | null>(null); // null = لسه بيحمّل
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getAddressesAction().then((res) => {
      if (active) setAddresses(res.ok ? res.data : []);
    });
    return () => {
      active = false;
    };
  }, []);

  if (addresses && addresses.length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold text-slate-900">
        <FaBookmark size={16} className="text-green-500" />
        Saved Addresses
      </h3>

      <div className="space-y-3">
        {addresses === null
          ? [0, 1].map((i) => (
              <div
                key={i}
                className="flex animate-pulse items-center gap-4 rounded-xl border border-gray-100 p-5"
              >
                <div className="h-10 w-10 rounded-xl bg-gray-100" />
                <div className="flex-1 space-y-3">
                  <div className="h-3 w-24 rounded-full bg-gray-100" />
                  <div className="h-3 w-full rounded-full bg-gray-100" />
                  <div className="h-3 w-1/4 rounded-full bg-gray-100" />
                </div>
              </div>
            ))
          : addresses.map((address) => {
              const selected = selectedId === address._id;
              return (
                <button
                  key={address._id}
                  type="button"
                  onClick={() => {
                    setSelectedId(address._id);
                    onSelect(address);
                  }}
                  className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition ${
                    selected
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                    <FaMapMarkerAlt size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-slate-900">{address.name}</span>
                    <span className="block truncate text-sm text-gray-500">
                      {address.details}, {address.city}
                    </span>
                  </span>
                </button>
              );
            })}
      </div>
    </div>
  );
}