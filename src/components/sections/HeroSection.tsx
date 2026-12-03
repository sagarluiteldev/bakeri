"use client";

import { MouseEvent, useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { BAKERI_ASSETS } from "@/data/bakeriData";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import MarqueeRibbon from "@/components/ui/MarqueeRibbon";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const croissantRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const flowerStickerRef = useRef<HTMLDivElement>(null);
  const flowerIconRef = useRef<HTMLDivElement>(null);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll(".hero-word");
      if (words && words.length > 0) {
        gsap.from(words, {
          y: 36,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          delay: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      }

      if (flowerStickerRef.current) {
        gsap.from(flowerStickerRef.current, {
          scale: 0.25,
          duration: 0.65,
          delay: 0.35,
          ease: "back.out(1.4)",
          clearProps: "transform",
        });
      }

      if (stampRef.current) {
        gsap.fromTo(
          stampRef.current,
          { scale: 0.55, rotate: -11, opacity: 0 },
          {
            scale: 1,
            rotate: 11,
            opacity: 1,
            duration: 0.65,
            delay: 0.45,
            ease: "back.out(1.35)",
          }
        );
      }

      if (croissantRef.current && window.innerWidth >= 810) {
        gsap.from(croissantRef.current, {
          y: 120,
          scale: 0.75,
          rotate: -8,
          duration: 0.85,
          delay: 0.25,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (flowerIconRef.current) {
        gsap.to(flowerIconRef.current, {
          rotation: 360,
          duration: 5,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("categories");
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col items-center justify-center overflow-hidden px-[20px] pt-[130px] pb-[80px] min-[810px]:px-[30px] min-[810px]:pt-[140px] min-[810px]:pb-[100px] min-[1500px]:pt-[180px] min-[1500px]:pb-[492px]"
    >
      {/* Giant white scalloped shape anchored at bottom center over cream page background */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-0 aspect-square h-auto w-[195%] -translate-x-1/2 min-[810px]:w-[118%] min-[1500px]:w-[max(2000px,110dvw)]">
        <Image
          src={BAKERI_ASSETS.hero.scallopBg}
          alt=""
          fill
          priority
          sizes="(min-width: 1500px) 2000px, (min-width: 810px) 118vw, 195vw"
          className="object-cover object-center"
        />
      </div>

      {/* Main Hero Container (max-width: 1440px matching Framer) */}
      <div className="relative z-[2] flex w-full max-w-[1440px] flex-col items-center justify-center">
        <div className="relative flex w-full flex-col items-center justify-center gap-[40px] min-[810px]:gap-[24px]">
          {/* Display Headline */}
          <h1
            ref={headlineRef}
            className="relative z-[1] order-0 w-full max-w-[350px] text-center font-display text-[36px] leading-[1.4] tracking-[0em] text-espresso uppercase select-none min-[810px]:max-w-[750px] min-[810px]:text-[80px] min-[1500px]:max-w-none min-[1500px]:text-[154px]"
          >
            <span className="hero-word inline-block">GOOD</span>{" "}
            <span className="hero-word inline-block">THINGS</span>{" "}
            <span className="hero-word inline-block">COME</span>{" "}
            <span className="hero-word inline-block">BAKED</span>
          </h1>

          {/* Diagonal Pink Marquee Ribbon */}
          <div className="pointer-events-none relative z-[5] order-4 w-full min-[810px]:order-none min-[810px]:absolute min-[810px]:top-[47%] min-[810px]:left-1/2 min-[810px]:-translate-x-1/2 min-[810px]:-translate-y-1/2">
            <MarqueeRibbon
              text="FRESH JOY"
              bgColor="#FF95C3"
              textColor="#552D24"
              angle={-5}
              speed={22}
              size="hero"
            />
          </div>

          {/* Tilted Lavender Scalloped Stamp Badge (hidden on mobile < 810px) */}
          <div
            ref={stampRef}
            className="pointer-events-none absolute top-[171px] left-[17px] z-[10] hidden aspect-[321/182] w-[250px] rotate-[11deg] items-center justify-center p-[16px] select-none min-[810px]:flex min-[1500px]:-top-[51px] min-[1500px]:left-[190px] min-[1500px]:aspect-auto min-[1500px]:h-[182px] min-[1500px]:w-[320px] min-[1500px]:p-[20px]"
          >
            <Image
              src={BAKERI_ASSETS.hero.stampSvg}
              alt=""
              fill
              className="object-fill"
            />
            <p className="relative z-10 w-full text-center font-display text-[21px] leading-[1.4] tracking-[0em] text-espresso uppercase min-[1500px]:text-[24px]">
              A DELICIOUS FAVORITE YOU&apos;LL WANT AGAIN
            </p>
          </div>

          {/* Chocolate Dripping Croissant */}
          <div
            ref={croissantRef}
            className="pointer-events-none relative z-[20] order-5 aspect-[1.06061/1] w-full min-[810px]:order-none min-[810px]:aspect-square min-[810px]:w-[53%] min-[1500px]:absolute min-[1500px]:-top-[65px] min-[1500px]:left-[calc(50.8333%-385.5px)] min-[1500px]:h-[771px] min-[1500px]:w-[771px]"
          >
            <Image
              src={BAKERI_ASSETS.hero.croissant}
              alt="Chocolate filled croissant"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1500px) 771px, (min-width: 810px) 53vw, 100vw"
              className="object-cover object-bottom min-[810px]:object-center"
            />
          </div>

          {/* Bottom-Right Sky Blue Flower Sticker (hidden on mobile < 810px) */}
          <div
            ref={flowerStickerRef}
            className="pointer-events-none absolute right-[25px] bottom-[50px] z-[10] hidden items-center justify-center min-[810px]:flex min-[1500px]:right-[90px] min-[1500px]:-bottom-[90px]"
          >
            <div className="relative h-[112px] w-[112px] min-[1500px]:h-[180px] min-[1500px]:w-[180px]">
              <Image
                src={BAKERI_ASSETS.hero.flowerSticker}
                alt=""
                fill
                className="object-cover"
              />
              <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <div
                  ref={flowerIconRef}
                  className="relative aspect-[0.875/1] w-[61px] min-[1500px]:aspect-auto min-[1500px]:h-[96px] min-[1500px]:w-[84px]"
                >
                  <Image
                    src={BAKERI_ASSETS.hero.flowerIcon}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Center Cream Scalloped Scroll Anchor (Desktop Wide >= 1500px only) */}
          <a
            href="#categories"
            onClick={handleScrollDown}
            aria-label="Scroll to categories"
            className="group absolute -bottom-[455px] left-1/2 z-[10] hidden h-[168px] w-[168px] -translate-x-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso min-[1500px]:flex"
          >
            <Image
              src={BAKERI_ASSETS.hero.scrollBadgeFlower}
              alt=""
              fill
              className="object-cover transition-transform duration-[3000ms] ease-linear group-hover:rotate-[360deg] motion-reduce:transition-none"
            />
            <Image
              src={BAKERI_ASSETS.hero.scrollBadgeArrow}
              alt=""
              width={45}
              height={45}
              className="pointer-events-none relative z-10 h-[45px] w-[45px] object-contain"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
