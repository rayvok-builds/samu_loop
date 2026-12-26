import { SELECTED_CATEGORIES, SELECTED_PROJECTS } from "@/data/projects";
import { ProjectGrid } from "./ProjectGrid";
import { Reveal } from "./animations/Reveal";

export function SelectedWork() {
  return (
    <section
      id="work"
      className="bg-canvas py-24 md:py-32 lg:py-40"
      aria-labelledby="selected-work-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <Reveal>
          <div className="mb-16 md:mb-24 flex flex-col gap-6 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-accent">
                Selected Works
              </p>
              <h2
                id="selected-work-heading"
                className="mt-3 font-serif text-[clamp(2.5rem,5.4vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink"
              >
                A collection of perspectives.
              </h2>
              <p className="mt-3 text-sm font-light text-ink-muted">
                Every frame tells a different story.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-ink-muted md:justify-end">
              {SELECTED_CATEGORIES.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>
          </div>
        </Reveal>

        <ProjectGrid projects={SELECTED_PROJECTS} />
      </div>
    </section>
  );
}
