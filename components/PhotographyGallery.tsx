"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PHOTOGRAPHY_ITEMS, type PhotoItem } from "@/data/photography";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { Reveal } from "./animations/Reveal";

const PHOTO_SKELETON_ASPECTS = [
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/5]",
];

function PhotoTile({
  item,
  index,
  onOpen,
}: {
  item: PhotoItem;
  index: number;
  onOpen: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <figure className="photo-card mb-3 break-inside-avoid md:mb-4">
      <button
        type="button"
        onClick={onOpen}
        className={`group relative block w-full overflow-hidden bg-[#e3dfd6] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
          !loaded ? PHOTO_SKELETON_ASPECTS[index % PHOTO_SKELETON_ASPECTS.length] : ""
        }`}
        aria-label={`Open ${item.title} in viewer`}
      >
        {/* Unique Camera Viewfinder / Darkroom Exposure Skeleton */}
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden bg-[#e3dfd6]"
          >
            {/* Subtle exposure light sweep */}
            <div className="skeleton-exposure-sweep absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent" />

            {/* Viewfinder corner brackets */}
            <span className="absolute left-3 top-3 h-4 w-4 border-l border-t border-ink/30" />
            <span className="absolute right-3 top-3 h-4 w-4 border-r border-t border-ink/30" />
            <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-ink/30" />
            <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-ink/30" />

            {/* Breathing center AF crosshair */}
            <div className="skeleton-focus-breathe absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="absolute h-px w-7 bg-ink/25" />
              <span className="absolute h-7 w-px bg-ink/25" />
              <span className="h-2.5 w-2.5 rounded-full border border-ink/35" />
            </div>

            {/* Minimal contact-sheet frame number */}
            <span className="absolute bottom-3.5 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.26em] text-ink/35">
              F·{item.index}
            </span>
          </div>
        )}

        <img
          ref={imgRef}
          src={item.src}
          alt={item.alt}
          loading={index < 3 ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`block h-auto w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
            loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"
          }`}
        />

        <div className="absolute inset-0 bg-obsidian/0 transition-colors duration-500 group-hover:bg-obsidian/16" />

        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-canvas/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
        </span>
      </button>
    </figure>
  );
}

export function PhotographyGallery() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem: PhotoItem | null =
    activeIndex !== null ? PHOTOGRAPHY_ITEMS[activeIndex] : null;

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".photo-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % PHOTOGRAPHY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PHOTOGRAPHY_ITEMS.length) % PHOTOGRAPHY_ITEMS.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + PHOTOGRAPHY_ITEMS.length) % PHOTOGRAPHY_ITEMS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % PHOTOGRAPHY_ITEMS.length
    );
  };

  return (
    <section
      id="photography"
      aria-labelledby="photography-heading"
      className="bg-canvas-alt py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <Reveal>
          <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 pb-2 text-center md:mb-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
              01 · Photography
            </p>
            <h2
              id="photography-heading"
              className="font-sans text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.03em] text-ink"
            >
              Through My Lens.
            </h2>
            <p className="max-w-lg text-sm font-light leading-relaxed text-ink-muted">
              Places, people, light, and fleeting moments — captured from my
              perspective.
            </p>
          </div>
        </Reveal>

        {/* Tight editorial masonry gallery preserving each image's natural proportions */}
        <div
          ref={gridRef}
          className="columns-1 gap-3 sm:columns-2 md:gap-4 lg:columns-3"
        >
          {PHOTOGRAPHY_ITEMS.map((item, idx) => (
            <PhotoTile
              key={item.id}
              item={item}
              index={idx}
              onOpen={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Immersive Lightbox Viewer */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian/95 p-4 backdrop-blur-sm md:p-10"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image viewer"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center text-ink-light/80 transition-colors hover:text-accent"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photograph"
            className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-ink-light/70 transition-colors hover:text-accent md:left-8"
          >
            <ArrowLeft className="h-5 w-5 stroke-[1.5]" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photograph"
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-ink-light/70 transition-colors hover:text-accent md:right-8"
          >
            <ArrowRight className="h-5 w-5 stroke-[1.5]" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[78vh] w-full max-w-5xl items-center justify-center"
          >
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="95vw"
              className="object-contain"
              priority
            />
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-5 flex w-full max-w-5xl items-center justify-between pt-4 text-[11px] uppercase tracking-[0.22em] text-ink-light-muted"
          >
            <span>Photography · {activeItem.title}</span>
            <span>
              {activeItem.index} / {PHOTOGRAPHY_ITEMS.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
