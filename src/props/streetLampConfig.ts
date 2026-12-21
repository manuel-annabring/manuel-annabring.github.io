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
  glowColor: string; // lamp head, self-lit (no real light source yet)
  glowIntensity: number;
} = {
  positionsX: [-28, -18, -8, 2, 12, 22], // not centered on the column on purpose, to avoid a stiff symmetry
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
};

export default streetLamp;
