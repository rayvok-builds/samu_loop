export type ProjectCategory =
  | "All"
  | "Photography"
  | "Travel & Places"
  | "Architecture"
  | "Creative Experiments";

export interface Project {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  location: string;
  image: string;
  alt: string;
  description: string;
  /** Controls asymmetric editorial grid placement on desktop */
  layout:
    | "hero-left"
    | "tall-right"
    | "wide-center"
    | "portrait-left"
    | "landscape-right"
    | "portrait-sm"
    | "wide-bottom";
  aspectClass: string;
}

export interface FeaturedProjectData {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  year: string;
  intro: string;
  images: {
    src: string;
    alt: string;
    caption: string;
    aspectClass: string;
  }[];
}

export const SELECTED_CATEGORIES: Exclude<ProjectCategory, "All">[] = [
  "Photography",
  "Travel & Places",
  "Architecture",
  "Creative Experiments",
];

/**
 * Selected Works entries using SAMU LOOP photography.
 */
export const SELECTED_PROJECTS: Project[] = [
  {
    id: "quiet-perspectives",
    index: "01",
    title: "Quiet Perspectives",
    category: "Photography",
    year: "2026",
    location: "Frame 01",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/818506127_17995332864041226_2717956261038715084_n..jpg",
    alt: "Quiet Perspectives — photography frame by SAMU LOOP",
    description:
      "Every frame tells a different story — an observation of light, balance, and everyday calm.",
    layout: "hero-left",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "passing-places",
    index: "02",
    title: "Passing Places",
    category: "Travel & Places",
    year: "2026",
    location: "Frame 02",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/467411247_17912568447041226_5027527556842601945_n..jpg",
    alt: "Passing Places — travel and places photograph by SAMU LOOP",
    description:
      "Documenting unfamiliar streets, open horizons, and the atmosphere of being somewhere new.",
    layout: "tall-right",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "lines-and-shadow",
    index: "03",
    title: "Lines & Shadow",
    category: "Architecture",
    year: "2026",
    location: "Frame 03",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/503745335_17938073187041226_7181972222855903588_n..jpg",
    alt: "Lines & Shadow — architectural study by SAMU LOOP",
    description:
      "A study of structure, proportion, and the way daylight carves shape across built spaces.",
    layout: "wide-center",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "everyday-stillness",
    index: "04",
    title: "Everyday Stillness",
    category: "Photography",
    year: "2026",
    location: "Frame 04",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/656178565_18061484654372298_7529765995342485579_n..jpg",
    alt: "Everyday Stillness — photography series by SAMU LOOP",
    description:
      "Noticing small, fleeting details in ordinary surroundings through an unhurried lens.",
    layout: "portrait-left",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "beyond-the-surface",
    index: "05",
    title: "Beyond the Surface",
    category: "Creative Experiments",
    year: "2026",
    location: "Frame 05",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/818988054_17995332888041226_9197401167584827878_n..jpg",
    alt: "Beyond the Surface — creative experiment by SAMU LOOP",
    description:
      "Visual exploration blending perspective, texture, and playful framing into something unexpected.",
    layout: "landscape-right",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "open-horizons",
    index: "06",
    title: "Open Horizons",
    category: "Travel & Places",
    year: "2026",
    location: "Frame 06",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/958132634_18008336838041226_5983812208092993576_n..jpg",
    alt: "Open Horizons — travel photograph by SAMU LOOP",
    description:
      "Moments gathered while exploring — shaped by color, atmosphere, and curiosity.",
    layout: "portrait-sm",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "geometry-of-light",
    index: "07",
    title: "Geometry of Light",
    category: "Architecture",
    year: "2026",
    location: "Frame 07",
    image:
      "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/958901695_18008336817041226_754045795556982880_n..jpg",
    alt: "Geometry of Light — architectural photograph by SAMU LOOP",
    description:
      "Finding rhythm between planes, shadows, and quiet architectural details.",
    layout: "wide-bottom",
    aspectClass: "aspect-[16/10]",
  },
];

export const FEATURED_PROJECT: FeaturedProjectData = {
  id: "beyond-the-ordinary",
  eyebrow: "Featured Work",
  title: "Beyond the ordinary.",
  subtitle: "A closer look at the places, details, and moments that inspire me.",
  category: "Visual Storytelling",
  location: "Selected Series",
  year: "2026",
  intro:
    "A curated sequence exploring perspective, atmosphere, and the quiet details that turn fleeting moments into lasting visual stories.",
  images: [
    {
      src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/958132840_18008336829041226_6933068106524497453_n..jpg",
      alt: "Featured photograph 01 by SAMU LOOP",
      caption: "01 — Seeing the world through light, texture, and distance.",
      aspectClass: "aspect-[16/9]",
    },
    {
      src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/972259320_18008336820041226_5829294910856270921_n..jpg",
      alt: "Featured photograph 02 by SAMU LOOP",
      caption: "02 — Closer details shaped by perspective and curiosity.",
      aspectClass: "aspect-[3/4]",
    },
    {
      src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/836570969_17997189723041226_8481312395717488199_n..jpg",
      alt: "Featured photograph 03 by SAMU LOOP",
      caption: "03 — One frame at a time, capturing moments that linger.",
      aspectClass: "aspect-[4/5]",
    },
  ],
};
