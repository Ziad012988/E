import type { Metadata } from "next";
import Image from "next/image";
import { FaTruck, FaShieldAlt, FaClock } from "react-icons/fa";
import loginImg from "@/assets/images/login.jpg";
import LoginForm from "@/Componats/LoginForm/LginForm";

export const metadata: Metadata = {
  title: "Sign In | FreshCart",
  description: "Sign in to continue your fresh shopping experience.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string | string[] }> }) {
  const params = await searchParams;
  const callbackParam = Array.isArray(params.callbackUrl) ? params.callbackUrl[0] : params.callbackUrl;
  const callbackUrl = callbackParam?.startsWith("/") && !callbackParam.startsWith("//") && !callbackParam.includes("\\") ? callbackParam : "/";
  return (
    <main className="mx-auto w-full max-w-328 px-4 pb-16 pt-14 lg:pt-20">
      {/* Mobile & tablet: only the form | Desktop: hero + form side by side */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* ============ Left column: hero (desktop only) ============ */}
        <section className="hidden text-center lg:block">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.1)]">
            <Image
              src={loginImg}
              alt="Shopping cart full of fresh vegetables"
              width={1337}
              height={800}
              priority
              className="aspect-8/5 w-full object-cover"
            />
          </div>

          <h1 className="mt-6 text-[28px] font-bold leading-tight text-slate-800">
            FreshCart - Your One-Stop Shop for Fresh Products
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
            Join thousands of happy customers who trust FreshCart for their
            daily grocery needs
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <FaTruck size={14} className="text-green-600" />
              Free Delivery
            </span>
            <span className="flex items-center gap-2">
              <FaShieldAlt size={14} className="text-green-600" />
              Secure Payment
            </span>
            <span className="flex items-center gap-2">
              <FaClock size={14} className="text-green-600" />
              24/7 Support
            </span>
          </div>
        </section>

        {/* ============ Right column: the form ============ */}
        <div className="mx-auto w-full max-w-140 lg:max-w-none">
          <LoginForm callbackUrl={callbackUrl} />
        </div>
      </div>
    </main>
  );
}
