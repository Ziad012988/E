import type { IconType } from "react-icons";

// كارت بهيدر أخضر (Shipping Address / Payment Method / Order Summary)
export default function SectionCard({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: IconType;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <header className="bg-linear-to-r from-green-500 to-green-600 px-6 py-4 text-white">
        <h2 className="flex items-center gap-3 text-xl font-bold">
          <Icon size={20} />
          {title}
        </h2>
        <p className="mt-1 text-base text-green-50">{subtitle}</p>
      </header>
      <div className="p-6">{children}</div>
    </section>
  );
}