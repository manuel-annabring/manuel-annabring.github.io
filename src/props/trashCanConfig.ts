// Trash can: a slightly tapered metal bin with a lid that has an opening in the middle,
// standing on the sidewalk near the curb.
const trashCan: {
  positionsX: number[]; // one bin per entry, along the curb
  distanceFromCurb: number; // gap between the curb and the bin's axis, on the sidewalk side
  height: number;
  radiusTop: number;
  radiusBottom: number;
  lidHeight: number;
  lidOverhang: number; // how far the lid reaches past the body
  openingRadius: number; // the hole in the lid
  bodyColor: string;
  lidColor: string;
  openingColor: string;
} = {
  positionsX: [-5.6], // left of the bench, between the bench and the lamp
  distanceFromCurb: 0.9, // same distance from the road as the bench
  height: 0.7,
  radiusTop: 0.24,
  radiusBottom: 0.2,
  lidHeight: 0.07,
  lidOverhang: 0.03,
  openingRadius: 0.11,
  bodyColor: "#6b7468",
  lidColor: "#4a4640",
  openingColor: "#1c1b19",
};

export default trashCan;
