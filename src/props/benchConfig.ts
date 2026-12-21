// Park bench: wooden seat and backrest on two metal side frames.
// The bench faces the road (-z); its backrest is on the sidewalk side.
const bench: {
  positionsX: number[]; // one bench per entry, along the curb
  distanceFromCurb: number; // gap between the curb and the bench's center, on the sidewalk side
  width: number; // along x
  seatDepth: number;
  seatHeight: number; // top of the seat above the sidewalk
  seatThickness: number;
  backHeight: number; // backrest height above the seat
  backTilt: number; // radians, how far the backrest leans back
  frameThickness: number;
  woodColor: string;
  metalColor: string;
} = {
  positionsX: [-3],
  distanceFromCurb: 0.9,
  width: 1.8,
  seatDepth: 0.5,
  seatHeight: 0.45,
  seatThickness: 0.06,
  backHeight: 0.45,
  backTilt: 0.15,
  frameThickness: 0.05,
  woodColor: "#b39a7a",
  metalColor: "#4a4640",
};

export default bench;
