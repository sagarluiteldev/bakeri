"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { BAKERI_ASSETS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import RotatingBadge from "@/components/ui/RotatingBadge";
import MarqueeRibbon from "@/components/ui/MarqueeRibbon";

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftFlowerRef = useRef<HTMLDivElement>(null);
  const ctaFlowerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(leftFlowerRef.current, {
        rotation: 360,
        duration: 22,
        ease: "none",
        repeat: -1,
      });
      gsap.to(ctaFlowerRef.current, {
        rotation: -360,
        duration: 18,
        ease: "none",
        repeat: -1,
      });

      gsap.fromTo(
        ".cta-float-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".cta-stage",
            start: "top 75%",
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
      className="relative w-full overflow-hidden pt-16 pb-4 lg:pt-24"
    >
      {/* Subtle large soft cream backdrop behind CTA stage */}
      <div className="pointer-events-none absolute top-10 left-1/2 -z-10 h-[960px] w-[1240px] -translate-x-1/2 opacity-80">
        <Image
          src={BAKERI_ASSETS.hero.scallopBg}
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="mx-auto max-w-[1280px] px-6">
        {/* Heading with overlapping LET'S TALK stamp */}
        <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
          <div className="relative inline-block">
            <div className="absolute -top-5 left-1/2 z-20 -translate-x-1/2 -rotate-2">
              <SectionStamp label="LET’S TALK" />
            </div>
            <h2 className="pt-5 font-display text-[36px] leading-[1.18] text-espresso sm:text-[52px] lg:text-[64px]">
              YOUR NEXT SWEET
              <br />
              FAVORITE IS WAITING
            </h2>
          </div>
        </div>

        {/* Centered Portrait Collage Stage matching video_2.mov 00:17.500 - 00:18.333 */}
        <div className="cta-stage relative mx-auto mt-12 flex max-w-[820px] flex-col items-center">
          <div className="relative w-full max-w-[540px]">
            {/* Central Rounded Portrait */}
            <div className="relative h-[460px] w-full overflow-hidden rounded-[36px] sm:h-[580px]">
              <Image
                src={BAKERI_ASSETS.cta.mainPhoto}
                alt="Guest enjoying freshly baked Bakeri treat"
                fill
                sizes="(max-width: 768px) 95vw, 540px"
                className="object-cover"
              />
            </div>

            {/* Upper Left Floating Card: TREATS / Sweet Moments */}
            <div className="cta-float-card absolute top-8 -left-6 z-20 hidden flex-col items-center md:-left-28 md:flex">
              <div className="relative -mb-5 z-20 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white shadow-sm">
                <Image
                  src={BAKERI_ASSETS.plusIcon}
                  alt=""
                  width={18}
                  height={18}
                />
              </div>
              <div className="w-[178px] rounded-[18px] bg-white p-3.5 pt-6 text-center shadow-xl">
                <div className="relative h-[120px] w-full overflow-hidden rounded-[10px]">
                  <Image
                    src={BAKERI_ASSETS.cta.treatsThumb}
                    alt="Sweet Moments"
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-2.5 font-display text-[18px] leading-tight text-espresso">
                  TREATS
                </h3>
                <p className="font-sans text-[12px] font-medium text-espresso/80">
                  Sweet Moments
                </p>
              </div>
            </div>

            {/* Lower Left Rotating Lime Flower Sticker */}
            <div className="pointer-events-none absolute -bottom-10 -left-12 z-20 hidden h-[116px] w-[116px] items-center justify-center md:flex">
              <div ref={leftFlowerRef} className="absolute inset-0">
                <Image
                  src={BAKERI_ASSETS.cta.outerFlower}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>
              <Image
                src={BAKERI_ASSETS.hero.flowerIcon}
                alt=""
                width={42}
                height={48}
                className="relative z-10 object-contain"
              />
            </div>

            {/* Top Right Pink Rotating 24/7 Support Badge */}
            <div className="absolute -top-8 -right-6 z-20 hidden sm:block md:-right-14">
              <RotatingBadge
                ringSrc={BAKERI_ASSETS.cta.supportRing}
                centerLabel="24/7"
                bgColor="#FF95C3"
                size={126}
              />
            </div>

            {/* Middle Right Floating Card: TASTE / Rich Flavors */}
            <div className="cta-float-card absolute top-[34%] -right-6 z-20 hidden flex-col items-center md:-right-28 md:flex">
              <div className="relative -mb-5 z-20 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white shadow-sm">
                <Image
                  src={BAKERI_ASSETS.plusIcon}
                  alt=""
                  width={18}
                  height={18}
                />
              </div>
              <div className="w-[178px] rounded-[18px] bg-white p-3.5 pt-6 text-center shadow-xl">
                <div className="relative h-[120px] w-full overflow-hidden rounded-[10px]">
                  <Image
                    src={BAKERI_ASSETS.cta.tasteThumb}
                    alt="Rich Flavors"
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-2.5 font-display text-[18px] leading-tight text-espresso">
                  TASTE
                </h3>
                <p className="font-sans text-[12px] font-medium text-espresso/80">
                  Rich Flavors
                </p>
              </div>
            </div>

            {/* Bottom Right Lime Scalloped Stamp matching video_2.mov 00:18.333 */}
            <div className="pointer-events-none absolute -right-4 -bottom-16 z-20 hidden rotate-[-10deg] md:-right-28 md:block">
              <div className="relative flex h-[110px] w-[205px] items-center justify-center rounded-[24px] bg-lime px-4 py-3 text-center shadow-sm">
                <p className="font-display text-[13px] leading-[1.35] text-espresso">
                  A DELICIOUS FAVORITE YOU&apos;LL WANT AGAIN
                </p>
              </div>
            </div>

            {/* Bottom Center Pink Flower Arrow CTA Button linking to /contact */}
            <div className="relative z-30 -mt-14 flex justify-center">
              <Link
                href="/contact"
                aria-label="Contact Bakeri"
                className="group relative flex h-[112px] w-[112px] items-center justify-center transition-transform duration-300 hover:scale-105"
              >
                <div ref={ctaFlowerRef} className="absolute inset-0">
                  <Image
                    src={BAKERI_ASSETS.cta.innerFlower}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
                <ArrowRight className="relative z-10 h-6 w-6 text-espresso transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <p className="mt-6 max-w-[480px] text-center font-sans text-[16px] font-medium leading-[1.6] text-espresso">
            Freshly baked, beautifully made, and ready to make your day a little
            sweeter. Pick your favorite treat and let us bake something special
            for you.
          </p>
        </div>
      </div>

      {/* Giant Full Width BAKED WITH LOVE Marquee sitting directly above Footer */}
      <div className="mt-10">
        <MarqueeRibbon
          text="BAKED WITH LOVE"
          bgColor="transparent"
          textColor="#552D24"
          size="xl"
          speed={26}
          showStar={false}
        />
      </div>
    </section>
  );
}
