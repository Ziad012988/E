/** حد الشحن المجاني (بالـ EGP) */
export const FREE_SHIPPING_THRESHOLD = 500;

/** يحسب تكلفة الشحن والإجمالي */
export function calcTotals(subtotal: number): { subtotal: number; shipping: number; total: number } {
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 45;
  return { subtotal, shipping, total: subtotal + shipping };
}

/** يفرمت الأرقام بفواصل الآلاف */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-EG").format(num);
}
