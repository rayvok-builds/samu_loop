"use client";

import { useEffect, useRef, ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  /** Optional clip-path mask reveal from bottom for photography */
  mask?: boolean;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 32,
  duration = 0.9,
  mask = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      if (mask) {
        gsap.fromTo(
          el,
          {
            clipPath: "inset(100% 0% 0% 0%)",
            opacity: 0.4,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: duration + 0.15,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          {
            y,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, y, duration, mask]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
