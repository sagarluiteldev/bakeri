"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { BAKERI_ASSETS } from "@/data/bakeriData";
import SectionStamp from "@/components/ui/SectionStamp";
import PillButton from "@/components/ui/PillButton";
import MarqueeRibbon from "@/components/ui/MarqueeRibbon";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const croissantRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(croissantRef.current, {
        y: -35,
        rotate: 2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".about-float-icon", {
        y: -10,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.45,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28"
    >
      <div className="relative z-20 mx-auto max-w-[1280px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Left aligned headline + stamp + copy + button */}
          <div className="flex flex-col items-start lg:col-span-6">
            <div className="relative inline-block">
              <div className="absolute -top-5 left-[44%] z-20 -translate-x-1/2 -rotate-3">
                <SectionStamp label="ABOUT US" />
              </div>
              <h2 className="pt-4 font-display text-[42px] leading-[1.14] text-espresso sm:text-[56px] lg:text-[68px]">
                CRAFTED WITH
                <br />
                OUR CARE
              </h2>
            </div>

            <p className="mt-6 max-w-[460px] font-sans text-[17px] font-medium leading-[1.6] text-espresso">
              We make every bake with care, using fresh ingredients and simple
              recipes to create sweet moments worth sharing
            </p>

            <div className="mt-7">
              <PillButton label="LEARN MORE" href="/about" variant="lime" />
            </div>
          </div>

          {/* Right Column: Giant golden croissant overlapping yellow marquee below */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="relative h-[430px] w-full max-w-[560px] sm:h-[560px] lg:h-[620px]">
              <Image
                src={BAKERI_ASSETS.about.shape}
                alt=""
                fill
                className="object-contain opacity-90"
              />

              <div ref={croissantRef} className="relative z-30 h-full w-full">
                <Image
                  src={BAKERI_ASSETS.about.croissantPhoto}
                  alt="Golden flaky Bakeri croissant"
                  fill
                  sizes="(max-width: 1024px) 95vw, 560px"
                  className="object-contain drop-shadow-[0_26px_36px_rgba(85,45,36,0.18)]"
                />
              </div>

              <div className="about-float-icon absolute top-[18%] right-[6%] z-40 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-sky/90 shadow-sm">
                <Image
                  src={BAKERI_ASSETS.about.floatIconOne}
                  alt=""
                  width={32}
                  height={36}
                  className="object-contain"
                />
              </div>

              <div className="about-float-icon absolute bottom-[26%] left-[4%] z-40 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-sky/90 shadow-sm">
                <Image
                  src={BAKERI_ASSETS.about.floatIconTwo}
                  alt=""
                  width={32}
                  height={36}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tilted butter-yellow FRESH JOY ribbon running BEHIND the base of the croissant */}
      <div className="relative z-10 -mt-20 sm:-mt-28">
        <MarqueeRibbon
          text="FRESH JOY"
          bgColor="#F9E47C"
          textColor="#552D24"
          angle={3.2}
          speed={24}
          size="sm"
          reverse
        />
      </div>
    </section>
  );
}
