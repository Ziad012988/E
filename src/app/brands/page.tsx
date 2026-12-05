import { BrandsPage } from "@/Componats/Storefront";
import { getAllBrands } from "@/api/services/routmisr.service";
export const metadata = { title: "Brands | FreshCart" };
export default async function Page() { const brands = await getAllBrands(); return <BrandsPage brands={brands} />; }
