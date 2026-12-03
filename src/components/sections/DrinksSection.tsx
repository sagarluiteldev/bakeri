"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { BAKERI_ASSETS, DRINKS_ITEMS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import PillButton from "@/components/ui/PillButton";
import RotatingBadge from "@/components/ui/RotatingBadge";
import MarqueeRibbon from "@/components/ui/MarqueeRibbon";
import ProductCard from "@/components/ui/ProductCard";

export default function DrinksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(splashRef.current, {
        y: -36,
        rotate: -2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-16 lg:py-24"
    >
      <div className="relative z-20 mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* LEFT COLUMN: Splashing drink glass + yellow star + rotating lime badge */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="relative h-[460px] w-full max-w-[480px] sm:h-[580px]">
              <Image
                src={BAKERI_ASSETS.drinks.starShape}
                alt=""
                width={380}
                height={380}
                className="pointer-events-none absolute top-4 left-2 opacity-90"
              />

              <div ref={splashRef} className="relative z-20 h-full w-full">
                <Image
                  src={BAKERI_ASSETS.drinks.splashPhoto}
                  alt="Iced Bakeri signature coffee splash"
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-contain drop-shadow-[0_24px_34px_rgba(85,45,36,0.18)]"
                />
              </div>

              {/* Small pink accent circle top left of glass */}
              <div className="absolute top-12 left-8 z-30 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-pink shadow-sm">
                <Image
                  src={BAKERI_ASSETS.drinks.badgeIcon}
                  alt=""
                  width={22}
                  height={22}
                />
              </div>

              {/* Lime rotating circular badge bottom left */}
              <div className="absolute bottom-8 left-2 z-30 sm:left-6">
                <RotatingBadge
                  ringSrc={BAKERI_ASSETS.drinks.badgeRing}
                  iconSrc={BAKERI_ASSETS.drinks.badgeIcon}
                  bgColor="#D6DE67"
                  size={116}
                  iconSize={34}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SIPS MADE TO DELIGHT + stamp + copy + button */}
          <div className="flex flex-col items-start lg:col-span-6 lg:pl-6">
            <div className="relative inline-block">
              <div className="absolute -top-5 left-[44%] z-20 -translate-x-1/2 -rotate-3">
                <SectionStamp label="OUR DRINKS" />
              </div>
              <h2 className="pt-4 font-display text-[40px] leading-[1.14] text-espresso sm:text-[54px] lg:text-[64px]">
                SIPS MADE TO
                <br />
                DELIGHT
              </h2>
            </div>

            <p className="mt-5 max-w-[440px] font-sans text-[17px] font-medium leading-[1.6] text-espresso">
              From iced coffees and creamy shakes to sweet, refreshing sips,
              there&apos;s something for every craving
            </p>

            <div className="mt-7">
              <PillButton
                label="VIEW ALL"
                href="/menu?category=drinks"
                variant="lime"
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tilted vibrant orange FRESH JOY ribbon behind drink base */}
      <div className="relative z-10 -mt-12 mb-12 sm:-mt-16">
        <MarqueeRibbon
          text="FRESH JOY"
          bgColor="#F6700F"
          textColor="#552D24"
          angle={-3.2}
          speed={24}
          size="sm"
        />
      </div>

      {/* Full bleed edge to edge drinks slider */}
      <div
        ref={scrollerRef}
        className="no-scrollbar flex gap-5 overflow-x-auto px-6 pb-4 lg:px-10"
      >
        {DRINKS_ITEMS.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>

      {/* Centered Prev / Next arrow buttons below slider matching video_2.mov 00:14.167 */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => slideBy(-1)}
          aria-label="Previous drinks"
          className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-cream-soft text-espresso shadow-sm transition-transform hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => slideBy(1)}
          aria-label="Next drinks"
          className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-cream-soft text-espresso shadow-sm transition-transform hover:scale-105 active:scale-95"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
