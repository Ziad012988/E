import Link from "next/link";
import ProductGallery from "@/Componats/MyProduct/ProductGallery/ProductGallery";

import {
  FiChevronRight,
  FiRotateCcw,
  FiAlertCircle,
  FiHome,
  FiShoppingBag,
} from "react-icons/fi";
import { FaHome, FaShieldAlt, FaShippingFast } from "react-icons/fa";
import YouMayAlsoLike from "@/Componats/MyProduct/MayAlsoLike/MayAlso";
import type { ProductType } from "@/types/product.type";
import { getProductReviews } from "@/api/services/routmisr.service";
import ProductActions from "@/Componats/MyProduct/ProductActions";
import ProductTabs from "@/Componats/MyProduct/ProductTabs";
import Stars from "@/Componats/MyProduct/Stars";

const perks = [
  {
    icon: <FaShippingFast size={18} />,
    title: "Free Delivery",
    text: "Orders over $50",
  },
  {
    icon: <FiRotateCcw size={20} />,
    title: "30 Days Return",
    text: "Money back",
  },
  {
    icon: <FaShieldAlt size={16} />,
    title: "Secure Payment",
    text: "100% Protected",
  },
];

export async function ProductDetailsPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;

  async function getProductDetails(): Promise<ProductType | null> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`,
        { next: { revalidate: 3600 } },
      );
      if (!res.ok) return null;
      const data = await res.json();
      return data.data ?? null;
    } catch {
      return null;
    }
  }

  const myProduct = await getProductDetails();

  /* ===================== ERROR STATE ===================== */
  if (!myProduct) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="relative">
          <span className="absolute inset-0 -m-3 rounded-full bg-red-50" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-500">
            <FiAlertCircle size={38} />
          </div>
        </div>

        <h1 className="mt-8 text-2xl font-bold text-slate-900 sm:text-3xl">
          We couldn&apos;t load this product
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500">
          The product may have been removed or the link is incorrect. It could
          also be a temporary connection problem, so please try again in a
          moment.
        </p>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/products"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-green-600 px-6 text-sm font-medium text-white shadow-[0_6px_16px_rgba(22,163,74,0.25)] transition hover:bg-green-700"
          >
            <FiShoppingBag size={16} />
            Browse Products
          </Link>
          <Link
            href="/"
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-6 text-sm font-medium text-gray-800 transition hover:bg-gray-50"
          >
            <FiHome size={16} />
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const reviews = await getProductReviews(id);

  /* ===================== PAGE ===================== */
  return (
    <main className="mx-auto w-full max-w-[1500px] px-4 pb-14">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-x-2 gap-y-1 py-5 text-[13px] text-gray-500"
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 transition hover:text-green-600"
        >
          <FaHome size={12} />
          Home
        </Link>
        <FiChevronRight size={14} className="text-gray-400" />
        <Link href="/products" className="transition hover:text-green-600">
          {myProduct.category.name}
        </Link>
        <FiChevronRight size={14} className="text-gray-400" />
        <Link href="/products" className="transition hover:text-green-600">
          {myProduct.subcategory[0]?.name}
        </Link>
        <FiChevronRight size={14} className="text-gray-400" />
        <span className="font-medium text-slate-900">{myProduct.title}</span>
      </nav>
      {/* Gallery + info */}
      <section className="mt-2 grid grid-cols-1 gap-8 lg:grid-cols-[25%_minmax(0,1fr)]">
        <div className="[&>*]:h-full">
          <ProductGallery
            imageCover={myProduct.imageCover}
            images={myProduct.images}
            title={myProduct.title}
          />
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700">
              {myProduct.category.name}
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-700">
              {myProduct.brand.name}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-slate-900">
            {myProduct.title}
          </h1>

          <div className="mt-2 flex items-center gap-3">
            <Stars rating={myProduct.ratingsAverage} size={18} />
            <span className="text-sm text-gray-600">
              {myProduct.ratingsAverage} ({myProduct.ratingsQuantity} reviews)
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3">
            {myProduct.priceAfterDiscount !== undefined &&
            myProduct.priceAfterDiscount < myProduct.price ? (
              <>
                <span className="text-3xl font-bold text-green-600">
                  {myProduct.priceAfterDiscount} EGP
                </span>
                <span className="text-lg font-medium text-gray-400 line-through">
                  {myProduct.price} EGP
                </span>
                <span className="rounded bg-[#e5173f] px-2 py-1 text-sm font-semibold leading-none text-white">
                  -
                  {Math.round(
                    ((myProduct.price - myProduct.priceAfterDiscount) /
                      myProduct.price) *
                      100,
                  )}
                  %
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-slate-900">
                {myProduct.price} EGP
              </span>
            )}
          </div>

          <div className="mt-6">
            {myProduct.quantity > 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-sm font-medium text-green-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                In Stock
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-sm font-medium text-red-500">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                Out of Stock
              </span>
            )}
          </div>

          <hr className="my-6 border-gray-100" />

          <p className="text-lg leading-relaxed text-gray-600">
            {myProduct.description}
          </p>

          <ProductActions product={myProduct} />

          <hr className="my-6 border-gray-100" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {perks.map(({ icon, title, text }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  {icon}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-medium text-slate-900">{title}</p>
                  <p className="text-sm text-gray-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Tabs: لازم الاسم product بالظبط */}
      <ProductTabs product={myProduct} reviews={reviews} />
      <YouMayAlsoLike
        categoryId={myProduct.category._id}
        currentProductId={myProduct._id}
      />{" "}
    </main>
  );
}

export default ProductDetailsPage;
