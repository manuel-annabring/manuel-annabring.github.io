// Windows painted onto the front of the facades. Measurements in scene units.
const windows = {
  cell: { width: 1.3, height: 1.6 }, // the grid: one window per cell
  size: { width: 0.6, height: 0.9 }, // the window itself, centered in its cell
  firstFloorY: 1.4, // nothing below this height (ground floor)
  topMargin: 0.4, // free strip under the roof edge
  litShare: 0.25, // share of windows with the light on
  litColor: "#ff9428",
  litStrength: 1.3,
  darkColor: "#3b4054",
};

export default windows;
