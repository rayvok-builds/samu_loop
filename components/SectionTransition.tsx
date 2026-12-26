"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

interface SectionTransitionProps {
  variant: "hero-to-photo" | "illustration-to-about";
}

/**
 * Scroll-driven section transition bands connecting contrasting visual worlds.
 * Purely geometric/atmospheric — no duplicated headings or page-level reload transitions.
 */
export function SectionTransition({ variant }: SectionTransitionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      if (variant === "hero-to-photo") {
        // Dark hero (#181817) peels away via rising arch into warm Photography (#eeeae2)
        gsap.fromTo(
          ".tr-arch",
          {
            borderTopLeftRadius: "50% 100%",
            borderTopRightRadius: "50% 100%",
            yPercent: 32,
          },
          {
            borderTopLeftRadius: "0% 0%",
            borderTopRightRadius: "0% 0%",
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      } else {
        // Dark Illustration (#0a0a0a) parts via opposing vertical blinds into About (#f6f4ef)
        const slats = gsap.utils.toArray<HTMLElement>(".tr-slat");
        gsap.fromTo(
          slats,
          { scaleY: 1 },
          {
            scaleY: 0,
            ease: "power2.inOut",
            stagger: { each: 0.04, from: "center" },
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "bottom 42%",
              scrub: 0.6,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [variant]);

  if (variant === "hero-to-photo") {
    return (
      <div
        ref={wrapperRef}
        aria-hidden="true"
        className="relative h-24 w-full overflow-hidden bg-[#181817] md:h-36 lg:h-44"
      >
        <div className="tr-arch absolute inset-x-[-6%] bottom-0 h-full bg-canvas-alt will-change-[transform,border-radius]" />
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative grid h-28 w-full grid-cols-5 overflow-hidden bg-canvas md:h-40 lg:h-48"
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <div
          key={index}
          className="tr-slat h-full w-full origin-top bg-[#0a0a0a] will-change-transform"
        />
      ))}
    </div>
  );
}
