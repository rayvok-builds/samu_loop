"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { prefersReducedMotion } from "@/lib/gsap";

gsap.registerPlugin(Flip);

const ACCENT = "#5B1111";
const PRELOADER_BG = "#e1e1e1";

declare global {
  interface Window {
    __samuPreloaderDone?: boolean;
  }
}

export function Preloader() {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const dispatchDone = () => {
      window.__samuPreloaderDone = true;
      window.dispatchEvent(new CustomEvent("samu:preloader-done"));
    };

    if (prefersReducedMotion()) {
      dispatchDone();
      setHidden(true);
      return;
    }

    const preloader = preloaderRef.current;
    const preloaderBg = bgRef.current;
    const preloaderGrid = gridRef.current;
    const progressMarker = markerRef.current;
    if (!preloader || !preloaderBg || !preloaderGrid || !progressMarker) return;

    document.body.style.overflow = "hidden";
    window.__samuPreloaderDone = false;

    const isDesktop = window.innerWidth >= 1000;
    const maxTileSize = isDesktop ? 85 : 50;
    const snapToOdd = (value: number) => (value % 2 === 0 ? value - 1 : value);
    const columnCount = Math.max(
      5,
      snapToOdd(Math.floor(window.innerWidth / maxTileSize))
    );
    const rowCount = Math.max(
      5,
      snapToOdd(Math.floor(window.innerHeight / maxTileSize))
    );
    const tileSize = Math.min(
      window.innerWidth / columnCount,
      window.innerHeight / rowCount
    );
    const totalColumns = columnCount + 2;
    const totalRows = rowCount + 2;

    preloaderGrid.style.width = `${totalColumns * tileSize}px`;
    preloaderGrid.style.height = `${totalRows * tileSize}px`;
    preloaderGrid.innerHTML = "";

    const tiles: HTMLDivElement[] = [];
    for (let i = 0; i < totalColumns * totalRows; i++) {
      const tile = document.createElement("div");
      tile.style.width = `${tileSize}px`;
      tile.style.height = `${tileSize}px`;
      tile.style.backgroundColor = ACCENT;
      tile.style.outline = `0.05px solid ${ACCENT}`;
      tile.style.willChange = "transform, opacity";
      preloaderGrid.appendChild(tile);
      tiles.push(tile);
    }

    const middleRow = Math.floor(totalRows / 2);
    const centerColumn = Math.floor(totalColumns / 2);
    const tileAtColumn = (column: number) =>
      tiles[middleRow * totalColumns + column];

    const firstStop = tileAtColumn(centerColumn - (isDesktop ? 5 : 2));
    const secondStop = tileAtColumn(centerColumn + (isDesktop ? 3 : 1));
    const thirdStop = tileAtColumn(centerColumn + (isDesktop ? 5 : 2));
    const finalStop = tileAtColumn(centerColumn);
    const markerStops = [firstStop, secondStop, thirdStop, finalStop];

    markerStops.forEach((tile) => {
      tile.style.backgroundColor = "#ffffff";
      tile.style.outline = "0.05px solid #ffffff";
    });

    const fadeInTiles = tiles.filter((tile) => !markerStops.includes(tile));
    gsap.set(fadeInTiles, { opacity: 0 });
    gsap.set(progressMarker, { width: tileSize, height: tileSize });

    const preloaderRect = preloader.getBoundingClientRect();
    const getTileOffset = (tile: HTMLDivElement) => {
      const tileRect = tile.getBoundingClientRect();
      return {
        left: tileRect.left - preloaderRect.left,
        top: tileRect.top - preloaderRect.top,
      };
    };

    gsap.set(progressMarker, getTileOffset(firstStop));

    const moveMarkerTo = (tile: HTMLDivElement, labelHtml: string) => {
      const startState = Flip.getState(progressMarker);
      gsap.set(progressMarker, getTileOffset(tile));
      const inner = progressMarker.querySelector("p, img");
      if (inner) {
        inner.outerHTML = labelHtml;
      }
      Flip.from(startState, { duration: 1, ease: "power1.out" });
    };

    const ringSvg = encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='32' fill='none' stroke='${ACCENT}' stroke-width='20'/></svg>`
    );

    const timeline = gsap.timeline({ delay: 0.4 });

    timeline.to(
      fadeInTiles,
      {
        opacity: 1,
        duration: 0.125,
        stagger: { each: 2.5 / fadeInTiles.length, from: "random" },
      },
      0
    );

    timeline.to(
      [firstStop, secondStop, thirdStop],
      {
        backgroundColor: ACCENT,
        outlineColor: ACCENT,
        duration: 0.125,
        stagger: 0.25,
      },
      2.75
    );

    timeline.add(() => moveMarkerTo(secondStop, "<p>50</p>"), 0.25);
    timeline.add(() => moveMarkerTo(thirdStop, "<p>75</p>"), 1.5);
    timeline.add(
      () =>
        moveMarkerTo(
          finalStop,
          `<img src="data:image/svg+xml,${ringSvg}" alt="" style="width:50%;height:50%;object-fit:contain;" />`
        ),
      2.75
    );

    timeline.add(() => {
      preloaderBg.style.opacity = "0";
    });

    const collapsingTiles = tiles.filter((tile) => tile !== finalStop);

    timeline.to(
      collapsingTiles,
      {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.75,
        stagger: { each: 0.0035, from: "random" },
        ease: "power3.out",
      },
      "+=0.5"
    );

    timeline.to(
      [finalStop, progressMarker],
      {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.75,
        ease: "power3.out",
      },
      "<"
    );

    // Trigger hero text reveal right after preloader begins opening / finishes
    timeline.add(() => {
      document.body.style.overflow = "";
      dispatchDone();
    }, "-=0.35");

    timeline.add(() => {
      setHidden(true);
    });

    return () => {
      timeline.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={preloaderRef}
      aria-hidden="true"
      className="fixed left-0 top-0 z-[100] h-[100svh] w-full overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 h-full w-full"
        style={{ backgroundColor: PRELOADER_BG }}
      />
      <div
        ref={gridRef}
        className="absolute left-1/2 top-1/2 z-[1] flex -translate-x-1/2 -translate-y-1/2 flex-wrap"
      />
      <div
        ref={markerRef}
        className="absolute left-0 top-0 z-[2] flex items-center justify-center bg-white font-mono text-[0.85rem] font-medium text-black will-change-transform"
      >
        <p>25</p>
      </div>
    </div>
  );
}
