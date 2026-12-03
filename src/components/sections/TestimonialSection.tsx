"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { BAKERI_ASSETS, REVIEW_QUOTES } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import StarRating from "@/components/ui/StarRating";
import RotatingBadge from "@/components/ui/RotatingBadge";
import MarqueeRibbon from "@/components/ui/MarqueeRibbon";
import { BrandMark } from "@/components/ui/BrandLogo";

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".social-gallery-card",
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".social-gallery-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden pt-16 pb-10 lg:pt-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading */}
        <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
          <div className="relative inline-block">
            <div className="absolute -top-5 left-1/2 z-20 -translate-x-1/2 -rotate-2">
              <SectionStamp label="TESTIMONIAL" />
            </div>
            <h2 className="pt-5 font-display text-[36px] leading-[1.18] text-espresso sm:text-[52px] lg:text-[64px]">
              REAL STORIES FROM
              <br />
              PEOPLE WHO LOVE
              <br />
              EVERY BITE
            </h2>
          </div>
        </div>

        {/* SIDE BY SIDE 50% / 50% Bento Row with pink 5.0 badge bridging the center seam */}
        <div className="relative mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Center Seam Pink 5.0 Rotating Badge matching video_2.mov 00:15.000 */}
          <div className="pointer-events-none absolute top-[26%] left-1/2 z-30 hidden -translate-x-1/2 lg:block">
            <RotatingBadge
              ringSrc={BAKERI_ASSETS.testimonials.badgeRing}
              centerLabel="5.0"
              bgColor="#FF95C3"
              size={134}
            />
          </div>

          {/* Left Card: Sky Blue Review Quotes */}
          <div className="relative flex min-h-[540px] flex-col justify-between rounded-[36px] bg-sky px-7 py-10 text-center sm:px-12 sm:py-12 lg:min-h-[600px]">
            {/* Lime flower sticker overlapping top left */}
            <div className="pointer-events-none absolute -top-9 left-8 flex h-[86px] w-[86px] items-center justify-center">
              <Image
                src={BAKERI_ASSETS.testimonials.reviewSticker}
                alt=""
                fill
                className="object-contain"
              />
              <Image
                src={BAKERI_ASSETS.testimonials.reviewStickerIcon}
                alt=""
                width={38}
                height={44}
                className="relative z-10 object-contain"
              />
            </div>

            <div className="my-auto flex flex-col gap-7 pt-6">
              {REVIEW_QUOTES.map((item) => (
                <div key={item.author} className="flex flex-col items-center gap-1.5">
                  <span className="font-sans text-[14px] font-semibold text-espresso/80">
                    {item.author}
                  </span>
                  <p className="max-w-[420px] font-display text-[17px] leading-[1.4] text-espresso sm:text-[21px]">
                    {item.quote}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 pt-2">
              <span className="font-display text-[40px] leading-none text-espresso">
                5.0
              </span>
              <div className="flex flex-col items-start gap-1">
                <StarRating />
                <p className="font-sans text-[13px] font-semibold text-espresso">
                  Loved by 5,000+ happy customers
                </p>
              </div>
            </div>
          </div>

          {/* Right Card: Portrait Photo with Emma Collins floating card at bottom right */}
          <div className="relative min-h-[540px] w-full overflow-hidden rounded-[36px] lg:min-h-[600px]">
            <Image
              src={BAKERI_ASSETS.testimonials.emmaMain}
              alt="Emma Collins enjoying fresh pastries at Bakeri"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />

            {/* Floating profile card pinned bottom right matching video_2.mov 00:15.833 */}
            <div className="absolute right-6 bottom-6 z-20 flex flex-col items-center">
              <div className="relative -mb-5 z-20 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white shadow-sm">
                <Image
                  src={BAKERI_ASSETS.plusIcon}
                  alt=""
                  width={18}
                  height={18}
                />
              </div>
              <div className="w-[172px] rounded-[18px] bg-white p-3 pt-6 text-center shadow-xl">
                <div className="relative h-[112px] w-full overflow-hidden rounded-[10px]">
                  <Image
                    src={BAKERI_ASSETS.testimonials.emmaThumb}
                    alt="Emma Collins"
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2.5 font-sans text-[14px] font-bold text-espresso">
                  Emma Collins
                </p>
                <p className="font-sans text-[11px] font-medium text-espresso/75">
                  Pastry Enthusiast
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Social Gallery Cards matching video_2.mov 00:15.833 - 00:16.667 */}
        <div className="social-gallery-grid mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BAKERI_ASSETS.testimonials.socialCards.map((imgUrl, idx) => (
            <div
              key={imgUrl}
              className="social-gallery-card group overflow-hidden rounded-[22px] bg-white shadow-sm"
            >
              <div className="relative h-[300px] w-full overflow-hidden sm:h-[330px]">
                <Image
                  src={imgUrl}
                  alt={`Bakeri guest highlight ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex h-[48px] items-center justify-between bg-white px-4">
                <div className="flex items-center gap-2">
                  <BrandMark className="h-4 w-4" />
                  <span className="font-sans text-[14px] font-bold text-espresso">
                    Bakeri
                  </span>
                </div>
                <Image
                  src={BAKERI_ASSETS.testimonials.heartIcon}
                  alt="Like"
                  width={18}
                  height={18}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tilted Lime HAPPY BITES Ribbon matching video_2.mov 00:16.667 */}
      <div className="mt-14 mb-4">
        <MarqueeRibbon
          text="HAPPY BITES"
          bgColor="#D6DE67"
          textColor="#552D24"
          angle={3.5}
          speed={22}
          size="sm"
        />
      </div>
    </section>
  );
}
