import { ProductsSearchPage } from "@/Componats/Storefront";
export const metadata = { title: "Search | FreshCart" };
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; keyword?: string | string[] }> }) {
  const params = await searchParams;
  const query = params.q || params.keyword || "";
  return <ProductsSearchPage search={Array.isArray(query) ? query[0] || "" : query} />;
}
