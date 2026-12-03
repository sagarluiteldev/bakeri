"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { BAKERI_ASSETS, CATEGORIES } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import PillButton from "@/components/ui/PillButton";

export default function CategorySection() {
  // Default index 1 = CAKES centered, matching video_2.mov 00:07.500
  const [activeIndex, setActiveIndex] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const infoCardRef = useRef<HTMLDivElement>(null);

  const prevIndex = (activeIndex - 1 + CATEGORIES.length) % CATEGORIES.length;
  const nextIndex = (activeIndex + 1) % CATEGORIES.length;

  const activeCat = CATEGORIES[activeIndex];
  const leftCat = CATEGORIES[prevIndex];
  const rightCat = CATEGORIES[nextIndex];

  useEffect(() => {
    if (!infoCardRef.current) return;
    gsap.fromTo(
      infoCardRef.current,
      { y: 18, opacity: 0.4, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }
    );
  }, [activeIndex]);

  const handleCycle = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + CATEGORIES.length) % CATEGORIES.length);
  };

  return (
    <section id="categories" className="relative w-full overflow-hidden py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading with overlapping OUR MENU stamp right on top center */}
        <div className="relative mx-auto flex max-w-[780px] flex-col items-center text-center">
          <div className="relative inline-block">
            <div className="absolute -top-5 left-1/2 z-20 -translate-x-1/2 -rotate-3">
              <SectionStamp label="OUR MENU" />
            </div>
            <h2 className="pt-5 font-display text-[40px] leading-[1.16] text-espresso sm:text-[58px] lg:text-[70px]">
              CHOOSE YOUR
              <br />
              FAVORITE
            </h2>
          </div>

          <div className="mt-6">
            <PillButton label="VIEW ALL" href="/menu" variant="lime" size="sm" />
          </div>
        </div>

        {/* 3 Card Interactive Spotlight Fan matching video_2.mov 00:07.500 */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-10 flex min-h-[500px] max-w-[1120px] flex-col items-center justify-center sm:min-h-[560px]"
        >
          <div className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-12">
            {/* Left tilted background category */}
            <button
              type="button"
              onClick={() => handleCycle(-1)}
              aria-label={`View ${leftCat.title}`}
              className="group relative hidden h-[340px] items-center justify-center md:col-span-4 md:flex"
            >
              <div
                style={{ backgroundColor: leftCat.accentBg }}
                className="absolute h-[230px] w-[230px] -rotate-12 rounded-[52px] opacity-65 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative z-10 h-[310px] w-[270px] -rotate-12 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                <Image
                  src={leftCat.mainImage}
                  alt={leftCat.title}
                  fill
                  sizes="270px"
                  className="object-contain"
                />
              </div>
            </button>

            {/* Center ACTIVE spotlight category */}
            <div className="relative flex flex-col items-center md:col-span-4">
              <div className="relative flex h-[360px] w-full max-w-[360px] items-center justify-center sm:h-[420px]">
                <div
                  style={{ backgroundColor: activeCat.accentBg }}
                  className="absolute h-[290px] w-[290px] rounded-[72px] opacity-85 transition-colors duration-500"
                />
                <Link
                  href={activeCat.href}
                  className="relative z-10 h-[350px] w-[320px] transition-transform duration-500 hover:scale-105 sm:h-[400px] sm:w-[350px]"
                >
                  <Image
                    src={activeCat.mainImage}
                    alt={activeCat.title}
                    fill
                    sizes="350px"
                    className="object-contain drop-shadow-[0_20px_30px_rgba(85,45,36,0.16)]"
                  />
                </Link>
              </div>
            </div>

            {/* Right tilted background category */}
            <button
              type="button"
              onClick={() => handleCycle(1)}
              aria-label={`View ${rightCat.title}`}
              className="group relative hidden h-[340px] items-center justify-center md:col-span-4 md:flex"
            >
              <div
                style={{ backgroundColor: rightCat.accentBg }}
                className="absolute h-[230px] w-[230px] rotate-12 rounded-[52px] opacity-65 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative z-10 h-[310px] w-[270px] rotate-12 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                <Image
                  src={rightCat.mainImage}
                  alt={rightCat.title}
                  fill
                  sizes="270px"
                  className="object-contain"
                />
              </div>
            </button>
          </div>

          {/* Bottom floating info card flanked by circular Previous & Next arrow buttons */}
          <div className="relative z-20 -mt-14 flex items-center justify-center gap-4 sm:gap-8">
            <button
              type="button"
              onClick={() => handleCycle(-1)}
              aria-label="Previous category"
              className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-cream-soft text-espresso shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <Link
              href={activeCat.href}
              className="group relative flex flex-col items-center"
            >
              <div className="relative -mb-6 z-20 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-300 group-hover:rotate-90">
                <Image
                  src={BAKERI_ASSETS.plusIcon}
                  alt=""
                  width={22}
                  height={22}
                />
              </div>

              <div
                ref={infoCardRef}
                className="flex w-[265px] items-center gap-3.5 rounded-[20px] bg-white p-3.5 pt-5 shadow-[0_14px_34px_rgba(85,45,36,0.09)] sm:w-[300px]"
              >
                <div className="relative h-[78px] w-[78px] shrink-0 overflow-hidden rounded-[12px]">
                  <Image
                    src={activeCat.thumbImage}
                    alt={activeCat.title}
                    fill
                    sizes="78px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-0.5 text-left">
                  <h3 className="font-display text-[20px] leading-tight text-espresso">
                    {activeCat.title}
                  </h3>
                  <p className="font-sans text-[13px] font-medium leading-[1.4] text-espresso/85">
                    {activeCat.description}
                  </p>
                </div>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => handleCycle(1)}
              aria-label="Next category"
              className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-cream-soft text-espresso shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
