"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ALL_PRODUCTS, MenuCategory } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import ProductCard from "@/components/ui/ProductCard";

const FILTERS: { label: string; value: "all" | MenuCategory }[] = [
  { label: "ALL", value: "all" },
  { label: "DRINKS", value: "drinks" },
  { label: "PASTRIES", value: "pastries" },
  { label: "CAKES", value: "cakes" },
];

function MenuCatalogContent() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const initialCategory: "all" | MenuCategory =
    initialParam === "drinks" ||
    initialParam === "pastries" ||
    initialParam === "cakes"
      ? initialParam
      : "all";

  const [selected, setSelected] = useState<"all" | MenuCategory>(
    initialCategory
  );

  const filteredProducts =
    selected === "all"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((item) => item.category === selected);

  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-32 pb-24">
      <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
        <SectionStamp label="OUR MENU" />
        <h1 className="mt-4 font-display text-[40px] leading-[1.18] text-espresso sm:text-[58px]">
          FRESHLY BAKED &amp; POURED
        </h1>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map((filter) => {
            const active = selected === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setSelected(filter.value)}
                className={`rounded-full px-6 py-2.5 font-display text-[12px] tracking-wide transition-colors ${
                  active
                    ? "bg-espresso text-cream"
                    : "bg-white text-espresso hover:bg-lime"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} item={product} className="w-full max-w-[360px]" />
        ))}
      </div>
    </section>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-6 pt-40 pb-24 text-center font-display text-2xl">
          LOADING MENU...
        </div>
      }
    >
      <MenuCatalogContent />
    </Suspense>
  );
}
