"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export interface FooterColumn {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}

interface CurtainFooterProps {
  wordmark: string;
  columns: FooterColumn[];
  tagline?: string;
  timeZone?: string;
  place?: string;
  legal: string;
  className?: string;
}

const subscribeToMinutes = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(timer);
};

function Clock({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    subscribeToMinutes,
    () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
      }).format(),
    () => ""
  );
  return <time className="tabular-nums">{time}</time>;
}

function RollLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group relative block w-fit overflow-hidden text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
    >
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-full motion-reduce:transition-none">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-y-0 motion-reduce:transition-none"
      >
        {children}
      </span>
    </a>
  );
}

export function CurtainFooter({
  wordmark,
  columns,
  tagline,
  timeZone,
  place,
  legal,
  className = "",
}: CurtainFooterProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = rootRef.current;
    if (!footer) return;

    const inner = footer.querySelector<HTMLDivElement>("[data-footer-inner]");
    const mark = footer.querySelector<HTMLParagraphElement>("[data-wordmark]");
    if (!inner || !mark) return;

    const chars = Array.from(
      mark.querySelectorAll<HTMLSpanElement>("[data-char]")
    );
    const reduced = prefersReducedMotion();
    const { gsap } = getGsap();

    let centres: number[] = [];
    let fontSize = 100;
    const context = document.createElement("canvas").getContext("2d");

    const layout = () => {
      const parent = mark.parentElement;
      if (!parent) return;
      const room = parent.clientWidth;
      mark.style.fontSize = "100px";

      const style = getComputedStyle(mark);
      const spacing = parseFloat(style.letterSpacing) || 0;
      let left = 0;
      let right = 0;

      if (context && chars.length > 0) {
        context.font = `${style.fontWeight} 100px ${style.fontFamily}`;
        const first = context.measureText(chars[0]?.textContent ?? "");
        const last = context.measureText(
          chars[chars.length - 1]?.textContent ?? ""
        );
        left = -first.actualBoundingBoxLeft;
        right = last.width - last.actualBoundingBoxRight;
      }

      const measuredWidth = mark.getBoundingClientRect().width - spacing - left - right;
      if (measuredWidth <= 0) return;

      fontSize = (100 * room) / measuredWidth;
      mark.style.fontSize = `${fontSize}px`;
      mark.style.marginLeft = `${(-left * fontSize) / 100}px`;
      centres = chars.map((char) => char.offsetLeft + char.offsetWidth / 2);

      if (reduced) return;

      const height = inner.offsetHeight;
      const tooTall = height > window.innerHeight;
      footer.style.height = tooTall ? "auto" : `${height}px`;
      footer.style.clipPath = tooTall ? "none" : "";
      inner.style.position = tooTall ? "static" : "";
    };

    layout();
    const observer = new ResizeObserver(() => layout());
    observer.observe(inner);
    void document.fonts.ready.then(layout);

    if (reduced) {
      return () => observer.disconnect();
    }

    const ctx = gsap.context(() => {
      // Wordmark climbs out of its mask from the center outwards as the page lifts away
      gsap.fromTo(
        chars,
        { yPercent: 115 },
        {
          yPercent: 0,
          ease: "power2.out",
          stagger: { each: 0.06, from: "center" },
          scrollTrigger: {
            trigger: footer,
            start: "top 75%",
            end: "bottom bottom",
            scrub: 0.5,
          },
        }
      );

      gsap.from("[data-footer-item]", {
        y: 22,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.035,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footer,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });
    }, footer);

    let onMove: ((event: PointerEvent) => void) | null = null;
    let onLeave: (() => void) | null = null;

    if (window.matchMedia("(pointer: fine)").matches) {
      const lift = chars.map((char) =>
        gsap.quickTo(char, "y", { duration: 0.5, ease: "power3.out" })
      );
      onMove = (event: PointerEvent) => {
        const x = event.clientX - mark.getBoundingClientRect().left;
        centres.forEach((centre, i) => {
          const distance = (x - centre) / (fontSize * 0.9);
          lift[i](-Math.exp(-distance * distance) * fontSize * 0.09);
        });
      };
      onLeave = () => lift.forEach((to) => to(0));
      mark.addEventListener("pointermove", onMove);
      mark.addEventListener("pointerleave", onLeave);
    }

    return () => {
      observer.disconnect();
      ctx.revert();
      if (onMove) mark.removeEventListener("pointermove", onMove);
      if (onLeave) mark.removeEventListener("pointerleave", onLeave);
    };
  }, [wordmark]);

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <footer
      id="footer"
      ref={rootRef}
      className={`relative motion-safe:h-svh motion-safe:[clip-path:inset(0)] ${className}`}
    >
      <div
        data-footer-inner
        className="flex flex-col gap-12 bg-inherit px-5 pb-6 pt-16 motion-safe:fixed motion-safe:inset-x-0 motion-safe:bottom-0 md:gap-16 md:px-10 md:pt-24"
      >
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-6">
            {tagline && (
              <p
                data-footer-item
                className="max-w-xl font-sans text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em]"
              >
                {tagline}
              </p>
            )}
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 md:col-span-5 md:col-start-8"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h3
                  data-footer-item
                  className="text-xs uppercase tracking-[0.2em] opacity-60"
                >
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label} data-footer-item>
                      <RollLink href={link.href} external={link.external}>
                        {link.label}
                      </RollLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div>
          <div className="w-full overflow-hidden">
            <p
              data-wordmark
              aria-label={wordmark}
              className="flex w-fit select-none whitespace-pre pt-[0.08em] font-sans font-medium leading-none tracking-[-0.05em]"
              style={{ fontSize: `${100 / (wordmark.length * 0.56)}vw` }}
            >
              {[...wordmark].map((char, i) => (
                <span key={i} data-char aria-hidden="true" className="block">
                  {char}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pt-4 text-xs uppercase tracking-[0.14em] opacity-85">
            <span>{legal}</span>
            {(place || timeZone) && (
              <span className="flex gap-2">
                {place}
                {timeZone && <Clock timeZone={timeZone} />}
              </span>
            )}
            <button
              type="button"
              onClick={backToTop}
              className="cursor-pointer uppercase tracking-[0.14em] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
