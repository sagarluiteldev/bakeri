"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface MarqueeRibbonProps {
  text: string;
  bgColor?: string;
  textColor?: string;
  angle?: number;
  speed?: number;
  reverse?: boolean;
  size?: "sm" | "md" | "xl" | "hero";
  showStar?: boolean;
  className?: string;
}

function SparkleIcon({
  color,
  size = 28,
  className = "",
}: {
  color: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M21.1087 0.214633C21.749 0.657245 22.1525 1.06045 22.4003 1.80147C22.4497 2.09137 22.491 2.38269 22.5261 2.67466C22.9391 5.73025 23.9356 8.65633 25.8895 11.0706C25.9483 11.1444 26.0072 11.2181 26.0678 11.2941C28.6969 14.5704 32.4421 16.7914 36.6255 17.3844C36.8547 17.402 37.084 17.4188 37.3133 17.4348C38.1736 17.5132 38.7734 17.8289 39.4269 18.3835C39.9507 19.0158 40.0497 19.5228 39.9805 20.3398C39.7918 21.1729 39.4753 21.608 38.7727 22.0862C38.3282 22.287 37.9178 22.4028 37.4365 22.475C37.3104 22.4949 37.1843 22.5148 37.0543 22.5352C36.9211 22.5561 36.7879 22.5769 36.6507 22.5983C32.9337 23.22 29.77 24.786 27.0973 27.4596C26.98 27.5739 26.8627 27.6882 26.7419 27.8059C25.3825 29.2054 24.3001 31.0112 23.6081 32.833C23.5608 32.9542 23.5608 32.9542 23.5125 33.0778C22.9697 34.4879 22.6594 35.882 22.4632 37.3806C22.335 38.2941 22.1743 38.8915 21.4609 39.5162C20.7381 39.9685 20.1644 40.0756 19.3137 39.9528C18.6119 39.6843 18.1868 39.3064 17.8255 38.639C17.5704 38.0165 17.4928 37.3475 17.3846 36.6868C16.5768 32.1911 14.4295 28.1301 10.6159 25.4698C8.227 23.8683 5.70351 22.9211 2.85042 22.5638C1.79781 22.4185 1.04614 22.1193 0.332867 21.3137C0.00145001 20.6237 -0.0708579 20.0009 0.0644676 19.2483C0.459993 18.4565 0.906971 17.9349 1.74304 17.6001C2.17349 17.4649 2.61178 17.4347 3.0588 17.4012C6.32062 17.076 9.31563 15.5875 11.7986 13.4887C11.9075 13.3993 12.0165 13.31 12.1288 13.2179C14.9899 10.7786 16.9272 7.03087 17.3799 3.31485C17.6464 1.21165 17.6464 1.21165 18.399 0.495374C19.229 -0.0889007 20.1561 -0.120878 21.1087 0.214633Z"
        fill={color}
      />
    </svg>
  );
}

export default function MarqueeRibbon({
  text,
  bgColor = "#FF95C3",
  textColor = "#552D24",
  angle = 0,
  speed = 22,
  reverse = false,
  size = "md",
  showStar = true,
  className = "",
}: MarqueeRibbonProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration: speed,
          ease: "none",
          repeat: -1,
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, [reverse, speed]);

  const items = Array.from({ length: 8 });
  const isHero = size === "hero";
  const textClasses = isHero
    ? "text-[24px] leading-[1.55] min-[810px]:text-[32px] min-[810px]:leading-[1.5] min-[1500px]:text-[40px] min-[1500px]:leading-[1.5]"
    : size === "xl"
    ? "text-[62px] sm:text-[96px] lg:text-[138px] leading-[1.08] py-2"
    : size === "sm"
    ? "text-[22px] sm:text-[26px] leading-[1.35] py-2.5"
    : "text-[26px] md:text-[32px] leading-[1.35] py-3";

  const wrapperPad = isHero ? "py-[4px] min-[810px]:py-[8px]" : "";
  const groupGap = isHero ? "gap-[24px] pr-[24px] min-[810px]:gap-[40px] min-[810px]:pr-[40px]" : "gap-7 pr-7";
  const itemGap = isHero ? "gap-[24px] min-[810px]:gap-[40px]" : "gap-7";

  return (
    <div
      style={{
        backgroundColor: bgColor,
        rotate: angle !== 0 ? `${angle}deg` : undefined,
      }}
      className={`relative left-1/2 -translate-x-1/2 w-[124dvw] overflow-hidden select-none ${wrapperPad} ${className}`}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            className={`flex shrink-0 items-center ${groupGap}`}
          >
            {items.map((_, idx) => (
              <div key={idx} className={`flex items-center ${itemGap}`}>
                <span
                  style={{ color: textColor }}
                  className={`font-display whitespace-nowrap ${textClasses}`}
                >
                  {text}
                </span>
                {showStar && (
                  <SparkleIcon
                    color={textColor}
                    size={size === "xl" ? 42 : size === "sm" ? 22 : isHero ? 40 : 28}
                    className={
                      isHero
                        ? "h-[24px] w-[24px] min-[810px]:h-[40px] min-[810px]:w-[40px]"
                        : ""
                    }
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
