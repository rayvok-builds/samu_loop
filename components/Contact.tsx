import { ArrowUpRight } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import { Reveal } from "./animations/Reveal";

interface ConnectLink {
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

const CONNECT_LINKS: ConnectLink[] = [
  {
    label: "Photography Instagram",
    handle: PHOTOGRAPHER.instagramPhotographyHandle,
    href: PHOTOGRAPHER.instagramPhotography,
    external: true,
  },
  {
    label: "Illustration Instagram",
    handle: PHOTOGRAPHER.instagramIllustrationHandle,
    href: PHOTOGRAPHER.instagramIllustration,
    external: true,
  },
  {
    label: "VSCO",
    handle: PHOTOGRAPHER.vscoLabel,
    href: PHOTOGRAPHER.vsco,
    external: true,
  },
  ...(PHOTOGRAPHER.email
    ? [
        {
          label: "Email",
          handle: PHOTOGRAPHER.email,
          href: `mailto:${PHOTOGRAPHER.email}`,
          external: false,
        },
      ]
    : []),
];

export function Contact() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="bg-obsidian py-28 text-ink-light md:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Heading */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
                Connect
              </p>
              <h2
                id="connect-heading"
                className="mt-4 font-sans text-[clamp(2.6rem,5.4vw,4.8rem)] font-medium leading-[1.0] tracking-[-0.035em] text-ink-light"
              >
                Have something
                <br />
                <span className="text-ink-light/85">in mind?</span>
              </h2>
              <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-ink-light/74 md:text-[15px]">
                Let&apos;s connect, collaborate, or simply talk about creativity.
              </p>
            </Reveal>
          </div>

          {/* Direct Prominent Social Links (no form) */}
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.12}>
              <ul className="space-y-2">
                {CONNECT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-6 py-4 transition-colors md:py-5"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase tracking-[0.24em] text-ink-light-muted">
                          {link.label}
                        </span>
                        <span className="font-sans text-xl font-medium tracking-[-0.02em] text-ink-light transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent md:text-2xl">
                          {link.handle}
                        </span>
                      </div>

                      <ArrowUpRight className="h-5 w-5 shrink-0 stroke-[1.25] text-ink-light-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
