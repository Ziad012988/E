import type { IconType } from "react-icons";

// حقل بأيقونة رمادية على الشمال + رسالة خطأ (City / Street / Phone)
export default function FormField({
  label,
  icon: Icon,
  error,
  hint,
  multiline = false,
  children,
}: {
  label: string;
  icon: IconType;
  error?: string;
  hint?: string; // زي "Egyptian numbers only"
  multiline?: boolean;
  children: React.ReactNode; // الـ input أو الـ textarea
}) {
  return (
    <div>
      <label className="mb-2 block text-base font-semibold text-slate-900">
        {label} <span className="text-red-500">*</span>
      </label>

      <div
        className={`flex gap-3 rounded-xl border-2 bg-white px-3 transition focus-within:ring-4 ${
          multiline ? "items-start" : "items-center"
        } ${
          error
            ? "border-red-400 focus-within:ring-red-500/10"
            : "border-gray-200 focus-within:border-green-500 focus-within:ring-green-500/10"
        }`}
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 ${
            multiline ? "mt-3.5" : ""
          }`}
        >
          <Icon size={14} />
        </span>
        {children}
        {hint && <span className="hidden shrink-0 text-sm text-gray-400 sm:block">{hint}</span>}
      </div>

      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  );
}