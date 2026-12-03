import Image from "next/image";
import { BAKERI_ASSETS } from "@/data/bakeriData";

interface SectionStampProps {
  label: string;
  className?: string;
}

export default function SectionStamp({
  label,
  className = "",
}: SectionStampProps) {
  return (
    <div
      className={`relative inline-flex min-h-[54px] min-w-[126px] items-center justify-center px-5 py-2.5 select-none ${className}`}
    >
      <Image
        src={BAKERI_ASSETS.sectionStampShape}
        alt=""
        fill
        className="object-fill"
      />
      <span className="relative z-10 whitespace-nowrap font-display text-[12px] leading-none tracking-wide text-espresso sm:text-[13px]">
        {label}
      </span>
    </div>
  );
}
