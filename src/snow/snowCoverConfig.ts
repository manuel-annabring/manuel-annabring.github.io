// Snow cover: white mixed onto surfaces that face upward, broken up by noise.
const snowCover = {
  color: "#ebe7de", // muted, creamy off-white (the falling flakes stay brighter)
  minUp: 0.5, // normal.y where snow starts (0 = vertical wall, 1 = flat top)
  fullUp: 0.9, // normal.y from which the surface can be fully covered
  coverage: 0.65, // roughly how much of a flat surface is covered (0 = none, 1 = all)
  patchScale: 0.9, // noise cells per scene unit: higher = smaller patches
  edgeSoftness: 0.15, // width of the transition at the patch edges (in noise values)
};

export default snowCover;
