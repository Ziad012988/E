"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useCommerce } from "@/lib/commerce";
import {
  FaGift,
  FaHeadset,
  FaRegAddressCard,
  FaShoppingCart,
  FaTruck,
} from "react-icons/fa";
import {
  FiChevronDown,
  FiHeadphones,
  FiHeart,
  FiLogOut,
  FiMail,
  FiMenu,
  FiPhone,
  FiSearch,
  FiUser,
  FiUserPlus,
  FiX,
} from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const { cart, wishlist } = useCommerce();
  const { data: session, status } = useSession();
  const userName = session?.user?.name ?? session?.user?.email ?? "My Account";
  const isLoggedIn = status === "authenticated";
  const wishlistCount = wishlist.length;
  const cartCount = cart.length;

  const links = [
    { label: "Home", href: "/", hasMenu: false },
    { label: "Shop", href: "/products", hasMenu: false },
    { label: "Categories", href: "/categories", hasMenu: true },
    { label: "Brands", href: "/brands", hasMenu: false },
  ];

  const categoryLinks = [
    { label: "All Categories", href: "/categories" },
    { label: "Electronics", href: "/categories/6439d2d167d9aa4ca970649f" },
    { label: "Women's Fashion", href: "/categories/6439d58a0049ad0b52b9003f" },
    { label: "Men's Fashion", href: "/categories/6439d5b90049ad0b52b90048" },
    { label: "Beauty & Health", href: "/categories/6439d30b67d9aa4ca97064b1" },
  ];

  const close = () => setIsOpen(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setIsOpen(false);
    };

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`relative z-50 w-full bg-white transition-all duration-300 ${isScrolled ? "shadow-sm" : ""}`}>
      {/* =====================================================
          1) DESKTOP (from 1024px)
      ===================================================== */}
      <div className="hidden lg:block">
        {/* ---------- TOP BAR ---------- */}
        <div className="border-b border-gray-100 bg-green-50">
          <div className="mx-auto flex h-10 max-w-[1320px] items-center justify-between px-4 text-sm text-gray-600">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <FaTruck className="text-green-600" size={14} />
                Free Shipping on Orders 500 EGP
              </span>
              <span className="flex items-center gap-2">
                <FaGift className="text-green-600" size={14} />
                New Arrivals Daily
              </span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="tel:+18001234567"
                className="flex items-center gap-2 transition hover:text-green-600"
              >
                <FiPhone size={14} />
                +1 (800) 123-4567
              </a>
              <a
                href="mailto:support@freshcart.com"
                className="flex items-center gap-2 transition hover:text-green-600"
              >
                <FiMail size={14} />
                support@freshcart.com
              </a>

              <span className="mx-2 h-5 w-px bg-gray-200" />

              {isLoggedIn ? (
                <>
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 text-gray-700 transition hover:text-green-600"
                  >
                    <FiUser size={14} />
                    {userName}
                  </Link>
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-2 text-gray-700 transition hover:text-red-600"
                  >
                    <FiLogOut size={14} />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="flex items-center gap-2 text-gray-700 transition hover:text-green-600"
                  >
                    <FiUser size={14} />
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="flex items-center gap-2 text-gray-700 transition hover:text-green-600"
                  >
                    <FiUserPlus size={14} />
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ---------- MAIN NAV ---------- */}
        <div className="border-b border-gray-100 bg-white sticky top-0 z-40">
          <div className="mx-auto flex h-18 max-w-[1320px] items-center gap-8 px-4">
            {/* LOGO */}
            <Link href="/" className="mr-1.5 flex shrink-0 items-center gap-1.5">
              <FaShoppingCart className="text-green-600" size={30} />
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                FreshCart
              </span>
            </Link>

            {/* SEARCH BAR */}
            <form action="/products" className="relative min-w-0 max-w-md flex-1">
              <input
                type="text"
                name="keyword"
                placeholder="Search for products, brands and more..."
                className="h-11 w-full rounded-full border border-gray-200 bg-white pl-5 pr-14 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-0.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700"
              >
                <FiSearch size={18} />
              </button>
            </form>

            {/* NAV LINKS + CATEGORIES DROPDOWN */}
            <nav className="flex items-center gap-6 whitespace-nowrap text-base font-medium text-gray-800">
              {links.map((link) =>
                link.hasMenu ? (
                  <div key={link.label} className="group relative">
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 transition group-hover:text-green-600"
                    >
                      {link.label}
                      <FiChevronDown
                        size={14}
                        className="text-gray-700 transition-transform duration-200 group-hover:rotate-180"
                      />
                    </Link>

                    <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100">
                      <ul className="w-56 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-lg">
                        {categoryLinks.map((cat) => (
                          <li key={cat.label}>
                            <Link
                              href={cat.href}
                              className="block px-4 py-2.5 text-base font-normal text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                            >
                              {cat.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-2 transition hover:text-green-600"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            {/* RIGHT SIDE ICONS */}
            <div className="ml-auto flex items-center gap-6">
              {/* SUPPORT */}
              <Link
                href="/contact"
                className="flex items-center gap-2 border-r border-gray-200 pr-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <FaHeadset size={16} />
                </span>
                <span className="whitespace-nowrap text-xs leading-tight">
                  <span className="block text-gray-400">Support</span>
                  <span className="block font-semibold text-gray-800">24/7 Help</span>
                </span>
              </Link>

              {/* WISHLIST */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative text-gray-700 transition hover:text-green-600"
              >
                <FiHeart size={22} />
                {wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* CART */}
              <Link
                href="/cart"
                aria-label="Cart"
                className="relative text-gray-700 transition hover:text-green-600"
              >
                <FaShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-green-600 px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* USER */}
              {status === "loading" ? null : isLoggedIn ? (
                <Link href="/profile" aria-label={userName} className="text-gray-700 transition hover:text-green-600">
                  <FaRegAddressCard size={22} />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="flex h-10 items-center gap-2 rounded-full bg-green-600 px-5 text-base font-semibold text-white transition hover:bg-green-700"
                >
                  <FiUser size={14} />
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          2) MOBILE & TABLET (below 1024px)
      ===================================================== */}
      <div className="lg:hidden">
        {/* TOP BAR - MOBILE */}
        <div className="border-b border-gray-100 bg-white sticky top-0 z-40">
          <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4">
            <Link href="/" className="flex items-center gap-1.5">
              <FaShoppingCart className="text-green-600" size={24} />
              <span className="text-xl font-bold tracking-tight text-gray-900">FreshCart</span>
            </Link>

            <div className="flex items-center gap-4">
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative text-gray-700"
              >
                <FiHeart size={22} />
                {wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                aria-label="Cart"
                className="relative text-gray-700"
              >
                <FaShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-green-600 px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white shadow-sm transition hover:bg-green-700"
              >
                <FiMenu size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* OVERLAY */}
        <div
          onClick={close}
          className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />

        {/* DRAWER */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-hidden={!isOpen}
          className={`fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* HEADER */}
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
            <Link href="/" onClick={close} className="flex items-center gap-1.5">
              <FaShoppingCart className="text-green-600" size={30} />
              <span className="text-2xl font-bold tracking-tight text-gray-900">FreshCart</span>
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* SEARCH */}
          <div className="border-b border-gray-100 p-4">
            <form action="/products" className="relative">
              <input
                type="text"
                name="keyword"
                placeholder="Search products..."
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 pl-4 pr-12 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-green-600 text-white transition hover:bg-green-700"
              >
                <FiSearch size={15} />
              </button>
            </form>
          </div>

          {/* NAV LINKS */}
          <nav className="flex flex-col px-4 py-3.5">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={close}
                className="rounded-lg px-4 py-3.5 text-base text-gray-800 transition hover:bg-green-50 hover:text-green-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* WISHLIST & CART */}
          <div className="mx-4 flex flex-col border-t border-gray-100 py-3.5">
            <Link
              href="/wishlist"
              onClick={close}
              className="flex items-center justify-between rounded-lg px-4 py-3.5 transition hover:bg-gray-50"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <FiHeart size={16} />
                </span>
                <span className="text-base text-gray-800">Wishlist</span>
              </span>
              {wishlistCount > 0 && (
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              onClick={close}
              className="flex items-center justify-between rounded-lg px-4 py-3.5 transition hover:bg-gray-50"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <FaShoppingCart size={15} />
                </span>
                <span className="text-base text-gray-800">Cart</span>
              </span>
              {cartCount > 0 && (
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-green-600 px-1.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* ACCOUNT */}
          {status === "loading" ? null : isLoggedIn ? (
            <div className="mx-4 flex flex-col border-t border-gray-100 py-3.5">
              <Link
                href="/profile"
                onClick={close}
                className="flex items-center gap-3 rounded-lg px-4 py-3.5 transition hover:bg-gray-50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                  <FiUser size={16} />
                </span>
                <span className="text-base text-gray-800">{userName}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  close();
                  void signOut({ callbackUrl: "/" });
                }}
                className="flex items-center gap-3 rounded-lg px-4 py-3.5 text-left transition hover:bg-red-50/60"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <FiLogOut size={16} />
                </span>
                <span className="text-base text-red-600">Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="mx-4 flex gap-3 border-t border-gray-100 py-6">
              <Link
                href="/login"
                onClick={close}
                className="flex-1 rounded-xl border-2 border-green-600 bg-green-600 py-3 text-center text-base font-semibold text-white transition hover:bg-green-700"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={close}
                className="flex-1 rounded-xl border-2 border-green-600 py-3 text-center text-base font-semibold text-green-600 transition hover:bg-green-50"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* NEED HELP */}
          <div className="mt-auto p-4">
            <Link
              href="/contact"
              onClick={close}
              className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                <FiHeadphones size={18} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-gray-800">Need Help?</span>
                <span className="block text-sm font-medium text-green-600">Contact Support</span>
              </span>
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}