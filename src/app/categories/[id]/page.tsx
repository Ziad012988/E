import { notFound } from "next/navigation";
import { CatalogPage } from "@/Componats/Storefront";
import { getCategoryById } from "@/api/services/routmisr.service";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await getCategoryById(id);
  return { title: category ? `${category.name} | FreshCart` : "Category | FreshCart" };
}

export default async function CategoryDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await getCategoryById(id);
  if (!category) notFound();
  return <CatalogPage heading={category.name} categoryId={category._id} />;
}
