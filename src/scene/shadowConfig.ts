// Fake contact shadows: soft dark spots under the objects. Sizes in scene units (x, z).
const shadow = {
  color: "#111118",
  opacity: 0.55,
  column: { size: 3.6 }, // square, centered under the column base
  bench: { width: 2.3, depth: 1.1 },
  trashCan: { size: 0.95 },
  tree: { size: 2.3 },
  lampBase: { size: 0.8 },
  pedestrian: { size: 1 },
};

export default shadow;
