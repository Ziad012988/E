"use client";

import Link from "next/link";
import { useState } from "react";
import { useCommerce } from "@/lib/commerce";
import type { ProductType } from "@/types/product.type";
import { FiHeart, FiMinus, FiPlus, FiShoppingCart, FiZap } from "react-icons/fi";
import toast from "react-hot-toast";

export default function ProductActions({ product }: { product: ProductType }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart, toggleWishlist, wishlist } = useCommerce();
  const price = product.priceAfterDiscount && product.priceAfterDiscount < product.price ? product.priceAfterDiscount : product.price;
  const saved = wishlist.some((item) => item._id === product._id);
  const add = () => { addToCart(product, quantity); setAdded(true); toast.success(`${product.title} added to cart`); window.setTimeout(() => setAdded(false), 2200); };
  return <>
    <p className="mt-5 text-xs font-medium text-gray-700">Quantity</p>
    <div className="mt-2 flex items-center gap-3"><div className="flex h-10 w-32 items-center justify-between rounded-lg border border-gray-200 px-3"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((n) => Math.max(1, n - 1))} className="text-gray-500 hover:text-green-600"><FiMinus size={16}/></button><span className="text-sm font-medium text-slate-900">{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((n) => Math.min(Math.max(1, product.quantity), n + 1))} className="text-gray-700 hover:text-green-600"><FiPlus size={16}/></button></div><span className="text-xs text-gray-500">{product.quantity} available</span></div>
    <div className="mt-5 flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3.5"><span className="text-sm text-gray-600">Total Price:</span><span className="text-lg font-bold text-green-600">{(price * quantity).toFixed(2)} EGP</span></div>
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"><button type="button" onClick={add} disabled={!product.quantity} className="flex h-11 items-center justify-center gap-2 rounded-lg bg-green-600 text-sm font-medium text-white shadow-[0_6px_16px_rgba(22,163,74,0.25)] transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"><FiShoppingCart size={16}/>{added ? "Added to Cart" : "Add to Cart"}</button><Link href="/cart" onClick={add} className="flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 text-sm font-medium text-white transition hover:bg-slate-800"><FiZap size={16}/>Buy Now</Link></div>
    <div className="mt-3 flex gap-3"><button type="button" onClick={() => { toggleWishlist(product); toast.success(saved ? "Removed from wishlist" : "Added to wishlist"); }} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 transition hover:bg-gray-50"><FiHeart size={16} className={saved ? "fill-rose-500 text-rose-500" : ""}/>{saved ? "Saved to Wishlist" : "Add to Wishlist"}</button></div>
    {added && <p role="status" className="mt-2 text-center text-xs font-medium text-green-700">This product is in your cart. <Link className="underline" href="/cart">View cart</Link></p>}
  </>;
}
