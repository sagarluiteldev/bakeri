"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export default function ScrollRevealText({
  text,
  className = "",
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const words = containerRef.current?.querySelectorAll(".reveal-word");
      if (!words?.length) return;

      gsap.fromTo(
        words,
        { color: "#D5CDB9" },
        {
          color: "#552D24",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 86%",
            end: "bottom 42%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <span ref={containerRef} className={className}>
      {text.split(" ").map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="reveal-word mr-[0.22em] inline-block text-taupe last:mr-0"
        >
          {word}
        </span>
      ))}
    </span>
  );
}
