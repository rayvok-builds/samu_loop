export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
}

/**
 * Creative Practice disciplines for SAMU LOOP.
 */
export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Photography",
    description:
      "Capturing places, perspectives, and everyday moments through a personal, story-driven lens.",
    detail: "Travel · Architecture · Everyday Moments",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/818506127_17995332864041226_2717956261038715084_n..jpg",
    alt: "Photography practice preview by SAMU LOOP",
  },
  {
    index: "02",
    title: "Visual Experiments",
    description:
      "Pushing beyond standard framing to explore mood, contrast, texture, and new ways of seeing.",
    detail: "Concept Studies · Visual Storytelling",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/818988054_17995332888041226_9197401167584827878_n..jpg",
    alt: "Visual experiments preview by SAMU LOOP",
  },
  {
    index: "03",
    title: "Illustrations",
    description:
      "Different ways of expressing creativity — translating observation and curiosity into visual art.",
    detail: "Art · Creative Direction · Editions",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/972259320_18008336820041226_5829294910856270921_n..jpg",
    alt: "Illustrations and art preview by SAMU LOOP",
  },
];
