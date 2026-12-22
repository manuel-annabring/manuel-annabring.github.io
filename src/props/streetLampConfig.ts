// Street lamps: a pole standing on the sidewalk right behind the curb, with an arm reaching over the road.
const streetLamp: {
  positionsX: number[]; // one lamp per entry, along the curb
  distanceFromCurb: number; // gap between the curb and the pole's axis, on the sidewalk side
  poleHeight: number;
  poleRadius: number;
  baseRadius: number;
  baseHeight: number;
  armLength: number; // reaches toward the road
  armRadius: number;
  headRadius: number;
  metalColor: string;
  glowColor: string; // lamp head, self-lit
  glowIntensity: number;
  realLights: number; // only this many lamps, the ones nearest to the column, cast real light (mobile performance)
  light: { color: string; intensity: number; distance: number }; // distance: where the light has faded out
  pool: { color: string; radius: number; opacity: number }; // painted light spot under the other lamps
} = {
  positionsX: [-26.5, -16.5, -6.5, 3.5, 13.5, 23.5], // not centered on the column on purpose, to avoid a stiff symmetry
  distanceFromCurb: 0.4,
  poleHeight: 4.2,
  poleRadius: 0.06,
  baseRadius: 0.14,
  baseHeight: 0.3,
  armLength: 0.7,
  armRadius: 0.04,
  headRadius: 0.2,
  metalColor: "#4a4640",
  glowColor: "#ffd48a",
  glowIntensity: 2,
  realLights: 2,
  light: { color: "#ffb45e", intensity: 45, distance: 11 },
  pool: { color: "#ffb45e", radius: 2.2, opacity: 0.45 },
};

export default streetLamp;
