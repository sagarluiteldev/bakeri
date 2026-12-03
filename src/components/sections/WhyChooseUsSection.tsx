"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { BAKERI_ASSETS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import ScrollRevealText from "@/components/ui/ScrollRevealText";
import RotatingBadge from "@/components/ui/RotatingBadge";
import WavyDivider from "@/components/ui/WavyDivider";

function WhiteCheckIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        d="M17.6369 0.175967C20.2384 0.654304 22.5096 1.72321 24.4338 3.28144C26.1293 4.7801 26.7775 5.62519 26.9123 5.79044C28.4275 7.68017 29.3925 9.9919 29.8244 12.3635C30.1635 14.1354 30.1418 16.0168 29.8244 17.6369C29.3461 20.2384 28.2772 22.5096 26.7189 24.4338C25.2203 26.1293 24.3752 26.7775 24.2099 26.9123C22.3202 28.4275 20.0085 29.3925 17.6369 29.8244C15.8649 30.1635 13.9835 30.1418 12.3635 29.8244C9.76199 29.3461 7.49078 28.2772 5.56659 26.7189C3.87108 25.2203 3.22284 24.3752 3.08803 24.2099C1.57286 22.3202 0.607923 20.0085 0.175967 17.6369C-0.16309 15.8649 -0.141423 13.9835 0.175967 12.3635C0.654304 9.76199 1.72321 7.49078 3.28144 5.56659C4.7801 3.87108 5.62519 3.22284 5.79044 3.08803C7.68017 1.57286 9.9919 0.607923 12.3635 0.175967C14.1354 -0.16309 16.0168 -0.141423 17.6369 0.175967ZM20.1518 10.0177L12.715 17.4611L9.14814 14.2563C8.27136 13.4577 7.21281 13.4375 6.54689 13.8823C6.16906 14.6063 6.27755 15.5966 7.05661 16.3332L11.4022 20.2979C12.2321 21.0032 13.6212 20.9077 14.6579 19.6829L23.1665 11.2655C23.8204 10.1387 23.7163 9.33811 23.423 8.97968C22.056 7.86119 21.1321 9.03457 20.1518 10.0177Z"
        fill="white"
      />
    </svg>
  );
}

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stat-pill",
        { scale: 0.78, opacity: 0, y: 20 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: ".why-statement-block",
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".feature-bento-card",
        { y: 55, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".feature-bento-grid",
            start: "top 80%",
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
      className="relative w-full overflow-hidden py-16 lg:py-24"
    >
      {/* Subtle large soft cloud behind statement */}
      <div className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-[720px] w-[1240px] -translate-x-1/2 opacity-80">
        <Image
          src={BAKERI_ASSETS.whyChooseUs.cloudShape}
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="mx-auto max-w-[1280px] px-6">
        {/* 4-Line Inline Statement with embedded stat pills & rotating badge matching video_2.mov 00:10.833 */}
        <div className="why-statement-block relative flex flex-col items-center text-center">
          <div className="relative mb-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <div className="stat-pill inline-flex flex-col items-center justify-center rounded-full bg-butter px-7 py-3 shadow-sm">
              <span className="font-display text-[26px] leading-none text-espresso sm:text-[32px]">
                98%
              </span>
              <span className="mt-1 font-sans text-[12px] font-semibold text-espresso">
                Love Every Bite
              </span>
            </div>

            <div className="relative inline-block">
              <div className="absolute -top-7 left-1/2 z-20 -translate-x-1/2 -rotate-3">
                <SectionStamp label="WHY CHOOSE US" />
              </div>
              <span className="font-display text-[34px] leading-[1.2] sm:text-[54px] lg:text-[70px]">
                <ScrollRevealText text="FROM BUTTERY" />
              </span>
            </div>
          </div>

          <div className="font-display text-[34px] leading-[1.2] sm:text-[54px] lg:text-[70px]">
            <ScrollRevealText text="PASTRIES TO DECADENT" />
          </div>

          <div className="my-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-display text-[34px] leading-[1.2] sm:text-[54px] lg:text-[70px]">
            <ScrollRevealText text="CAKES WE" />
            <RotatingBadge
              ringSrc={BAKERI_ASSETS.whyChooseUs.badgeRing}
              iconSrc={BAKERI_ASSETS.whyChooseUs.badgeIcon}
              bgColor="#F9E47C"
              size={84}
              iconSize={30}
            />
            <ScrollRevealText text="MAKE EVERY" />
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <span className="font-display text-[34px] leading-[1.2] sm:text-[54px] lg:text-[70px]">
              <ScrollRevealText text="BITE COUNT" />
            </span>

            <div className="stat-pill inline-flex items-center gap-3 rounded-full bg-lime py-2.5 pr-3 pl-7 shadow-sm">
              <div className="flex flex-col items-start">
                <span className="font-display text-[24px] leading-none text-espresso sm:text-[28px]">
                  12K+
                </span>
                <span className="mt-0.5 font-sans text-[12px] font-semibold text-espresso">
                  Treats Baked
                </span>
              </div>
              <div className="relative h-[54px] w-[54px] shrink-0">
                <Image
                  src={BAKERI_ASSETS.whyChooseUs.cardTwoSticker}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SIDE BY SIDE 50% / 50% Feature Bento Row matching video_2.mov 00:11.667 */}
        <div className="feature-bento-grid mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Croissant photo background + centered cream scalloped cloud */}
          <div className="feature-bento-card relative flex min-h-[540px] items-center justify-center overflow-hidden rounded-[36px] p-6 sm:min-h-[600px] sm:p-10">
            <Image
              src={BAKERI_ASSETS.whyChooseUs.cardOnePhoto}
              alt="Fresh flaky Bakeri pastry layers"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />

            <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center justify-center px-8 py-12 text-center sm:px-12">
              <Image
                src={BAKERI_ASSETS.whyChooseUs.cardOneBlob}
                alt=""
                fill
                className="object-contain"
              />
              <div className="relative z-10 flex flex-col items-center">
                <Image
                  src={BAKERI_ASSETS.whyChooseUs.cardOneIcon}
                  alt=""
                  width={48}
                  height={56}
                  className="object-contain"
                />
                <h3 className="mt-4 max-w-[280px] font-display text-[19px] leading-[1.35] text-espresso sm:text-[22px]">
                  MADE WITH CARE, TRUSTED FOR EVERY OCCASION
                </h3>
                <WavyDivider className="my-4" />
                <p className="max-w-[310px] font-sans text-[14px] font-medium leading-[1.55] text-espresso sm:text-[15px]">
                  For over 8 years, we&apos;ve turned simple ingredients into
                  treats worth coming back for. With 25,000+ orders served, we
                  focus on careful baking, honest quality, and thoughtful
                  finishing touches.
                </p>
              </div>
            </div>
          </div>

          {/* Right Card: Butter yellow container with tilted striped note + orange 24/7 card + flower sticker + circle thumb */}
          <div className="feature-bento-card relative flex min-h-[540px] items-center justify-center overflow-hidden rounded-[36px] bg-butter p-6 sm:min-h-[600px] sm:p-10">
            <div className="relative flex w-full max-w-[390px] items-center justify-center py-6">
              {/* Tilted striped stationery note card peeking out behind top-left */}
              <div className="pointer-events-none absolute -top-6 -left-8 h-[330px] w-[260px] -rotate-12 overflow-hidden rounded-[26px] opacity-90 shadow-sm sm:-left-12">
                <Image
                  src={BAKERI_ASSETS.whyChooseUs.cardTwoPaper}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

              {/* Main vibrant orange 24/7 card */}
              <div className="relative z-10 flex min-h-[410px] w-full max-w-[330px] rotate-2 flex-col justify-between rounded-[28px] bg-orange p-7 text-white shadow-[0_24px_40px_rgba(85,45,36,0.18)]">
                <div className="flex flex-col gap-3.5">
                  <WhiteCheckIcon />
                  <p className="font-sans text-[15px] font-semibold leading-[1.55] text-white/95">
                    Whether you have a question, need help with an order, or
                    want a recommendation, our friendly team is always here to
                    help
                  </p>
                </div>

                <div className="mt-10 flex flex-col gap-1.5 pr-12">
                  <span className="font-display text-[42px] leading-none text-white">
                    24/7
                  </span>
                  <p className="font-sans text-[14px] font-semibold leading-[1.4] text-white/95">
                    Here When You Need Us, Whenever You Need Us
                  </p>
                </div>
              </div>

              {/* Dark espresso flower sticker overlapping top right of orange card */}
              <div className="pointer-events-none absolute top-0 right-0 z-20 h-[86px] w-[86px] sm:-right-4">
                <Image
                  src={BAKERI_ASSETS.whyChooseUs.cardTwoSticker}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              {/* Circular customer photo overlapping bottom right of orange card */}
              <div className="absolute -right-2 -bottom-4 z-20 h-[126px] w-[126px] overflow-hidden rounded-full border-4 border-butter bg-white shadow-md sm:-right-8">
                <Image
                  src={BAKERI_ASSETS.whyChooseUs.cardTwoThumb}
                  alt="Smiling Bakeri guest"
                  fill
                  sizes="126px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
