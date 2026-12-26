"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const STROKE_STAGGER = 0.045;
const STROKE_DRAW_TIME = 1.25;
const OUTLINE_WIDTH = 7;
const SPOTLIGHT_PIN_HEIGHT = 2.6;
const STROKE_DRAW_ORDER = [0, 12, 2, 10, 4, 8, 6, 1, 3, 5, 7, 9, 11];

const STROKE_PATHS = [
  "M -251 -42 C 156 -405 595 -695 1176 -648",
  "M -195 90 C 212 -273 651 -562 1232 -516",
  "M -138 223 C 269 -140 707 -430 1288 -383",
  "M -82 355 C 325 -8 764 -297 1345 -250",
  "M -26 488 C 381 125 820 -165 1401 -118",
  "M 30 620 C 438 257 876 -32 1457 15",
  "M 87 753 C 494 390 932 101 1513 147",
  "M 143 885 C 550 522 989 233 1570 280",
  "M 199 1018 C 606 655 1045 366 1626 412",
  "M 255 1150 C 663 788 1101 498 1682 545",
  "M 312 1283 C 719 920 1157 631 1738 677",
  "M 368 1416 C 775 1053 1214 763 1795 810",
  "M 424 1548 C 831 1185 1270 896 1851 942",
];

export function DisciplineTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const strokesGroupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const strokesGroup = strokesGroupRef.current;
    if (!section || !strokesGroup || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();

    const createdOutlines: SVGPathElement[] = [];

    const ctx = gsap.context(() => {
      const fills = Array.from(
        strokesGroup.querySelectorAll<SVGPathElement>("path.noodle-stroke")
      );

      const strokes = fills.map((fill) => {
        const fillWidth = parseFloat(fill.getAttribute("stroke-width") || "150");
        const outline = fill.cloneNode(true) as SVGPathElement;
        outline.classList.remove("noodle-stroke");
        outline.setAttribute("stroke", "#141414");
        fill.setAttribute("stroke-width", String(fillWidth - OUTLINE_WIDTH));
        fill.before(outline);
        createdOutlines.push(outline);

        const length = fill.getTotalLength();
        const layers = [outline, fill];
        layers.forEach((layer) => {
          layer.style.strokeDasharray = `${length}`;
          layer.style.strokeDashoffset = `${length}`;
        });

        return { layers, length };
      });

      const sparkles = gsap.utils.toArray<SVGPathElement>(".noodle-sparkle");

      const startTime = (order: number) => order * STROKE_STAGGER;
      const timingWobble = (order: number) =>
        order % 2 === 0 ? 0 : STROKE_STAGGER * 0.6;
      const drawDuration = (order: number) =>
        STROKE_DRAW_TIME + (order % 3) * 0.12;

      const timeline = gsap.timeline();

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * SPOTLIGHT_PIN_HEIGHT}px`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        animation: timeline,
        invalidateOnRefresh: true,
      });

      const drawSteps = STROKE_DRAW_ORDER.map((strokeIndex, order) => ({
        strokeIndex,
        at: startTime(order) + timingWobble(order),
        duration: drawDuration(order),
      }));

      const coveredAt = Math.max(
        ...drawSteps.map((step) => step.at + step.duration)
      );

      // Draw strokes in to cover viewport
      drawSteps.forEach(({ strokeIndex, at, duration }) => {
        timeline.to(
          strokes[strokeIndex].layers,
          { strokeDashoffset: 0, duration, ease: "power2.out" },
          at
        );
      });

      // Swap surface color seamlessly from Photography (#eeeae2) -> Illustration (#0a0a0a) while covered
      timeline.set(section, { backgroundColor: "#0a0a0a" }, coveredAt);

      // Pull strokes back out in reverse order to reveal the dark Illustration canvas
      [...STROKE_DRAW_ORDER].reverse().forEach((strokeIndex, order) => {
        const { layers, length } = strokes[strokeIndex];
        timeline.to(
          layers,
          {
            strokeDashoffset: -length,
            duration: drawDuration(order),
            ease: "power2.in",
          },
          coveredAt + startTime(order) + timingWobble(order)
        );
      });

      // Pop sparkles at the wipe midpoint
      sparkles.forEach((sparkle, index) => {
        const popAt = coveredAt - 0.4 + index * 0.25;
        timeline
          .fromTo(
            sparkle,
            { scale: 0, rotate: -60, transformOrigin: "center" },
            { scale: 1, rotate: 60, duration: 0.5, ease: "back.out(2)" },
            popAt
          )
          .to(
            sparkle,
            { scale: 0, rotate: 140, duration: 0.5, ease: "back.in(2)" },
            popAt + 0.6
          );
      });
    }, section);

    return () => {
      ctx.revert();
      createdOutlines.forEach((node) => node.remove());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="relative h-[100svh] w-full overflow-hidden bg-canvas-alt"
    >
      {/* SVG Noodle Wipe Strokes */}
      <div className="pointer-events-none absolute -inset-[10%] h-[120%] w-[120%]">
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
        >
          <g
            ref={strokesGroupRef}
            fill="none"
            stroke="#FFF280"
            strokeLinecap="round"
          >
            {STROKE_PATHS.map((d, i) => (
              <path
                key={i}
                className="noodle-stroke will-change-[stroke-dashoffset]"
                d={d}
                strokeWidth="150"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Sparkles */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          fill="#fff"
          stroke="#141414"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          <g transform="translate(360 230) scale(1.5)">
            <path
              className="noodle-sparkle will-change-transform"
              style={{ transform: "scale(0)" }}
              vectorEffect="non-scaling-stroke"
              d="M 0 -55 C 8 -16 16 -8 55 0 C 16 8 8 16 0 55 C -8 16 -16 8 -55 0 C -16 -8 -8 -16 0 -55 Z"
            />
          </g>
          <g transform="translate(1180 520) scale(1)">
            <path
              className="noodle-sparkle will-change-transform"
              style={{ transform: "scale(0)" }}
              vectorEffect="non-scaling-stroke"
              d="M 0 -55 C 8 -16 16 -8 55 0 C 16 8 8 16 0 55 C -8 16 -16 8 -55 0 C -16 -8 -8 -16 0 -55 Z"
            />
          </g>
          <g transform="translate(640 730) scale(0.65)">
            <path
              className="noodle-sparkle will-change-transform"
              style={{ transform: "scale(0)" }}
              vectorEffect="non-scaling-stroke"
              d="M 0 -55 C 8 -16 16 -8 55 0 C 16 8 8 16 0 55 C -8 16 -16 8 -55 0 C -16 -8 -8 -16 0 -55 Z"
            />
          </g>
        </g>
      </svg>
    </section>
  );
}
