"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "top top",
          scrub: 0.7,
        },
      });

      // Framed photo card on the warm About canvas expands into full-bleed CTA background
      tl.fromTo(
        ".cta-frame",
        {
          clipPath: "inset(14% 20% 14% 20% round 2rem)",
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 0rem)",
          ease: "power2.inOut",
        },
        0
      )
        .fromTo(
          ".cta-bg-img",
          { scale: 1.18 },
          { scale: 1, ease: "power2.out" },
          0
        )
        .fromTo(
          ".cta-scrim",
          { opacity: 0.15 },
          { opacity: 0.5, ease: "power2.out" },
          0.15
        )
        .fromTo(
          ".cta-copy",
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, ease: "power3.out" },
          0.35
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="connect"
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden rounded-b-[2.5rem] bg-canvas px-6 text-center text-white"
    >
      {/* Expanding photographic portal that starts framed inside the About canvas and becomes full-bleed */}
      <div className="cta-frame absolute inset-0 overflow-hidden bg-[#141413] will-change-[clip-path]">
        <Image
          src={PHOTOGRAPHER.ctaImage}
          alt={PHOTOGRAPHER.ctaImageAlt}
          fill
          sizes="100vw"
          className="cta-bg-img object-cover object-center will-change-transform"
        />

        {/* Restrained dark scrim that deepens as the image expands */}
        <div
          aria-hidden="true"
          className="cta-scrim pointer-events-none absolute inset-0 bg-black will-change-opacity"
          style={{ opacity: 0.48 }}
        />
      </div>

      {/* Minimal CTA: just one headline and one button */}
      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-8">
        <h2
          id="cta-heading"
          className="cta-copy font-sans text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-white"
        >
          Have something in mind?
        </h2>

        <a
          href="#footer"
          className="cta-copy group inline-flex items-center gap-3 rounded-full bg-[#e86a2a] p-1.5 pr-7 text-xs font-medium tracking-[0.02em] text-white shadow-xl shadow-black/25 transition-all duration-300 hover:bg-[#d55d21]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#e86a2a] transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4 stroke-[2]" />
          </span>
          <span>Get in Touch</span>
        </a>
      </div>
    </section>
  );
}
