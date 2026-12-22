// Pedestrians: stylized figures built from primitives. Measurements in scene units (about 2 units tall).

export type PedestrianColors = { coat: string; trousers: string; scarf: string; hat: string };

export type WalkerConfig = {
  direction: 1 | -1; // 1 walks toward +x, -1 toward -x
  z: number; // own walking line, so figures never walk through each other
  startX: number; // where the figure is when the page loads
  speed: number; // units per second
  stopX?: number; // stops here once per round to look at the column
  colors: PedestrianColors;
};

// All lines are in front of the column, clear of column, bench and tree.
// The stop is left of the column as seen from the start camera, so no poster is hidden there.
const walkers: WalkerConfig[] = [
  {
    direction: 1,
    z: 2,
    startX: -4,
    speed: 0.6,
    stopX: -0.9,
    colors: { coat: "#2b3050", trousers: "#4a4640", scarf: "#d98aa8", hat: "#e6c35c" }, // navy, pink, yellow
  },
  {
    direction: 1,
    z: 3.6,
    startX: -10,
    speed: 0.75,
    colors: { coat: "#9c4f3c", trousers: "#3a3d4a", scarf: "#efe6cf", hat: "#2b3050" }, // rust, cream, navy
  },
  {
    direction: -1,
    z: 2.8,
    startX: 9,
    speed: 0.5,
    colors: { coat: "#587a5e", trousers: "#4a4640", scarf: "#e6c35c", hat: "#d98aa8" }, // green, yellow, pink
  },
];

const pedestrian = {
  walkers,
  range: 18, // every figure walks from one end (-range or +range) to the other, then starts over
  // the stop
  turnTime: 1, // seconds to turn toward the column, and again to turn back
  lookTime: 4, // seconds looking at the posters
  settleTime: 0.5, // seconds over which the legs come to rest and start again
  swing: { leg: 0.4, arm: 0.35 }, // how far legs and arms swing forward and back (radians)
  leg: { radius: 0.085, length: 0.75, spacing: 0.12 }, // spacing: distance of each leg from the middle
  torso: { radius: 0.23, length: 0.4 }, // a capsule: length of the straight part
  arm: { radius: 0.065, length: 0.6, spread: 0.12 }, // spread: how far the arms angle away from the body (radians)
  head: { radius: 0.18 },
  scarf: { radius: 0.13, thickness: 0.06 },
  skinColor: "#e0b597",
};

export default pedestrian;
