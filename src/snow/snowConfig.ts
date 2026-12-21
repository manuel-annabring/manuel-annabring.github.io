// Falling snow: all flakes are one THREE.Points object drawn by a custom shader.
// Measurements are in scene units (the column body is 2 units wide).
const snow: {
  count: number; // number of flakes
  area: { width: number; depth: number; height: number }; // the box the flakes live in (x, z, y)
  centerZ: number; // z of the box center; positive = toward the camera (the box is centered on the column in x)
  size: { min: number; max: number }; // flake size range (random per flake)
  speed: { min: number; max: number }; // fall speed range in units per second (random per flake, gives depth)
  drift: number; // constant sideways speed in units per second (slight)
  sway: { amount: number; speed: number }; // swing width in units, swing speed in radians per second
  fade: { bottom: number; top: number }; // share of the box height over which flakes fade out at the bottom / in at the top (0..1)
  nearFade: { start: number; end: number }; // distance to the camera: invisible below start, fully visible from end
  color: string;
  opacity: number;
  seed: number; // changes where the flakes are
} = {
  count: 1500,
  area: { width: 16, depth: 12, height: 8 },
  centerZ: 1,
  size: { min: 0.6, max: 1.6 },
  speed: { min: 0.2, max: 0.5 },
  drift: 0.08,
  sway: { amount: 0.15, speed: 0.8 },
  fade: { bottom: 0.15, top: 0.1 },
  nearFade: { start: 1.5, end: 4 },
  color: "#ffffff",
  opacity: 0.9,
  seed: 5,
};

export default snow;
