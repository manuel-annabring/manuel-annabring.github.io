// Trash can: a slightly tapered metal bin with a lid, standing on the sidewalk near the curb.
const trashCan: {
  positionsX: number[]; // one bin per entry, along the curb
  distanceFromCurb: number; // gap between the curb and the bin's axis, on the sidewalk side
  height: number;
  radiusTop: number;
  radiusBottom: number;
  lidHeight: number;
  lidOverhang: number; // how far the lid reaches past the body
  bandHeight: number; // decorative ring around the middle
  bodyColor: string;
  lidColor: string;
} = {
  positionsX: [-2.3], // right next to the bench
  distanceFromCurb: 0.45,
  height: 0.85,
  radiusTop: 0.24,
  radiusBottom: 0.2,
  lidHeight: 0.07,
  lidOverhang: 0.03,
  bandHeight: 0.05,
  bodyColor: "#6b7468",
  lidColor: "#4a4640",
};

export default trashCan;
