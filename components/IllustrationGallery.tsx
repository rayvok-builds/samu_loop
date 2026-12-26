"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import {
  ILLUSTRATION_ITEMS,
  type IllustrationItem,
} from "@/data/illustrations";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { Reveal } from "./animations/Reveal";

function IllustrationTile({
  item,
  onOpen,
}: {
  item: IllustrationItem;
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
    <button
      type="button"
      onClick={onOpen}
      className={`illustration-card group relative block w-full overflow-hidden bg-[#141414] focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
        !loaded ? "aspect-[4/5]" : ""
      }`}
      aria-label={`Open ${item.title} in viewer`}
    >
      {/* Unique Draftsman Canvas / Bezier Sketch Skeleton */}
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#141414]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {/* Subtle crimson ink-wash sweep matching #5B1111 preloader accent */}
          <div className="skeleton-exposure-sweep absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#5B1111]/25 to-transparent" />

          {/* Animated drafting bezier curve */}
          <svg
            viewBox="0 0 120 120"
            className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2"
            fill="none"
          >
            <path
              d="M 18 92 C 32 22, 88 22, 102 92"
              stroke="rgba(242,240,233,0.45)"
              strokeWidth="1.25"
              strokeLinecap="round"
              className="skeleton-draft-stroke"
            />
            <circle cx="18" cy="92" r="2.2" fill="#5B1111" />
            <circle cx="102" cy="92" r="2.2" fill="#5B1111" />
            <line
              x1="60"
              y1="26"
              x2="60"
              y2="52"
              stroke="rgba(242,240,233,0.22)"
              strokeWidth="0.9"
              strokeDasharray="2 3"
            />
          </svg>

          <span className="absolute bottom-3.5 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.26em] text-white/30">
            ART·{item.index}
          </span>
        </div>
      )}

      <img
        ref={imgRef}
        src={item.src}
        alt={item.alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`block h-auto w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"
        }`}
      />

      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian/80 text-ink-light opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
      </span>
    </button>
  );
}

export function IllustrationGallery() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem: IllustrationItem | null =
    activeIndex !== null ? ILLUSTRATION_ITEMS[activeIndex] : null;

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".illustration-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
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
          prev === null ? null : (prev + 1) % ILLUSTRATION_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ILLUSTRATION_ITEMS.length) % ILLUSTRATION_ITEMS.length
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
        : (prev - 1 + ILLUSTRATION_ITEMS.length) % ILLUSTRATION_ITEMS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % ILLUSTRATION_ITEMS.length
    );
  };

  const columns: { item: IllustrationItem; index: number }[][] = [[], [], []];
  ILLUSTRATION_ITEMS.forEach((item, index) => {
    columns[item.column].push({ item, index });
  });

  return (
    <section
      id="illustrations"
      aria-labelledby="illustrations-heading"
      className="bg-[#0a0a0a] py-20 text-ink-light md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <Reveal>
          <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 pb-2 text-center md:mb-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
              02 · Digital Illustration
            </p>
            <h2
              id="illustrations-heading"
              className="font-sans text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.03em] text-ink-light"
            >
              Beyond the Lines.
            </h2>
            <p className="max-w-lg text-sm font-light leading-relaxed text-ink-light/72">
              Ideas, imagination, and emotions translated into visual art.
            </p>
          </div>
        </Reveal>

        {/* Clean 3-column stacked layout matching reference image (no frames, no descriptions) */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3"
        >
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3 md:gap-4">
              {col.map(({ item, index }) => (
                <IllustrationTile
                  key={item.id}
                  item={item}
                  onOpen={() => setActiveIndex(index)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Immersive Illustration Viewer */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0a]/96 p-4 backdrop-blur-sm md:p-10"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close artwork viewer"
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
            aria-label="Previous illustration"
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
            aria-label="Next illustration"
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-ink-light/70 transition-colors hover:text-accent md:right-8"
          >
            <ArrowRight className="h-5 w-5 stroke-[1.5]" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[80vh] w-full max-w-5xl items-center justify-center"
          >
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="95vw"
              className="object-contain"
              priority
              unoptimized
            />
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-5 flex w-full max-w-5xl items-center justify-between pt-4 text-[11px] uppercase tracking-[0.22em] text-ink-light-muted"
          >
            <span>Digital Illustration</span>
            <span>
              {activeItem.index} / 0{ILLUSTRATION_ITEMS.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
