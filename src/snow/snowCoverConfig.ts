// Snow cover: white mixed onto surfaces that face upward, broken up by noise.
const snowCover = {
  color: "#ebe7de", // muted, creamy off-white (the falling flakes stay brighter)
  minUp: 0.5, // normal.y where snow starts (0 = vertical wall, 1 = flat top)
  fullUp: 0.9, // normal.y from which the surface can be fully covered
  coverage: 0.69, // roughly how much of a flat surface is covered (0 = none, 1 = all)
  patchScale: 0.4, // noise cells per scene unit: higher = smaller patches
  edgeSoftness: 0.02, // width of the transition at the patch edges (in noise values)
  // The tree cones are steep (normal.y is only about 0.3 to 0.7), so they need their own values.
  tree: {
    minUp: 0.1,
    fullUp: 1,
    coverage: 0.4, // less than on the ground, so the green stays visible
    patchScale: 3, // smaller patches: the tree is narrow
  },
  // The curb is a narrow strip: less snow and smaller patches, so the stone still shows.
  curb: {
    coverage: 0.4,
    patchScale: 1.5,
  },
  // The road: tyres keep the wheel tracks almost clear, snow stays between them and at the edges.
  road: {
    coverage: 0.45, // between the tracks
    patchScale: 1.6,
    tracks: {
      spread: 0.75, // distance of each wheel track from the middle of its lane
      halfWidth: 0.4, // half the width of one wheel track
      strength: 0.9, // how much of the snow a track removes (0..1)
      edgeExtra: 0.3, // additional coverage toward the curb and the far side
      stretch: 4, // patches are this many times longer in driving direction (x)
      variation: 0.7, // how much the coverage differs from section to section
    },
  },
};

export default snowCover;
