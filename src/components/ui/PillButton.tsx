"use client";

import Link from "next/link";
import Image from "next/image";
import { BAKERI_ASSETS } from "@/data/bakeriData";

interface PillButtonProps {
  label: string;
  href: string;
  variant?: "lime" | "white";
  size?: "sm" | "md";
  className?: string;
}

export default function PillButton({
  label,
  href,
  variant = "lime",
  size = "md",
  className = "",
}: PillButtonProps) {
  const bgClass =
    variant === "lime" ? "bg-lime text-espresso" : "bg-white text-espresso";
  const isSm = size === "sm";
  const sizeClass = isSm
    ? "h-[40px] px-4 text-[11px] gap-2 leading-none"
    : "px-[24px] pt-[14px] pb-[12px] text-[14px] leading-[1.4] gap-[10px]";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center rounded-[50px] font-display tracking-[0em] uppercase transition-transform active:scale-95 ${bgClass} ${sizeClass} ${className}`}
    >
      <span
        className={`relative block overflow-hidden whitespace-nowrap ${
          isSm ? "h-[15px] leading-[15px]" : "h-[19.6px] leading-[19.6px]"
        }`}
      >
        <span className="block transition-transform duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="block transition-transform duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none"
        >
          {label}
        </span>
      </span>
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${
          isSm ? "h-[16px] w-[16px]" : "h-[18px] w-[20px]"
        }`}
      >
        <Image
          src={BAKERI_ASSETS.buttonArrow}
          alt=""
          width={20}
          height={20}
          className={`absolute inset-0 object-contain -translate-x-[30px] transition-transform duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none ${
            isSm ? "h-[16px] w-[16px]" : "h-[20px] w-[20px]"
          }`}
        />
        <Image
          src={BAKERI_ASSETS.buttonArrow}
          alt=""
          width={20}
          height={20}
          className={`object-contain transition-transform duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:translate-x-[30px] group-focus-visible:translate-x-[30px] motion-reduce:transition-none ${
            isSm ? "h-[16px] w-[16px]" : "h-[20px] w-[20px]"
          }`}
        />
      </span>
    </Link>
  );
}
