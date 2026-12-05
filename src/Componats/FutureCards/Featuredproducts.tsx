import Link from "next/link";
import { FiHeart, FiRefreshCw, FiEye, FiPlus } from "react-icons/fi";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { getAllProducts } from "@/api/services/routmisr.service";
import ProductCard from "../ProductCard/ProductCard";

export default async function Featuredproducts() {
  const products = await getAllProducts();

  return (
    <>
      <header className="mx-auto  px-8  flex max-w-375 items-center gap-3">
        <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-[#00a971] to-[#00885d]" />
        <h2 className="text-[28px] font-bold leading-none text-slate-900">
          Featured <span className="text-[#009966]">Products</span>
        </h2>
      </header>

      
        <ProductCard products={products} />
   
    </>
  );
}
