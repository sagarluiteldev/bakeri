"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { GOODIES_ITEMS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import ProductCard from "@/components/ui/ProductCard";

export default function GoodiesSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const slideBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = 360;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const nextLeft =
      dir === 1 && el.scrollLeft >= maxScroll - 16
        ? 0
        : dir === -1 && el.scrollLeft <= 16
        ? maxScroll
        : el.scrollLeft + dir * step;

    gsap.to(el, {
      scrollLeft: nextLeft,
      duration: 0.65,
      ease: "power3.out",
    });
  };

  return (
    <section className="w-full overflow-hidden py-16 lg:py-24">
      {/* Header row: Left title + overlapping stamp, Right circular arrows */}
      <div className="mx-auto flex max-w-[1280px] items-end justify-between gap-6 px-6">
        <div className="relative inline-block">
          <div className="absolute -top-5 left-[46%] z-20 -translate-x-1/2 -rotate-2">
            <SectionStamp label="OUR MENU" />
          </div>
          <h2 className="pt-4 font-display text-[38px] leading-[1.15] text-espresso sm:text-[54px] lg:text-[66px]">
            OUR GOODIES
          </h2>
        </div>

        <div className="hidden items-center gap-3 pb-1 sm:flex">
          <button
            type="button"
            onClick={() => slideBy(-1)}
            aria-label="Previous goodies"
            className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-cream-soft text-espresso shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => slideBy(1)}
            aria-label="Next goodies"
            className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-cream-soft text-espresso shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Full bleed horizontal card slider matching video_2.mov 00:08.333 */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mt-10 flex gap-5 overflow-x-auto px-6 pb-4 lg:px-10"
      >
        {GOODIES_ITEMS.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
