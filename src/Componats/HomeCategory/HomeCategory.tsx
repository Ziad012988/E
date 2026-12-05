import Image from "next/image";
import Link from "next/link";
import { FiAlertCircle, FiArrowRight } from "react-icons/fi";
import { CategoryType } from "@/types/category.type";

async function getHomeCategory(): Promise<CategoryType[]> {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");

  // لو السيرفر رجّع status مش 200 نعتبرها مشكلة
  if (!res.ok) throw new Error(`Categories request failed: ${res.status}`);

  const json = await res.json();

  // لو الشكل مش المتوقع نعتبرها مشكلة برضو
  if (!Array.isArray(json.data))
    throw new Error("Unexpected categories response");

  return json.data;
}

const banners = [
  {
    badge: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    button: "Shop Now",
    href: "/products",
    bg: "bg-linear-to-br from-emerald-500 to-emerald-700",
    buttonText: "text-emerald-600",
  },
  {
    badge: "✨ New Arrivals",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    button: "Explore Now",
    href: "/products",
    bg: "bg-linear-to-br from-orange-400 to-rose-500",
    buttonText: "text-orange-500",
  },
];
export default async function HomeCategory() {
  let categories: CategoryType[] = [];
  let failed = false;

  try {
    categories = await getHomeCategory();
  } catch (error) {
    console.error(error);
    failed = true;
  }

  return (
    <>
      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-375 px-4">
          <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:mb-10">
            <div className="flex items-center gap-3">
              <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-[#00a971] to-[#00885d]" />
              <h2 className="text-[28px] font-bold leading-none text-slate-900">
                Shop By <span className="text-[#009966]">Category</span>
              </h2>
            </div>

            <Link
              href="/categories"
              className="flex items-center gap-2 self-end text-base font-medium text-[#009966] transition-colors hover:text-[#00885d] sm:self-auto"
            >
              View All Categories <FiArrowRight className="text-xl" />
            </Link>
          </header>

          {failed ? (
            <div
              role="alert"
              className="flex flex-col items-center gap-2 rounded-xl bg-red-50 px-4 py-10 text-center text-red-600"
            >
              <FiAlertCircle className="text-3xl" />
              <p className="text-lg font-semibold">Failed to load categories</p>
              <p className="text-sm text-red-500">
                Something went wrong while contacting the server. Please try
                again later.
              </p>
            </div>
          ) : categories.length === 0 ? (
            <p className="py-10 text-center text-gray-500">
              No categories found.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/products?category=${category._id}`}
                  className="flex flex-col items-center gap-3 rounded-xl bg-white p-4 text-center shadow-sm transition-shadow duration-300 hover:shadow-md"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    width={80}
                    height={80}
                    className="h-20 w-20 rounded-full object-cover"
                  />
                  <span className="text-base font-medium text-gray-800">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-8 md:grid-cols-2">
          {banners.map((b) => (
            <div
              key={b.title}
              className={`relative overflow-hidden rounded-2xl p-8 text-white ${b.bg}`}
            >
              {/* الدايرتين الديكور في الركنين */}
              <span className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10" />
              <span className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-white/10" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-sm font-medium">
                  {b.badge}
                </span>

                <h3 className="mt-4 text-3xl font-bold">{b.title}</h3>
                <p className="mt-1.5 text-lg text-white/90">{b.text}</p>

                <div className="mt-4 flex items-center gap-4">
                  <span className="text-3xl font-bold">{b.discount}</span>
                  <span className="text-sm text-white/80">
                    Use code:{" "}
                    <span className="font-bold text-white">{b.code}</span>
                  </span>
                </div>

                <Link
                  href={b.href}
                  className={`mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-md font-semibold ${b.buttonText}`}
                >
                  {b.button} <FiArrowRight className="text-lg" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
