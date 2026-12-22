// Snow cover: white mixed onto surfaces that face upward, broken up by noise.
const snowCover = {
  color: "#ebe7de", // muted, creamy off-white (the falling flakes stay brighter)
  minUp: 0.5, // normal.y where snow starts (0 = vertical wall, 1 = flat top)
  fullUp: 0.9, // normal.y from which the surface can be fully covered
  coverage: 0.65, // roughly how much of a flat surface is covered (0 = none, 1 = all)
  patchScale: 0.9, // noise cells per scene unit: higher = smaller patches
  edgeSoftness: 0.15, // width of the transition at the patch edges (in noise values)
  // The tree cones are steep (normal.y is only about 0.3 to 0.7), so they need their own values.
  tree: {
    minUp: 0.1,
    fullUp: 1,
    coverage: 0.4, // less than on the ground, so the green stays visible
    patchScale: 3, // smaller patches: the tree is narrow
  },
  // Only a thin, patchy dusting on the road: traffic keeps it mostly clear.
  road: {
    coverage: 0.25,
    patchScale: 1.6,
  },
};

export default snowCover;
