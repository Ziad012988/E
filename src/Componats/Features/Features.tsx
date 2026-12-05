import { FaTruck, FaShieldAlt, FaUndoAlt, FaHeadset } from "react-icons/fa";

const features = [
  { icon: FaTruck, title: "Free Shipping", text: "On orders over 500 EGP", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: FaShieldAlt, title: "Secure Payment", text: "100% secure transactions", color: "text-green-500", bg: "bg-green-50" },
  { icon: FaUndoAlt, title: "Easy Returns", text: "14-day return policy", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: FaHeadset, title: "24/7 Support", text: "Dedicated support team", color: "text-purple-500", bg: "bg-purple-50" },
];

export default function Features() {
  return (
    <section className="mb-0 bg-gray-50 py-6">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text, color, bg }) => (
          <div
            key={title}
            className="flex min-h-[72px] items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-md sm:gap-4 sm:p-4"
          >
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg ${bg} ${color}`}>
              <Icon />
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
