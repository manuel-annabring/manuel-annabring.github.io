// Row of simple building silhouettes behind the road, built from boxes.
// Buildings stand side by side along x, centered around x = 0 (widths add up to the street length).
type FacadeData = {
  width: number; // along x
  height: number; // above the road surface
  color: string;
};

const backdrop: {
  distanceFromRoad: number; // gap between the road's far edge and the facades' front
  depth: number; // how far the buildings extend away from the camera
  facades: FacadeData[];
} = {
  distanceFromRoad: 0,
  depth: 6,
  // muted, creamy tones; varied heights give a calm skyline
  facades: [
    { width: 6, height: 8, color: "#d9cdb8" },
    { width: 5, height: 10, color: "#cfc3b0" },
    { width: 7, height: 7, color: "#e2d6c1" },
    { width: 5.5, height: 11, color: "#c9bca8" },
    { width: 6, height: 9, color: "#d6c8c0" },
    { width: 6.5, height: 8, color: "#e0d4bf" },
    { width: 5, height: 12, color: "#bfc2b6" },
    { width: 7, height: 7, color: "#d9cdb8" },
    { width: 6, height: 10, color: "#cfc3b0" },
    { width: 6, height: 9, color: "#e2d6c1" },
  ],
};

export default backdrop;
