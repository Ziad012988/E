import Link from "next/link";
import type { IconType } from "react-icons";

interface Crumb {
  label: string;
  href?: string;
}

// Breadcrumb + أيقونة + عنوان + زرار على اليمين (Cart / Checkout / Orders)
export default function PageHeader({
  crumbs,
  icon: Icon,
  title,
  subtitle,
  action,
}: {
  crumbs: Crumb[];
  icon: IconType;
  title: string;
  subtitle: string;
  action: { label: string; href: string; icon: IconType };
}) {
  const ActionIcon = action.icon;

  return (
    <div>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-base text-gray-500">
        {crumbs.map((crumb, i) => (
          <span key={crumb.label} className="flex items-center gap-2">
            {i > 0 && <span className="text-gray-300">/</span>}
            {crumb.href ? (
              <Link href={crumb.href} className="transition hover:text-green-600">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-slate-900">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500 text-white shadow-md shadow-green-500/30">
              <Icon size={22} />
            </span>
            <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
          </div>
          <p className="mt-2 text-base text-gray-500">{subtitle}</p>
        </div>

        <Link
          href={action.href}
          className="flex items-center gap-2 text-base font-medium text-green-600 transition hover:text-green-700"
        >
          <ActionIcon size={16} />
          {action.label}
        </Link>
      </div>
    </div>
  );
}