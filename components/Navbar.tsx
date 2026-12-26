"use client";

import { useEffect, useState, useRef } from "react";
import { Menu } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { MobileMenu } from "./MobileMenu";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Photography", href: "#photography" },
  { label: "Illustrations", href: "#illustrations" },
  { label: "About", href: "#about" },
  { label: "Connect", href: "#connect" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = navRef.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: -16,
        opacity: 0,
        duration: 0.75,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className="fixed left-1/2 top-5 z-40 -translate-x-1/2 md:top-6"
      >
        <div className="flex items-center gap-6 rounded-full border border-white/12 bg-[#232321]/82 px-3.5 py-2.5 text-white shadow-xl shadow-black/25 backdrop-blur-md">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 pr-1 text-sm font-medium tracking-[-0.01em] text-white transition-opacity hover:opacity-80"
          >
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#e86a2a]/80 text-[#e86a2a]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#e86a2a]" />
            </span>
            <span className="whitespace-nowrap">{PHOTOGRAPHER.firstName}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Menu className="h-4 w-4 stroke-[1.75]" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={NAV_LINKS}
      />
    </>
  );
}
