"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FEATURED_PROJECT } from "@/data/projects";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function FeaturedProject() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".featured-reveal").forEach((node) => {
        gsap.fromTo(
          node,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: node,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".featured-img-mask").forEach((wrap) => {
        gsap.fromTo(
          wrap,
          { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.7 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrap,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      const banner = el.querySelector(".featured-banner-img");
      if (banner) {
        gsap.fromTo(
          banner,
          { yPercent: -6, scale: 1.06 },
          {
            yPercent: 6,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: banner.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const [lead, second, third] = FEATURED_PROJECT.images;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-project-heading"
      className="bg-obsidian py-28 text-ink-light md:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Header Metadata */}
        <div className="featured-reveal mb-14 md:mb-20 flex flex-col gap-8 border-b border-rule-light pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
              {FEATURED_PROJECT.eyebrow}
            </p>
            <h2
              id="featured-project-heading"
              className="mt-3 font-serif text-[clamp(2.8rem,6.5vw,5.6rem)] font-light leading-[0.98] tracking-[-0.025em] text-ink-light"
            >
              {FEATURED_PROJECT.title}
            </h2>
            <p className="mt-4 font-serif text-xl italic text-ink-light/78 md:text-2xl">
              {FEATURED_PROJECT.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:max-w-sm lg:items-end lg:text-right">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-ink-light-muted">
              <span>{FEATURED_PROJECT.category}</span>
              <span>{FEATURED_PROJECT.location}</span>
              <span>{FEATURED_PROJECT.year}</span>
            </div>
            <p className="text-sm font-light leading-relaxed text-ink-light/72">
              {FEATURED_PROJECT.intro}
            </p>
          </div>
        </div>

        {/* Full-Width Lead Image */}
        <figure className="mb-14 md:mb-24">
          <div className="featured-img-mask relative aspect-[16/9] w-full overflow-hidden bg-obsidian-soft">
            <Image
              src={lead.src}
              alt={lead.alt}
              fill
              sizes="100vw"
              className="featured-banner-img object-cover object-center will-change-transform"
            />
          </div>
          <figcaption className="mt-4 text-[11px] tracking-[0.14em] text-ink-light-muted">
            {lead.caption}
          </figcaption>
        </figure>

        {/* Asymmetric Editorial Pair */}
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10 items-start">
          <figure className="md:col-span-6 md:col-start-1">
            <div className="featured-img-mask relative aspect-[3/4] w-full overflow-hidden bg-obsidian-soft">
              <Image
                src={second.src}
                alt={second.alt}
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-4 text-[11px] tracking-[0.14em] text-ink-light-muted">
              {second.caption}
            </figcaption>
          </figure>

          <div className="md:col-span-4 md:col-start-8 md:mt-28 lg:mt-40 flex flex-col gap-10">
            <figure>
              <div className="featured-img-mask relative aspect-[4/5] w-full overflow-hidden bg-obsidian-soft">
                <Image
                  src={third.src}
                  alt={third.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 text-[11px] tracking-[0.14em] text-ink-light-muted">
                {third.caption}
              </figcaption>
            </figure>

            <blockquote className="featured-reveal border-l border-accent/60 pl-5 font-serif text-xl italic leading-relaxed text-ink-light/82">
              “A closer look at the places, details, and moments that inspire me.”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
