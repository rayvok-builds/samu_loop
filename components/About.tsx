import Image from "next/image";
import { PHOTOGRAPHER } from "@/data/photographer";
import { Reveal } from "./animations/Reveal";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-canvas py-24 text-ink md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left side: centered portrait */}
          <div className="flex items-center justify-center">
            <Reveal mask duration={0.95} className="w-full max-w-[460px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-canvas-alt">
                <Image
                  src={PHOTOGRAPHER.portrait}
                  alt={PHOTOGRAPHER.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>

          {/* Right side: plain, direct information about Samu */}
          <div className="mx-auto flex w-full max-w-lg flex-col gap-5 lg:mx-0">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.24em] text-accent">
                About · {PHOTOGRAPHER.location}
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink"
              >
                {PHOTOGRAPHER.name}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4 text-[15px] font-light leading-[1.75] text-ink-muted md:text-base">
                <p>
                  I&apos;m Samu, a photographer and digital illustrator based in
                  Mexico.
                </p>
                <p>
                  I work across photography and digital illustration — capturing
                  places, people, and everyday moments with my camera, and
                  creating visual artwork through illustration.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
