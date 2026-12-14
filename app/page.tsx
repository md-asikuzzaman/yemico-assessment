import { Suspense } from "react";
import ProductCard from "./components/ProductCard";
import ProductCardSkeleton from "./components/ProductCardSkeleton";

export default function Home() {
  return (
    <div className="max-w-175 w-full mx-auto mt-12 p-1.5">
      <Suspense fallback={<ProductCardSkeleton />}>
        <ProductCard />
      </Suspense>
    </div>
  );
}
