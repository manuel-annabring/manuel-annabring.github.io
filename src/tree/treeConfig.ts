// Christmas tree: a stylized fir made of stacked cones on a short trunk, standing on the sidewalk.
const tree: {
  positionX: number; // along the curb; the bench is on the left, so the tree goes to the right of the column
  distanceFromCurb: number; // gap between the curb and the trunk axis, on the sidewalk side
  trunkHeight: number;
  trunkRadius: number;
  tiers: number; // number of stacked cones
  tierOverlap: number; // 0..1, how much each cone reaches down into the one below
  height: number; // total height including the trunk (the column is about 4.2 tall)
  baseRadius: number; // radius of the lowest cone
  topRadiusFactor: number; // radius of the highest cone relative to the lowest one
  radialSegments: number;
  foliageColor: string;
  trunkColor: string;
} = {
  positionX: 3.4,
  distanceFromCurb: 0.9, // same distance from the road as the bench and the trash can
  trunkHeight: 0.3,
  trunkRadius: 0.1,
  tiers: 4,
  tierOverlap: 0.35,
  height: 3,
  baseRadius: 0.8,
  topRadiusFactor: 0.4,
  radialSegments: 16,
  foliageColor: "#5e7a62",
  trunkColor: "#6b5a47",
};

export default tree;
