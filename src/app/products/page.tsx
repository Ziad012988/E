import { CatalogPage } from "@/Componats/Storefront";
export const metadata = { title: "Products | FreshCart" };
export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string | string[]; brand?: string | string[]; keyword?: string | string[]; q?: string | string[] }> }) {
  const params = await searchParams;
  const first = (value?: string | string[]) => Array.isArray(value) ? value[0] || "" : value || "";
  return <CatalogPage mode="products" categoryId={first(params.category)} brand={first(params.brand)} search={first(params.keyword) || first(params.q)} />;
}
