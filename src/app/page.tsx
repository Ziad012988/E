import Featuredproducts from "@/Componats/FutureCards/Featuredproducts";
import HeroSlider from "./../Componats/HeroImage/HeroImage";
import Features from "@/Componats/Features/Features";
import HomeCategory from "@/Componats/HomeCategory/HomeCategory";
import Newsletter from "@/Componats/Newsletter/Newsletter";
import { Suspense } from "react";

export default function home() {
  return (
    <>
      <HeroSlider />
      <Features />
      <Suspense
        fallback={
          <div className="py-16 text-center text-gray-500">
            Loading categories...
          </div>
        }
      >
        <HomeCategory />
      </Suspense>

      {/* is cached */}
      <Featuredproducts />
      <Newsletter />
    </>
  );
}
