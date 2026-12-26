"use client";

import { useEffect, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

export function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    if (open) {
      document.body.style.overflow = "hidden";
      if (!prefersReducedMotion()) {
        const { gsap } = getGsap();
        const ctx = gsap.context(() => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.9 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.5,
              ease: "power3.inOut",
            }
          );
          gsap.fromTo(
            ".mobile-link",
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              delay: 0.18,
              ease: "power3.out",
            }
          );
        }, el);
        return () => {
          ctx.revert();
          document.body.style.overflow = "";
        };
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian px-6 py-6 text-ink-light"
    >
      <div className="flex items-center justify-between">
        <a
          href="#top"
          onClick={onClose}
          className="font-sans text-lg font-medium uppercase tracking-[0.04em]"
        >
          {PHOTOGRAPHER.name}
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ink-light/80 hover:text-ink-light"
        >
          <span>Close</span>
          <X className="h-4 w-4 stroke-[1.5]" />
        </button>
      </div>

      <nav className="flex flex-col gap-5 py-10">
        {links.map((link, idx) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="mobile-link group flex items-baseline justify-between pb-3"
          >
            <span className="font-sans text-3xl font-medium tracking-[-0.025em] transition-colors group-hover:text-accent md:text-4xl">
              {link.label}
            </span>
            <span className="text-[11px] tracking-[0.22em] text-ink-light-muted">
              0{idx + 1}
            </span>
          </a>
        ))}
      </nav>

      <div className="mobile-link flex flex-col gap-3 text-xs text-ink-light-muted">
        <p className="uppercase tracking-[0.2em]">
          {PHOTOGRAPHER.role} · {PHOTOGRAPHER.location}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3">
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
        </div>
      </div>
    </div>
  );
}
