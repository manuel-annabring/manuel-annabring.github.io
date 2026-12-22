// All street measurements are in scene units (the column body is 2 units wide).
// Layout along z: sidewalk (front, toward the camera) -> step down at z = -curbOffset -> road (behind the column).
const street = {
  groundGap: 0.01, // sidewalk surface sits this far below the column bottom (keeps the contact shadow from z-fighting)
  length: 60, // extent along x, wide enough to never see the end while orbiting
  slabThickness: 0.5, // sidewalk and road are slabs; only the top face is ever visible

  sidewalk: {
    depth: 24, // from the curb zone toward the camera; long enough that its edge disappears in the fog
    color: "#958d7f", // darker than the snow, so the patches read
  },

  // the edge of the sidewalk along the road; lamps, bench, bin and tree are placed relative to it
  curb: {
    offsetFromColumn: 1.5, // gap between the column base edge and the curb
    width: 0.25,
    height: 0.15, // how far the sidewalk rises above the road
  },

  road: {
    width: 7, // two lanes behind the curb
    color: "#55524e", // dark asphalt, so the center line stays readable in the snow
  },

  centerLine: {
    width: 0.15,
    dashLength: 1.2,
    gapLength: 1.8,
    color: "#efe6cf",
    lift: 0.005, // raised slightly above the asphalt to avoid z-fighting
  },
};

export default street;
