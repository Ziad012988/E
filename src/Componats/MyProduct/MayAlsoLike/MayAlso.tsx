"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiHeart,
  FiEye,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { useCommerce } from "@/lib/commerce";
import toast from "react-hot-toast";
import type { ProductType } from "@/types/product.type";

interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

interface Product {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  imageCover: string;
  images: string[];
  price: number;
  priceAfterDiscount?: number;
  quantity: number;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  brand: Brand;
  category: Category;
  subcategory: SubCategory[];
  createdAt: string;
  updatedAt: string;
}

export default function YouMayAlsoLike({
  categoryId,
  currentProductId,
}: {
  categoryId: string;
  currentProductId: string;
}) {
  const { addToCart, toggleWishlist, wishlist } = useCommerce();
  const sliderRef = useRef<HTMLDivElement>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [atStart, setAtStart] = useState<boolean>(true);
  const [atEnd, setAtEnd] = useState<boolean>(true);

  // enable / disable the arrows according to the scroll position
  const updateButtons = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    setAtStart(slider.scrollLeft <= 4);
    setAtEnd(slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 4);
  }, []);

  // fetch related products (same category, without the current one)
  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setRelatedProducts([]);

    async function getRelatedProducts() {
      try {
        const res = await fetch(
          `https://ecommerce.routemisr.com/api/v1/products?category[in]=${categoryId}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Failed to load related products");
        const data = await res.json();
        const products = Array.isArray(data.data) ? (data.data as ProductType[]) : [];
        setRelatedProducts(
          products
            .filter((item) => item._id !== currentProductId)
            .slice(0, 10) as Product[],
        );
      } catch {
        if (!controller.signal.aborted) setRelatedProducts([]);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    getRelatedProducts();
    return () => controller.abort();
  }, [categoryId, currentProductId]);

  // recalculate arrows after the cards render and when the window resizes
  useEffect(() => {
    updateButtons();
    window.addEventListener("resize", updateButtons);
    return () => window.removeEventListener("resize", updateButtons);
  }, [relatedProducts, updateButtons]);

  function slide(direction: "prev" | "next") {
    const slider = sliderRef.current;
    if (!slider) return;
    // move one full "page" of visible cards (+ the 12px gap)
    const distance = slider.clientWidth + 12;
    slider.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  if (!isLoading && relatedProducts.length === 0) return null;

  return (
    <section className="mt-12">
      {/* Header + arrows */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1.5 rounded-full bg-linear-to-b from-green-400 to-green-600" />
          <h2 className="text-2xl font-bold leading-none text-slate-900">
            You May Also <span className="text-green-600">Like</span>
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous"
            disabled={isLoading || atStart}
            onClick={() => slide("prev")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-gray-100"
          >
            <FiChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next"
            disabled={isLoading || atEnd}
            onClick={() => slide("next")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-gray-100"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="mt-5 h-72 animate-pulse rounded-lg bg-gray-100" />
      ) : (
        <div
          ref={sliderRef}
          onScroll={updateButtons}
          className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-0.5 pb-4 pt-1 [scrollbar-none] [&::-webkit-scrollbar]:hidden"
        >
          {relatedProducts.map((product) => (
            <article
              key={product._id}
              className="group relative flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(15,23,42,0.12)] md:w-[calc((100%-36px)/4)] lg:w-[calc((100%-48px)/5)]"
            >
              {/* Image */}
              <div className="relative h-44 w-full shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageCover}
                  alt={product.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </div>

              {/* Discount badge */}
              {product.priceAfterDiscount !== undefined &&
              product.priceAfterDiscount < product.price ? (
                <span className="absolute left-3 top-3 rounded bg-[#e5173f] px-2 py-1 text-xs font-semibold leading-none text-white">
                  -
                  {Math.round(
                    ((product.price - product.priceAfterDiscount) /
                      product.price) *
                      100,
                  )}
                  %
                </span>
              ) : null}

              {/* Action buttons */}
              <div className="absolute right-3 top-3 z-20 flex flex-col gap-1.5">
                <button
                  type="button"
                  aria-label={wishlist.some((item) => item._id === product._id) ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={wishlist.some((item) => item._id === product._id)}
                  onClick={() => {
                    const saved = wishlist.some((item) => item._id === product._id);
                    toggleWishlist(product as ProductType);
                    toast.success(saved ? "Removed from wishlist" : "Added to wishlist");
                  }}
                  className={`flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12)] transition hover:text-red-500 active:scale-95 ${wishlist.some((item) => item._id === product._id) ? "text-red-500" : "text-gray-700"}`}
                >
                  <FiHeart size={15} fill={wishlist.some((item) => item._id === product._id) ? "currentColor" : "none"} />
                </button>
                <Link
                  aria-label="Quick view"
                  href={`/products/${product._id}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow-[0_2px_6px_rgba(0,0,0,0.12)] transition hover:text-green-600 active:scale-95"
                >
                  <FiEye size={15} />
                </Link>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs text-gray-500">
                  {product.category?.name ?? "FreshCart"}
                </p>

                <Link
                  href={`/products/${product._id}`}
                  className="mt-1 line-clamp-2 text-sm font-medium leading-5 text-gray-800 transition after:absolute after:inset-0 hover:text-green-600"
                >
                  {product.title}
                </Link>

                <div className="mt-1 flex items-center">
                  <div className="flex items-center gap-0.5 text-[#f5c518]">
                    {product.ratingsAverage >= 1 ? (
                      <FaStar size={13} />
                    ) : product.ratingsAverage >= 0.5 ? (
                      <FaStarHalfAlt size={13} />
                    ) : (
                      <FaRegStar size={13} />
                    )}
                    {product.ratingsAverage >= 2 ? (
                      <FaStar size={13} />
                    ) : product.ratingsAverage >= 1.5 ? (
                      <FaStarHalfAlt size={13} />
                    ) : (
                      <FaRegStar size={13} />
                    )}
                    {product.ratingsAverage >= 3 ? (
                      <FaStar size={13} />
                    ) : product.ratingsAverage >= 2.5 ? (
                      <FaStarHalfAlt size={13} />
                    ) : (
                      <FaRegStar size={13} />
                    )}
                    {product.ratingsAverage >= 4 ? (
                      <FaStar size={13} />
                    ) : product.ratingsAverage >= 3.5 ? (
                      <FaStarHalfAlt size={13} />
                    ) : (
                      <FaRegStar size={13} />
                    )}
                    {product.ratingsAverage >= 5 ? (
                      <FaStar size={13} />
                    ) : product.ratingsAverage >= 4.5 ? (
                      <FaStarHalfAlt size={13} />
                    ) : (
                      <FaRegStar size={13} />
                    )}
                  </div>
                  <span className="ml-1.5 text-[11px] text-gray-500">
                    {product.ratingsAverage} ({product.ratingsQuantity})
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                  <div className="flex min-w-0 flex-nowrap items-baseline gap-x-1.5 whitespace-nowrap">
                    {product.priceAfterDiscount !== undefined &&
                    product.priceAfterDiscount < product.price ? (
                      <>
                        <span className="text-base font-bold text-green-600">
                          {product.priceAfterDiscount} EGP
                        </span>
                        <span className="text-[11px] font-medium text-gray-500 line-through">
                          {product.price} EGP
                        </span>
                      </>
                    ) : (
                      <span className="text-base font-bold text-slate-900">
                        {product.price} EGP
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label="Add to cart"
                    disabled={product.quantity < 1}
                    onClick={() => {
                      if (product.quantity < 1) return;
                      addToCart(product as ProductType);
                      toast.success("Added to cart");
                    }}
                    className="relative z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    <FiPlus size={18} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
