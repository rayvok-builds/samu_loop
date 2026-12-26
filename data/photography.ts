export interface PhotoItem {
  id: string;
  index: string;
  title: string;
  location?: string;
  src: string;
  alt: string;
  /** Asymmetric editorial grid placement classes on desktop */
  gridClass: string;
  aspectClass: string;
}

/**
 * Complete Photography Gallery — SAMU LOOP
 * Keep photography separate from illustrations.
 * Replace image URLs or drop local files into /public/images/photography/.
 */
export const PHOTOGRAPHY_ITEMS: PhotoItem[] = [
  {
    id: "photo-01",
    index: "01",
    title: "Frame 01",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/836570969_17997189723041226_8481312395717488199_n..jpg",
    alt: "Photograph 01 by SAMU LOOP",
    gridClass: "md:col-span-7 md:col-start-1",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "photo-02",
    index: "02",
    title: "Frame 02",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/818506127_17995332864041226_2717956261038715084_n..jpg",
    alt: "Photograph 02 by SAMU LOOP",
    gridClass: "md:col-span-4 md:col-start-9 md:mt-28 lg:mt-36",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "photo-03",
    index: "03",
    title: "Frame 03",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/467411247_17912568447041226_5027527556842601945_n..jpg",
    alt: "Photograph 03 by SAMU LOOP",
    gridClass: "md:col-span-9 md:col-start-2 lg:col-span-8 lg:col-start-3 md:mt-16",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "photo-04",
    index: "04",
    title: "Frame 04",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/503745335_17938073187041226_7181972222855903588_n..jpg",
    alt: "Photograph 04 by SAMU LOOP",
    gridClass: "md:col-span-5 md:col-start-1 md:mt-16",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "photo-05",
    index: "05",
    title: "Frame 05",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/656178565_18061484654372298_7529765995342485579_n..jpg",
    alt: "Photograph 05 by SAMU LOOP",
    gridClass: "md:col-span-6 md:col-start-7 md:mt-28 lg:mt-36",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "photo-06",
    index: "06",
    title: "Frame 06",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/818988054_17995332888041226_9197401167584827878_n..jpg",
    alt: "Photograph 06 by SAMU LOOP",
    gridClass: "md:col-span-4 md:col-start-2 md:mt-14",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "photo-07",
    index: "07",
    title: "Frame 07",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/958132634_18008336838041226_5983812208092993576_n..jpg",
    alt: "Photograph 07 by SAMU LOOP",
    gridClass: "md:col-span-5 md:col-start-8 md:mt-24",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "photo-08",
    index: "08",
    title: "Frame 08",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/958901695_18008336817041226_754045795556982880_n..jpg",
    alt: "Photograph 08 by SAMU LOOP",
    gridClass: "md:col-span-7 md:col-start-1 md:mt-16",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "photo-09",
    index: "09",
    title: "Frame 09",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/958132840_18008336829041226_6933068106524497453_n..jpg",
    alt: "Photograph 09 by SAMU LOOP",
    gridClass: "md:col-span-4 md:col-start-9 md:mt-8",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "photo-10",
    index: "10",
    title: "Frame 10",
    src: "https://ik.imagekit.io/rayvok/samu_west/samu_west_mexico/972259320_18008336820041226_5829294910856270921_n..jpg",
    alt: "Photograph 10 by SAMU LOOP",
    gridClass: "md:col-span-8 md:col-start-3 md:mt-16",
    aspectClass: "aspect-[4/3]",
  },
];
