"use client";
import React from "react";
import { useCommerce } from "@/lib/commerce";
import { FiPlus } from "react-icons/fi";
import { FaRegStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { FiEye } from "react-icons/fi";
import { FiRefreshCw } from "react-icons/fi";
import { FiHeart } from "react-icons/fi";
import { ProductType } from "@/types/product.type";
import toast from "react-hot-toast";

export default function ProductCard({ products, gridClassName = "" }: { products: ProductType[]; gridClassName?: string }) {
  const { addToCart, toggleWishlist, wishlist } = useCommerce();
  return (
    <section className="w-full px-4 py-8">
      {products.length === 0 ? (
        <p className="py-16 text-center text-gray-500">
          No products available right now.
        </p>
      ) : (
        <div className={`mx-auto grid max-w-[1500px] grid-cols-1 gap-3 px-0 sm:grid-cols-2 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:gap-5 ${gridClassName}`}>
          {products.map((product) => (
            <article
              key={product.id}
              className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(15,23,42,0.12)]"
            >
              {/* Image */}
              <Link
              href={`/products/${product._id}`}
               className="relative block h-[230px] w-full shrink-0 sm:h-[205px] xl:h-[235px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageCover}
                  alt={product.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </Link>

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
              <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  aria-label="Add to wishlist"
                  onClick={() => { const saved = wishlist.some((item) => item._id === product._id); toggleWishlist(product); toast.success(saved ? "Removed from wishlist" : "Added to wishlist"); }}
                  className={`flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12)] transition hover:text-red-500 active:scale-95 ${wishlist.some((item) => item._id === product._id) ? "text-red-500" : "text-gray-700"}`}
                >
                  <FiHeart size={15} fill={wishlist.some((item) => item._id === product._id) ? "currentColor" : "none"} />
                </button>
                <button
                  type="button"
                  aria-label="Compare"
                  onClick={() => toast.success("Added to compare list")}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow-[0_2px_6px_rgba(0,0,0,0.12)] transition hover:text-green-600 active:scale-95"
                >
                  <FiRefreshCw size={15} />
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
                <p className="text-xs text-gray-500">{product.category?.name}</p>

                <Link
                  href={`/products/${product._id}`}
                  className="mt-1 line-clamp-2 text-base font-medium leading-6 text-gray-800 transition hover:text-green-600"
                >
                  {product.title}
                </Link>

                {/* Rating */}
                <div className="mt-1 flex items-center">
                  <div className="flex items-center gap-0.5 text-[#f5c518]">
                    {product.ratingsAverage >= 1 ? (
                      <FaStar size={16} />
                    ) : product.ratingsAverage >= 0.5 ? (
                      <FaStarHalfAlt size={16} />
                    ) : (
                      <FaRegStar size={16} />
                    )}
                    {product.ratingsAverage >= 2 ? (
                      <FaStar size={16} />
                    ) : product.ratingsAverage >= 1.5 ? (
                      <FaStarHalfAlt size={16} />
                    ) : (
                      <FaRegStar size={16} />
                    )}
                    {product.ratingsAverage >= 3 ? (
                      <FaStar size={16} />
                    ) : product.ratingsAverage >= 2.5 ? (
                      <FaStarHalfAlt size={16} />
                    ) : (
                      <FaRegStar size={16} />
                    )}
                    {product.ratingsAverage >= 4 ? (
                      <FaStar size={16} />
                    ) : product.ratingsAverage >= 3.5 ? (
                      <FaStarHalfAlt size={16} />
                    ) : (
                      <FaRegStar size={16} />
                    )}
                    {product.ratingsAverage >= 5 ? (
                      <FaStar size={16} />
                    ) : product.ratingsAverage >= 4.5 ? (
                      <FaStarHalfAlt size={16} />
                    ) : (
                      <FaRegStar size={16} />
                    )}
                  </div>
                  <span className="ml-2 text-xs text-gray-500">
                    {product.ratingsAverage} ({product.ratingsQuantity})
                  </span>
                </div>

                {/* Price + add to cart */}
                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                  <div className="flex min-w-0 flex-nowrap items-baseline gap-x-1.5 whitespace-nowrap">
                    {product.priceAfterDiscount !== undefined &&
                    product.priceAfterDiscount < product.price ? (
                      <>
                        <span className="text-lg font-bold text-[#22b24c]">
                          {product.priceAfterDiscount} EGP
                        </span>
                        <span className="text-xs font-medium text-gray-500 line-through">
                          {product.price} EGP
                        </span>
                      </>
                    ) : (
                      <span className="text-lg font-bold text-slate-900">
                        {product.price} EGP
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label="Add to cart"
                    onClick={() => { addToCart(product); toast.success("Added to cart"); }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#22b24c] text-white transition hover:bg-[#1c9a40] active:scale-95"
                  >
                    <FiPlus size={20} strokeWidth={2.5} />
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
