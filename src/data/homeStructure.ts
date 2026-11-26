/**
 * The homepage hero as a browser lays it out. Measured from the rendered
 * page (getBoundingClientRect), not drawn by hand: [x, y, width, height,
 * label] in CSS pixels. The label is the element and its type size, or a
 * letter's width. Measured together with public/images/about/home-*.webp,
 * so re-measure both if the homepage hero changes.
 */
export type MeasuredBox = [x: number, y: number, width: number, height: number, label: string];

export type HomeStructure = {
  width: number;
  height: number;
  /** The dot-matrix layer behind the portrait: 13px grid, from Hero.tsx. */
  dots: [x: number, y: number, width: number, height: number];
  boxes: MeasuredBox[];
};

export const homeDesktop: HomeStructure = {
  width: 1440,
  height: 900,
  dots: [145.5, 231.6, 1148.9, 668.4],
  boxes: [
  [57.6, 108, 110.8, 136.9, "110.8"],
  [168.4, 108, 108.5, 136.9, "108.5"],
  [276.9, 108, 40.8, 136.9, "40.8"],
  [317.7, 108, 89.5, 136.9, "89.5"],
  [407.2, 108, 94.7, 136.9, "94.7"],
  [501.8, 108, 110.8, 136.9, "110.8"],
  [637.7, 108, 101.4, 136.9, "101.4"],
  [739, 108, 105.4, 136.9, "105.4"],
  [844.5, 108, 110.8, 136.9, "110.8"],
  [955.3, 108, 104.1, 136.9, "104.1"],
  [1059.4, 108, 110.8, 136.9, "110.8"],
  [1170.2, 108, 102.8, 136.9, "102.8"],
  [1273.1, 108, 109.3, 136.9, "109.3"],
  [297.6, 269.4, 844.8, 630.6, "img 1448×1086"],
  [57.6, 598.7, 272, 85.2, "h2 25.6px"],
  [57.6, 598.7, 272, 26.9, ""],
  [57.6, 627.1, 272, 26.9, ""],
  [57.6, 655.5, 272, 26.9, ""],
  [57.6, 699.9, 272, 74.1, "p 15.2px"],
  [57.6, 802, 195.2, 44, "a 12px"],
  [1188, 669.6, 194.4, 14.4, "p 12px"],
  [1240, 708, 142.4, 38, "a 14px"],
  [1250.8, 756, 131.6, 38, "a 14px"],
  [1231.3, 818, 151.1, 28, "a 12px"],
],
};

export const homeMobile: HomeStructure = {
  width: 390,
  height: 844,
  dots: [-70.2, 232.4, 530.4, 310],
  boxes: [
  [20, 112, 44, 54.4, "44"],
  [64, 112, 43.1, 54.4, "43.1"],
  [107.2, 112, 16.2, 54.4, "16.2"],
  [123.3, 112, 35.6, 54.4, "35.6"],
  [158.9, 112, 37.6, 54.4, "37.6"],
  [196.5, 112, 44, 54.4, "44"],
  [74, 169, 40.3, 54.4, "40.3"],
  [114.3, 169, 41.9, 54.4, "41.9"],
  [156.2, 169, 44, 54.4, "44"],
  [200.3, 169, 41.4, 54.4, "41.4"],
  [241.7, 169, 44, 54.4, "44"],
  [285.7, 169, 40.9, 54.4, "40.9"],
  [326.5, 169, 43.5, 54.4, "43.5"],
  [0, 249.9, 390, 292.5, "img 1448×1086"],
  [20, 582.4, 350, 77.3, "h2 23.2px"],
  [20, 582.4, 350, 24.4, ""],
  [20, 608.2, 350, 24.4, ""],
  [20, 633.9, 350, 24.4, ""],
  [20, 675.7, 342.6, 74.1, "p 15.2px"],
  [20, 777.8, 195.2, 44, "a 12px"],
],
};
