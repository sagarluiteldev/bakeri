"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface RotatingBadgeProps {
  ringSrc: string;
  iconSrc?: string;
  centerLabel?: string;
  bgColor?: string;
  size?: number;
  iconSize?: number;
  className?: string;
}

export default function RotatingBadge({
  ringSrc,
  iconSrc,
  centerLabel,
  bgColor = "#F9E47C",
  size = 120,
  iconSize = 40,
  className = "",
}: RotatingBadgeProps) {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ringRef.current, {
        rotation: 360,
        duration: 14,
        ease: "none",
        repeat: -1,
      });
    }, ringRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: bgColor,
      }}
      className={`relative flex shrink-0 items-center justify-center rounded-full shadow-sm ${className}`}
    >
      <div
        ref={ringRef}
        className="absolute inset-0 flex items-center justify-center p-1"
      >
        <Image
          src={ringSrc}
          alt="Badge"
          width={size}
          height={size}
          className="h-full w-full object-contain"
        />
      </div>
      {centerLabel ? (
        <span className="relative z-10 font-display text-[20px] leading-none text-espresso">
          {centerLabel}
        </span>
      ) : iconSrc ? (
        <Image
          src={iconSrc}
          alt=""
          width={iconSize}
          height={iconSize}
          className="relative z-10 object-contain"
        />
      ) : null}
    </div>
  );
}
