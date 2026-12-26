"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "./animations/Reveal";

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SERVICES[activeIndex];

  return (
    <section
      id="practice"
      aria-labelledby="services-heading"
      className="bg-canvas-alt py-28 md:py-36 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <Reveal>
          <div className="mb-14 md:mb-20 flex flex-col gap-5 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-accent">
                Creative Practice
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1.04] tracking-[-0.02em] text-ink"
              >
                More than photography.
              </h2>
            </div>
            <p className="max-w-xs text-xs uppercase tracking-[0.18em] leading-relaxed text-ink-muted">
              Photography, visual experiments, and illustrations — different ways of expressing creativity.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Clean Editorial List */}
          <div className="lg:col-span-7 divide-y divide-rule border-b border-rule">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.title}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors md:py-8"
                  >
                    <div className="flex items-baseline gap-5 md:gap-8">
                      <span
                        className={`text-[11px] tracking-[0.22em] transition-colors ${
                          isActive ? "text-accent" : "text-ink-muted"
                        }`}
                      >
                        {service.index}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-3xl md:text-4xl font-light leading-tight transition-all duration-300 ${
                            isActive
                              ? "text-ink translate-x-1"
                              : "text-ink/70 group-hover:text-ink"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-2.5 max-w-md text-sm font-light leading-relaxed text-ink-muted">
                          {service.description}
                        </p>
                        <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-accent/90">
                          {service.detail}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`mt-2 h-5 w-5 shrink-0 stroke-[1.25] transition-all duration-300 ${
                        isActive
                          ? "text-accent translate-x-0.5 -translate-y-0.5 opacity-100"
                          : "text-ink-muted opacity-40 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Supporting Editorial Image */}
          <div className="lg:col-span-5 hidden lg:block lg:sticky lg:top-28">
            <Reveal delay={0.12}>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-canvas">
                <Image
                  key={current.image}
                  src={current.image}
                  alt={current.alt}
                  fill
                  sizes="38vw"
                  className="object-cover object-center transition-opacity duration-500"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                <span>{current.title}</span>
                <span>{current.index} / 0{SERVICES.length}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
