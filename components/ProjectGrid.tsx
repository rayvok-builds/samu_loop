"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/data/projects";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

interface ProjectGridProps {
  projects: Project[];
}

const LAYOUT_CLASSES: Record<Project["layout"], string> = {
  "hero-left": "md:col-span-7 md:col-start-1",
  "tall-right": "md:col-span-4 md:col-start-9 md:mt-24 lg:mt-32",
  "wide-center": "md:col-span-9 md:col-start-2 lg:col-span-8 lg:col-start-3 md:mt-16",
  "portrait-left": "md:col-span-5 md:col-start-1 md:mt-16",
  "landscape-right": "md:col-span-6 md:col-start-7 md:mt-32 lg:mt-40",
  "portrait-sm": "md:col-span-4 md:col-start-2 md:mt-12",
  "wide-bottom": "md:col-span-6 md:col-start-7 md:mt-24 lg:mt-28",
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );

        const img = card.querySelector(".project-parallax-img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, [projects]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-10"
      >
        {projects.map((project, idx) => (
          <article
            key={project.id}
            className={`project-card ${LAYOUT_CLASSES[project.layout]}`}
          >
            <button
              type="button"
              onClick={() => setActiveProject(project)}
              className="group block w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              aria-label={`View project ${project.title}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-canvas-alt ${project.aspectClass}`}
              >
                <div className="project-parallax-img absolute -inset-[6%] will-change-transform">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes={
                      project.layout === "wide-center" || project.layout === "hero-left"
                        ? "(max-width: 768px) 100vw, 65vw"
                        : "(max-width: 768px) 100vw, 45vw"
                    }
                    className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    priority={idx === 0}
                  />
                </div>

                {/* Subtle hover overlay */}
                <div className="absolute inset-0 bg-obsidian/0 transition-colors duration-500 group-hover:bg-obsidian/18" />

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-canvas/90 text-ink opacity-0 transition-all duration-400 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="text-[10px] tracking-[0.22em] text-ink-muted">
                    {project.index}
                  </span>
                  <h3 className="font-serif text-2xl md:text-[1.75rem] font-normal leading-tight text-ink transition-colors duration-300 group-hover:text-accent truncate">
                    {project.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-ink-muted">
                <span>{project.location}</span>
                <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 text-ink">
                  View story →
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Editorial Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 md:p-10 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl max-h-[90vh] grid-cols-1 overflow-y-auto bg-canvas text-ink md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project view"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-canvas/90 text-ink transition-colors hover:text-accent"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>

            <div className="relative aspect-[4/5] w-full bg-canvas-alt md:col-span-7 md:aspect-auto md:min-h-[540px]">
              <Image
                src={activeProject.image}
                alt={activeProject.alt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-between gap-8 p-8 md:col-span-5 md:p-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-accent">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3 className="mt-3 font-serif text-4xl font-light leading-[1.05] text-ink">
                  {activeProject.title}
                </h3>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 stroke-[1.5]" />
                  {activeProject.location}
                </p>
                <p className="mt-6 text-sm font-light leading-relaxed text-ink-muted">
                  {activeProject.description}
                </p>
              </div>

              <div className="border-t border-rule pt-6 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                  Plate {activeProject.index}
                </span>
                <a
                  href="#contact"
                  onClick={() => setActiveProject(null)}
                  className="editorial-link text-[11px] uppercase tracking-[0.22em] text-ink hover:text-accent"
                >
                  Enquire similar
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
