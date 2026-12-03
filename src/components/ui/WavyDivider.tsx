"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function WavyDivider({ className = "" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();

    const ctx = gsap.context(() => {
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: path,
          start: "top 88%",
          once: true,
        },
      });
    }, pathRef);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      viewBox="0 0 379 20"
      fill="none"
      aria-hidden="true"
      className={`h-[18px] w-full max-w-[340px] ${className}`}
    >
      <path
        ref={pathRef}
        d="M 0 0 C 8.89 0 13.159 4.384 16.589 7.906 C 19.979 11.387 22.323 13.5 26.294 13.5 C 30.264 13.5 32.609 11.387 35.999 7.906 C 39.429 4.384 43.698 0 52.588 0 C 61.478 0 65.747 4.384 69.178 7.906 C 72.567 11.387 74.912 13.5 78.882 13.5 C 82.853 13.5 85.198 11.387 88.587 7.906 C 92.017 4.384 96.287 0 105.177 0 C 114.067 0 118.336 4.384 121.766 7.906 C 125.156 11.387 127.5 13.5 131.471 13.5 C 135.442 13.5 137.786 11.387 141.176 7.906 C 144.606 4.384 148.875 0 157.765 0 C 166.655 0 170.924 4.384 174.354 7.906 C 177.743 11.387 180.088 13.5 184.058 13.5 C 188.029 13.5 190.374 11.387 193.763 7.906 C 197.194 4.384 201.463 0 210.353 0 C 219.243 0 223.512 4.384 226.942 7.906 C 230.332 11.387 232.676 13.5 236.647 13.5 C 240.618 13.5 242.962 11.387 246.352 7.906 C 249.782 4.384 254.052 0 262.941 0 C 271.831 0 276.101 4.384 279.531 7.906 C 282.921 11.387 285.265 13.5 289.236 13.5 C 293.207 13.5 295.551 11.387 298.941 7.906 C 302.372 4.384 306.641 0 315.531 0 C 324.421 0 328.69 4.384 332.121 7.906 C 335.511 11.387 337.855 13.5 341.826 13.5 C 345.797 13.5 348.142 11.387 351.532 7.906 C 354.962 4.384 359.232 0 368.122 0 C 370.297 0 372.061 1.007 372.061 2.25"
        stroke="#F6700F"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(3.939 3)"
      />
    </svg>
  );
}
