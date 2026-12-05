import RegisterForm from "@/Componats/RegisterForm/RegisterForm";
import type { Metadata } from "next";
import { FaStar, FaTruck, FaShieldAlt, FaUserAlt } from "react-icons/fa";



export const metadata: Metadata = {
  title: "Create Account | FreshCart",
  description: "Join FreshCart and start your fresh journey today.",
};

export default function RegisterPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-14">
      {/* Mobile: stacked | Tablet & desktop: 2 equal columns */}
      <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-2 md:gap-9 lg:gap-12">
        {/* ============ Left column: welcome text ============ */}
        <section>
          <h1 className="text-4xl font-bold leading-tight text-slate-700">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>
          <p className="mt-3 text-xl leading-snug text-slate-600">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          {/* Benefits */}
          <div className="mt-8 space-y-8">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-200 text-green-700">
                <FaStar size={18} />
              </span>
              <div>
                <h3 className="text-base font-medium text-slate-700">
                  Premium Quality
                </h3>
                <p className="text-[15px] text-slate-600">
                  Premium quality products sourced from trusted suppliers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-200 text-green-700">
                <FaTruck size={18} />
              </span>
              <div>
                <h3 className="text-base font-medium text-slate-700">
                  Fast Delivery
                </h3>
                <p className="text-[15px] text-slate-600">
                  Same-day delivery available in most areas
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-200 text-green-700">
                <FaShieldAlt size={18} />
              </span>
              <div>
                <h3 className="text-base font-medium text-slate-700">
                  Secure Shopping
                </h3>
                <p className="text-[15px] text-slate-600">
                  Your data and payments are completely secure
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <figure className="mt-8 rounded-lg bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3">
              {/* Replace this circle with an <img> of the customer if you have one */}
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-lime-400 to-green-500 text-white">
                <FaUserAlt size={20} />
              </span>
              <div>
                <figcaption className="text-[15px] text-slate-700">
                  Sarah Johnson
                </figcaption>
                <div className="mt-0.5 flex gap-0.5 text-yellow-400">
                  <FaStar size={16} />
                  <FaStar size={16} />
                  <FaStar size={16} />
                  <FaStar size={16} />
                  <FaStar size={16} />
                </div>
              </div>
            </div>
            <blockquote className="mt-3 text-[15px] italic leading-relaxed text-slate-600">
              &quot;FreshCart has transformed my shopping experience. The
              quality of the products is outstanding, and the delivery is
              always on time. Highly recommend!&quot;
            </blockquote>
          </figure>
        </section>

        {/* ============ Right column: the form ============ */}
        <RegisterForm />
      </div>
    </main>
  );
}