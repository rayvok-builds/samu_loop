import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionTransition } from "@/components/SectionTransition";
import { PhotographyGallery } from "@/components/PhotographyGallery";
import { DisciplineTransition } from "@/components/DisciplineTransition";
import { IllustrationGallery } from "@/components/IllustrationGallery";
import { About } from "@/components/About";
import { CtaSection } from "@/components/CtaSection";
import { CurtainFooter, type FooterColumn } from "@/components/CurtainFooter";
import { PHOTOGRAPHER } from "@/data/photographer";

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#top" },
      { label: "Photography", href: "#photography" },
      { label: "Illustrations", href: "#illustrations" },
      { label: "About", href: "#about" },
    ],
  },
  {
    title: "Follow",
    links: [
      {
        label: PHOTOGRAPHER.instagramPhotographyHandle,
        href: PHOTOGRAPHER.instagramPhotography,
        external: true,
      },
      {
        label: PHOTOGRAPHER.instagramIllustrationHandle,
        href: PHOTOGRAPHER.instagramIllustration,
        external: true,
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main className="relative z-10 rounded-b-[2.5rem] bg-canvas">
        <Hero />
        <SectionTransition variant="hero-to-photo" />
        <PhotographyGallery />
        <DisciplineTransition />
        <IllustrationGallery />
        <SectionTransition variant="illustration-to-about" />
        <About />
        <CtaSection />
      </main>
      <CurtainFooter
        wordmark="Samu Loop"
        columns={FOOTER_COLUMNS}
        tagline="Photography and digital illustration from Mexico."
        place="Mexico"
        timeZone="America/Mexico_City"
        legal="SAMU LOOP © 2026"
        className="-mt-10 bg-[#0e0e0d] text-[#f2f0e9]"
      />
    </>
  );
}
