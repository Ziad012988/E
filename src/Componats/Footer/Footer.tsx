import Link from "next/link";
import {
  FaTruck,
  FaHeadset,
  FaShieldAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCreditCard,
  FaShoppingCart,
} from "react-icons/fa";
import { FiRotateCcw } from "react-icons/fi";

export default function Footer() {
  const year = new Date().getFullYear();

  const features = [
    { icon: FaTruck, title: "Free Shipping", text: "On orders over 500 EGP" },
    { icon: FiRotateCcw, title: "Easy Returns", text: "14-day return policy" },
    {
      icon: FaShieldAlt,
      title: "Secure Payment",
      text: "100% secure checkout",
    },
    { icon: FaHeadset, title: "24/7 Support", text: "Contact us anytime" },
  ];

  const contacts = [
    { icon: FaPhoneAlt, text: "+1 (800) 123-4567", href: "tel:+18001234567" },
    {
      icon: FaEnvelope,
      text: "support@freshcart.com",
      href: "mailto:support@freshcart.com",
    },
    {
      icon: FaMapMarkerAlt,
      text: "123 Commerce Street, New York, NY 10001",
      href: "",
    },
  ];

  const socials = [
    { icon: FaFacebookF, label: "Facebook", href: "#" },
    { icon: FaTwitter, label: "Twitter", href: "#" },
    { icon: FaInstagram, label: "Instagram", href: "#" },
    { icon: FaYoutube, label: "YouTube", href: "#" },
  ];

  const columns = [
    {
      title: "Shop",
      links: [
        { label: "All Products", href: "/products" },
        { label: "Categories", href: "/categories" },
        { label: "Brands", href: "/brands" },
        { label: "Electronics", href: "/products?category=6439d58a0049ad0b52b9003f" },
        { label: "Men's Fashion", href: "/products?category=6439d2d167d9aa4ca970649f" },
        { label: "Women's Fashion", href: "/products?category=6439d5b90049ad0b52b90048" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "My Account", href: "/profile" },
        { label: "Order History", href: "/profile/orders" },
        { label: "Wishlist", href: "/wishlist" },
        { label: "Shopping Cart", href: "/cart" },
        { label: "Sign In", href: "/login" },
        { label: "Create Account", href: "/signup" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "Help Center", href: "/help" },
        { label: "Shipping Info", href: "/shipping" },
        { label: "Returns & Refunds", href: "/returns" },
        { label: "Track Order", href: "/track-order" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Cookie Policy", href: "/cookies" },
      ],
    },
  ];

  const payments = ["Visa", "Mastercard", "PayPal"];

  const description =
    "FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.";

  return (
    <footer className="w-full mx-auto">
      {/* ===================== DESKTOP ===================== */}
      <div className="hidden lg:block">
        {/* Features strip */}
        <div className="bg-green-50">
          <div className="mx-auto grid max-w-[1500px] grid-cols-4 gap-6 px-6 py-5">
            {features.map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                  <item.icon size={16} />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-gray-800">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-gray-500">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main footer */}
        <div className="bg-slate-900 text-gray-400">
          <div className="mx-auto grid max-w-[1500px] grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 px-6 pb-12 pt-12">
            {/* Brand */}
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2"
              >
                <FaShoppingCart className="text-green-600" size={20} />
                <span className="text-xl font-bold tracking-tight text-gray-900">
                  FreshCart
                </span>
              </Link>

              <p className="mt-5 max-w-xs text-xs leading-relaxed text-gray-400">
                {description}
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {contacts.map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <item.icon className="shrink-0 text-green-500" size={12} />
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-xs transition hover:text-white"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-xs">{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-3">
                {socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition hover:bg-green-600 hover:text-white"
                  >
                    <item.icon size={12} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-white">
                  {col.title}
                </h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs transition hover:text-green-500"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="border-t border-slate-800">
            <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 text-xs text-gray-500">
              <p>© {year} FreshCart. All rights reserved.</p>
              <div className="flex items-center gap-5">
                {payments.map((name) => (
                  <span key={name} className="flex items-center gap-1.5">
                    <FaCreditCard size={12} />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== MOBILE ===================== */}
      <div className="lg:hidden">
        {/* Features strip */}
        <div className="bg-green-50">
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 px-5 py-6 md:grid-cols-4">
            {features.map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                  <item.icon size={17} />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-gray-800">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-gray-500">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main footer */}
        <div className="bg-slate-900 px-5 pt-8 text-gray-400">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2"
          >
            <FaShoppingCart className="text-green-600" size={22} />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              FreshCart
            </span>
          </Link>

          <p className="mt-5 text-sm leading-relaxed text-gray-400">
            {description}
          </p>

          <ul className="mt-5 flex flex-col gap-3">
            {contacts.map((item) => (
              <li key={item.text} className="flex items-center gap-3">
                <item.icon className="shrink-0 text-green-500" size={13} />
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm transition hover:text-white"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span className="text-sm">{item.text}</span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center gap-3">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-gray-400 transition hover:bg-green-600 hover:text-white"
              >
                <item.icon size={14} />
              </a>
            ))}
          </div>

          {/* Link sections */}
          {columns.map((col) => (
            <div key={col.title} className="mt-8">
              <h3 className="text-base font-semibold text-white">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition hover:text-green-500"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Bottom bar */}
          <div className="mt-8 border-t border-slate-800 py-6 text-center text-sm text-gray-500">
            <p>© {year} FreshCart. All rights reserved.</p>
            <div className="mt-3 flex items-center justify-center gap-5">
              {payments.map((name) => (
                <span key={name} className="flex items-center gap-1.5">
                  <FaCreditCard size={13} />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
