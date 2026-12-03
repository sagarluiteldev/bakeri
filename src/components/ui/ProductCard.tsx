"use client";

import Link from "next/link";
import Image from "next/image";
import { ProductCardItem } from "@/data/bakeriData";
import PillButton from "@/components/ui/PillButton";

interface ProductCardProps {
  item: ProductCardItem;
  className?: string;
}

export default function ProductCard({ item, className = "" }: ProductCardProps) {
  return (
    <article
      className={`group relative flex w-[290px] shrink-0 flex-col pt-[84px] sm:w-[325px] lg:w-[338px] ${className}`}
    >
      <div
        style={{ backgroundColor: item.bgColor }}
        className="relative flex min-h-[385px] w-full flex-col justify-end rounded-[22px] px-5 pb-5 pt-6 transition-transform duration-500 ease-out group-hover:-translate-y-2"
      >
        <Link
          href={`/menu/${item.slug}`}
          className="absolute -top-[84px] left-1/2 h-[335px] w-[90%] -translate-x-1/2"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 80vw, 330px"
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-2"
          />
        </Link>

        <div className="relative z-10 mt-auto flex flex-col gap-4 pt-3">
          <Link href={`/menu/${item.slug}`}>
            <h3 className="font-display text-[20px] leading-[1.25] text-espresso sm:text-[22px]">
              {item.title}
            </h3>
          </Link>

          <div className="flex items-center justify-between gap-2">
            <PillButton
              label="ORDER NOW"
              href={`/menu/${item.slug}`}
              variant="white"
              size="sm"
            />
            <span className="font-sans text-[15px] font-bold text-espresso">
              {item.price}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
