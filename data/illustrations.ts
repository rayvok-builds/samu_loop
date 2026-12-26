export interface IllustrationItem {
  id: string;
  index: string;
  title: string;
  src: string;
  alt: string;
  column: 0 | 1 | 2;
}

/**
 * Digital Illustration Gallery — SAMU LOOP
 * Keep illustrations separate from photography.
 * Note: .heic URLs include ImageKit's ?tr=f-auto transform for universal browser support.
 */
export const ILLUSTRATION_ITEMS: IllustrationItem[] = [
  {
    id: "illustration-01",
    index: "01",
    title: "Illustration 01",
    src: "https://ik.imagekit.io/rayvok/samu_west/illustrastion/591165550_17956631952041226_8756162018975009236_n..heic?tr=f-auto",
    alt: "Digital illustration 01 by SAMU LOOP",
    column: 0,
  },
  {
    id: "illustration-02",
    index: "02",
    title: "Illustration 02",
    src: "https://ik.imagekit.io/rayvok/samu_west/illustrastion/617904499_17844058860673476_4085629342450133584_n..heic?tr=f-auto",
    alt: "Digital illustration 02 by SAMU LOOP",
    column: 1,
  },
  {
    id: "illustration-03",
    index: "03",
    title: "Illustration 03",
    src: "https://ik.imagekit.io/rayvok/samu_west/illustrastion/656281553_18076556558432598_2376620070094150446_n..jpg",
    alt: "Digital illustration 03 by SAMU LOOP",
    column: 2,
  },
  {
    id: "illustration-04",
    index: "04",
    title: "Illustration 04",
    src: "https://ik.imagekit.io/rayvok/samu_west/illustrastion/934563576_17906686305673476_1056224117880085119_n..jpg",
    alt: "Digital illustration 04 by SAMU LOOP",
    column: 0,
  },
  {
    id: "illustration-05",
    index: "05",
    title: "Illustration 05",
    src: "https://ik.imagekit.io/rayvok/samu_west/illustrastion/840923189_17897282148673476_5667287039396129730_n..jpg",
    alt: "Digital illustration 05 by SAMU LOOP",
    column: 1,
  },
  {
    id: "illustration-06",
    index: "06",
    title: "Illustration 06",
    src: "https://ik.imagekit.io/rayvok/samu_west/illustrastion/734277522_17879855403673476_1857234851069042836_n..jpg",
    alt: "Digital illustration 06 by SAMU LOOP",
    column: 2,
  },
];
