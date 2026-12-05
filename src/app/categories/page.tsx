import { CategoriesPage } from "@/Componats/Storefront";
import { getAllCategories } from "@/api/services/routmisr.service";
export const metadata = { title: "Categories | FreshCart" };
export default async function Page() { const categories = await getAllCategories(); return <CategoriesPage categories={categories} />; }
