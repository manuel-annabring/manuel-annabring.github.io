// Pedestrians: stylized figures built from primitives. Measurements in scene units (about 2 units tall).
const pedestrian = {
  walk: {
    z: 2, // the line they walk on, in front of the column: clear of column, bench and tree
    startX: -4, // where the figure is when the page loads
    range: 18, // walks from -range to +range, then starts over
    speed: 0.6, // units per second, a calm stroll
  },
  // the stop in front of the column: left of it as seen from the start camera, so no poster is hidden there
  stop: {
    x: -0.9,
    turnTime: 1, // seconds to turn toward the column, and again to turn back
    lookTime: 4, // seconds looking at the posters
    settleTime: 0.5, // seconds over which the legs come to rest and start again
  },
  swing: { leg: 0.4, arm: 0.35 }, // how far legs and arms swing forward and back (radians)
  leg: { radius: 0.085, length: 0.75, spacing: 0.12 }, // spacing: distance of each leg from the middle
  torso: { radius: 0.23, length: 0.4 }, // a capsule: length of the straight part
  arm: { radius: 0.065, length: 0.6, spread: 0.12 }, // spread: how far the arms angle away from the body (radians)
  head: { radius: 0.18 },
  scarf: { radius: 0.13, thickness: 0.06 },
  colors: {
    coat: "#2b3050", // navy, pink and yellow come from the poster palette
    trousers: "#4a4640",
    skin: "#e0b597",
    scarf: "#d98aa8",
    hat: "#e6c35c",
  },
};

export default pedestrian;
