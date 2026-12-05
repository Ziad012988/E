"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { FaBox, FaShieldAlt, FaStar, FaTruck } from "react-icons/fa";
import { FiCheck, FiRotateCcw } from "react-icons/fi";
import Stars from "@/Componats/MyProduct/Stars";
import type { ProductType } from "@/types/product.type";

// الشكل المتوقع لكل مراجعة جاية من getProductReviews
interface ReviewItem {
  _id: string;
  review: string;
  rating: number;
  createdAt?: string;
  user?: { name?: string };
}

type TabId = "details" | "reviews" | "shipping";

// نسب أشرطة التقييم زي الفيديو (ثابتة)
const ratingBreakdown = [
  { star: 5, percent: 25 },
  { star: 4, percent: 60 },
  { star: 3, percent: 25 },
  { star: 2, percent: 5 },
  { star: 1, percent: 5 },
];

const shippingSections: { title: string; icon: IconType; items: string[] }[] = [
  {
    title: "Shipping Information",
    icon: FaTruck,
    items: [
      "Free shipping on orders over $50",
      "Standard delivery: 3-5 business days",
      "Express delivery available (1-2 business days)",
      "Track your order in real-time",
    ],
  },
  {
    title: "Returns & Refunds",
    icon: FiRotateCcw,
    items: [
      "30-day hassle-free returns",
      "Full refund or exchange available",
      "Free return shipping on defective items",
      "Easy online return process",
    ],
  },
];

const keyFeatures = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
];

export default function ProductTabs({
  product,
  reviews,
}: {
  product: ProductType;
  reviews: ReviewItem[];
}) {
  // التاب المفتوح دلوقتي
  const [activeTab, setActiveTab] = useState<TabId>("details");
  
  if (!product) return null;

  const tabs: { id: TabId; label: string; icon: IconType }[] = [
    { id: "details", label: "Product Details", icon: FaBox },
    {
      id: "reviews",
      label: `Reviews (${product.ratingsQuantity})`,
      icon: FaStar,
    },
    { id: "shipping", label: "Shipping & Returns", icon: FaTruck },
  ];

  return (
    <section className="mt-14 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
      {/* ===== شريط التابات ===== */}
      <div
        role="tablist"
        className="flex overflow-x-auto border-b border-gray-100 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(id)}
              className={`flex shrink-0 items-center gap-2.5 border-b-2 px-6 py-4 text-base font-medium transition-colors ${
                isActive
                  ? "border-green-600 bg-green-50/50 text-green-600"
                  : "border-transparent text-gray-600 hover:bg-gray-50 hover:text-green-600"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          );
        })}
      </div>

      {/* ===== محتوى التاب ===== */}
      <div role="tabpanel" className="p-6">
        {/* ---------- Product Details ---------- */}
        {activeTab === "details" && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              About this Product
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-gray-600">
              {product.description}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-4">
                <h3 className="text-base font-medium text-slate-900">
                  Product Information
                </h3>
                <dl className="mt-3 flex flex-col gap-1 text-base">
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Category</dt>
                    <dd className="text-right font-medium text-slate-900">
                      {product.category.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Subcategory</dt>
                    <dd className="text-right font-medium text-slate-900">
                      {product.subcategory[0]?.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Brand</dt>
                    <dd className="text-right font-medium text-slate-900">
                      {product.brand.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-gray-500">Items Sold</dt>
                    <dd className="text-right font-medium text-slate-900">
                      {product.sold}+ sold
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <h3 className="text-base font-medium text-slate-900">
                  Key Features
                </h3>
                <ul className="mt-3 flex flex-col gap-1 text-base text-gray-600">
                  {keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <FiCheck size={16} className="shrink-0 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ---------- Reviews ---------- */}
        {activeTab === "reviews" && (
          <div>
            <div className="flex flex-col items-center gap-8 md:flex-row">
              {/* الملخص */}
              <div className="shrink-0 text-center">
                <p className="text-5xl font-bold text-slate-900">
                  {product.ratingsAverage}
                </p>
                <div className="mt-3 flex justify-center">
                  <Stars rating={product.ratingsAverage} size={18} />
                </div>
                <p className="mt-2 text-base text-gray-600">
                  Based on {product.ratingsQuantity} reviews
                </p>
              </div>

              {/* أشرطة التقييم */}
              <div className="flex w-full flex-1 flex-col gap-2">
                {ratingBreakdown.map(({ star, percent }) => (
                  <div key={star} className="flex items-center gap-3">
                    <span className="w-8 text-sm text-gray-600">
                      {star} star
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="h-full rounded-full bg-yellow-400"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="w-10 text-sm text-gray-600">
                      {percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <hr className="mt-8 border-gray-100" />

            {/* قايمة المراجعات أو حالة الفراغ */}
            {reviews.length === 0 ? (
              <div className="flex flex-col items-center py-14 text-center">
                <FaStar size={40} className="text-gray-300" />
                <p className="mt-4 text-base text-gray-500">No reviews yet</p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {reviews.map((item) => (
                  <li key={item._id} className="flex gap-4 py-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg font-semibold text-green-600">
                      {(item.user?.name ?? "U").charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3">
                        <p className="text-base font-medium text-slate-900">
                          {item.user?.name ?? "Anonymous"}
                        </p>
                        {item.createdAt && (
                          <span className="text-sm text-gray-500">
                            {new Date(item.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </span>
                        )}
                      </div>
                      <div className="mt-1">
                        <Stars rating={item.rating} size={14} />
                      </div>
                      <p className="mt-2 text-base leading-relaxed text-gray-600">
                        {item.review}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* ---------- Shipping & Returns ---------- */}
        {activeTab === "shipping" && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {shippingSections.map(({ title, icon: Icon, items }) => (
                <div
                  key={title}
                  className="rounded-lg bg-linear-to-br from-green-50 to-green-100 p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                      <Icon size={20} />
                    </span>
                    <h3 className="text-base font-semibold text-slate-900">
                      {title}
                    </h3>
                  </div>
                  <ul className="mt-4 flex flex-col gap-2 text-base text-slate-700">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <FiCheck
                          size={16}
                          className="shrink-0 text-green-600"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 rounded-lg bg-gray-50 p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-200 text-slate-700">
                <FaShieldAlt size={22} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Buyer Protection Guarantee
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Get a full refund if your order doesn&apos;t arrive or
                  isn&apos;t as described. We ensure your shopping experience is
                  safe and secure.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
