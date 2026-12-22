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
  foliageColors: string[]; // one shade per cone from the bottom up (repeats if there are more cones than colors)
  edgeJitter: number; // how uneven the lower edge of each cone is (0 = perfect circle, 0.1 = up to 10% in and out)
  seed: number; // changes the unevenness
  trunkColor: string;
  baubles: {
    countAtBase: number; // baubles on the lowest cone; higher cones get fewer, in proportion to their radius
    radius: number;
    colors: string[]; // each bauble picks one at random
    seed: number; // changes the arrangement
    topTierRecolors: Record<string, string>; // top cone only: bauble color -> color it is shown in instead
  };
  stringLights: {
    count: number; // bulbs along the whole string
    turns: number; // how often the spiral winds around the tree
    bulbRadius: number;
    color: string;
    startHeight: number; // height of the first bulb above the foot
    endMargin: number; // how far below the tip the string ends
    cableRadius: number;
    cableColor: string;
    colors: string[]; // each bulb picks one at random (slightly different warm tones)
    seed: number; // changes the irregularities below
    // irregularities, so the string does not look machine-made:
    radiusWobble: number; // how far the cable drifts in and out of the foliage surface
    heightWobble: number; // how much the windings drift up and down (uneven spacing between windings)
    spacingJitter: number; // 0 = bulbs exactly evenly spaced, 1 = each may move by up to half a gap
    bulbScale: [min: number, max: number]; // random bulb size factor
  };
  star: {
    outerRadius: number; // distance from the center to the five points
    innerRadius: number; // distance from the center to the notches between the points
    thickness: number;
    color: string;
    rotationDegrees: number; // turn around the vertical axis, clockwise as seen from above
    sinkFactor: number; // height of the star's center above the tree tip, in outer radii (lower = deeper in the tip)
  };
  light: {
    position: [x: number, y: number, z: number]; // relative to the foot of the tree; outside the foliage so the cones' outer faces catch it
    color: string;
    intensity: number;
    distance: number; // the light fades out completely at this distance
  };
} = {
  positionX: 4.4,
  distanceFromCurb: 3.1, // further onto the sidewalk than the bench and the trash can
  trunkHeight: 0.3,
  trunkRadius: 0.1,
  tiers: 4,
  tierOverlap: 0.35,
  height: 3,
  baseRadius: 0.8,
  topRadiusFactor: 0.4,
  radialSegments: 16,
  foliageColors: ["#587a5e", "#678a66", "#5a7c60", "#6a8b6a"],
  edgeJitter: 0.07,
  seed: 11,
  trunkColor: "#6b5a47",
  baubles: {
    countAtBase: 6,
    radius: 0.07,
    colors: ["#d98aa8", "#e6c35c", "#efe6cf", "#2b3050"], // the poster palette: pink, yellow, cream, navy
    seed: 7,
    topTierRecolors: { "#2b3050": "#d98aa8", "#d98aa8": "#e6c35c" }, // navy -> pink, pink -> yellow
  },
  stringLights: {
    count: 70,
    turns: 4,
    bulbRadius: 0.035,
    color: "#ffd98a",
    startHeight: 0.5,
    endMargin: 0.25,
    cableRadius: 0.008,
    cableColor: "#2d3a30",
    colors: ["#ffd98a", "#ffc673", "#fff0c4"],
    seed: 3,
    radiusWobble: 0.05,
    heightWobble: 0.1,
    spacingJitter: 0.6,
    bulbScale: [0.8, 1.25],
  },
  star: {
    outerRadius: 0.2,
    innerRadius: 0.085,
    thickness: 0.05,
    color: "#ffe08a",
    rotationDegrees: 15,
    sinkFactor: 0.3,
  },
  light: {
    position: [0, 1.9, 1.1],
    color: "#ffb860",
    intensity: 4,
    distance: 5,
  },
};

export default tree;
