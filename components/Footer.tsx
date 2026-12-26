"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-obsidian py-12 text-ink-light">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between md:px-12 lg:px-16">
        <div className="flex flex-col gap-1">
          <span className="font-sans text-lg font-medium uppercase tracking-[0.04em]">
            {PHOTOGRAPHER.name} © 2026
          </span>
          <span className="text-[11px] text-ink-light-muted">
            {PHOTOGRAPHER.role} · {PHOTOGRAPHER.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-[0.22em] text-ink-light-muted">
          <a
            href={PHOTOGRAPHER.instagramPhotography}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink-light"
          >
            {PHOTOGRAPHER.instagramPhotographyHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <a
            href={PHOTOGRAPHER.instagramIllustration}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-ink-light"
          >
            {PHOTOGRAPHER.instagramIllustrationHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-ink-light transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
