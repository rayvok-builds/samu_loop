"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    let ctx: gsap.Context | null = null;
    let played = false;

    // Set initial hidden state until preloader finishes
    ctx = gsap.context(() => {
      gsap.set(".hero-bg-img", { scale: 1.08 });
      gsap.set(".hero-fade", { y: 26, opacity: 0 });
      gsap.set(".hero-wordmark", { y: 64, opacity: 0 });
    }, el);

    const playReveal = () => {
      if (played || !el) return;
      played = true;

      ctx?.add(() => {
        gsap.to(".hero-bg-img", {
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
        });

        gsap.to(".hero-fade", {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.to(".hero-wordmark", {
          y: 0,
          opacity: 1,
          duration: 1.1,
          delay: 0.22,
          ease: "power3.out",
          clearProps: "transform",
        });
      });
    };

    if (typeof window !== "undefined" && window.__samuPreloaderDone) {
      playReveal();
    } else {
      window.addEventListener("samu:preloader-done", playReveal, { once: true });
    }

    return () => {
      window.removeEventListener("samu:preloader-done", playReveal);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#181817] text-white"
    >
      {/* Prominent centered hero photograph */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <div className="relative h-full w-full max-w-[1600px]">
          <Image
            src={PHOTOGRAPHER.heroImage}
            alt={PHOTOGRAPHER.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="hero-bg-img object-cover object-[50%_18%] md:object-top"
          />
        </div>
      </div>

      {/* Mobile bottom-heavy scrim keeping the face completely clear & bright */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#181817] via-[#181817]/82 to-transparent md:hidden"
      />

      {/* Desktop atmospheric vignette scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-[#181817]/40 via-[#181817]/15 to-[#181817]/75 md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(24,24,23,0.72)_100%)] md:block"
      />

      {/* Foreground Content Layer */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-5 pt-[48svh] sm:px-6 md:justify-between md:px-12 md:pb-6 md:pt-28 lg:px-16">
        {/* Desktop spacer to position side columns at mid-height */}
        <div className="hidden flex-1 md:block" />

        {/* Content columns: stacked cleanly below face on mobile, flanking on desktop */}
        <div className="grid grid-cols-1 items-center gap-5 pb-5 text-center md:grid-cols-12 md:items-center md:gap-8 md:py-10 md:text-left">
          {/* Left Side: Status pill + bold role headline */}
          <div className="hero-fade flex flex-col items-center gap-3 md:col-span-5 md:items-start md:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#262624]/88 px-3.5 py-1.5 text-[11px] font-normal tracking-[0.04em] text-white/90 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#e86a2a]"
              />
              <span>{PHOTOGRAPHER.location}</span>
            </span>

            <h1 className="max-w-sm text-[clamp(1.75rem,6.8vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
              Photographer &amp;
              <br />
              Illustrator based
              <br />
              in {PHOTOGRAPHER.location}
            </h1>
          </div>

          {/* Right Side: Short intro + equal-priority dual pill CTAs */}
          <div className="hero-fade flex flex-col items-center gap-5 md:col-span-4 md:col-start-9 md:items-start">
            <p className="max-w-[300px] text-xs font-light leading-[1.6] text-white/80 md:max-w-[290px] md:text-[13px]">
              {PHOTOGRAPHER.heroHeadlineLine1}{" "}
              {PHOTOGRAPHER.heroHeadlineLine2} {PHOTOGRAPHER.heroSubtext}
            </p>

            <div className="flex w-full max-w-[340px] flex-col gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
              <a
                href="#photography"
                className="group inline-flex w-full items-center justify-between gap-3 rounded-full bg-[#e86a2a] p-1.5 pr-5 text-xs font-medium tracking-[0.01em] text-white shadow-lg shadow-[#e86a2a]/25 transition-all duration-300 hover:bg-[#d55d21] sm:w-auto sm:justify-start"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#e86a2a] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4 stroke-[2]" />
                </span>
                <span className="flex-1 text-center sm:flex-none sm:text-left">
                  Explore Photography
                </span>
              </a>

              <a
                href="#illustrations"
                className="group inline-flex w-full items-center justify-between gap-3 rounded-full border border-white/25 bg-[#232321]/85 p-1.5 pr-5 text-xs font-medium tracking-[0.01em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white/55 hover:bg-white/12 sm:w-auto sm:justify-start"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4 stroke-[2]" />
                </span>
                <span className="flex-1 text-center sm:flex-none sm:text-left">
                  Explore Illustrations
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Bottom Wordmark spanning edge to edge */}
        <div className="hero-wordmark w-full overflow-hidden text-center">
          <p
            aria-label={PHOTOGRAPHER.name}
            className="select-none whitespace-nowrap font-sans text-[clamp(3.3rem,15.5vw,15rem)] font-medium leading-[0.82] tracking-[-0.045em] text-white"
          >
            Samu Loop
          </p>
        </div>
      </div>
    </section>
  );
}
