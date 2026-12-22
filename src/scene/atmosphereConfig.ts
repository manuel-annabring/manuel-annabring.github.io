// Evening sky and fog. Both use the same color, so the street fades into the sky without a visible edge.
const atmosphere = {
  color: "#2a3045", // dusky blue
  // fog distances are measured from the column, not from the camera: it stays clear at every zoom level
  fogStart: 2, // behind the column, where the fog begins
  fogEnd: 18, // behind the column, where everything has disappeared
};

export default atmosphere;
