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
    { width: 4, height: 6.5, color: "#d9cdb8" },
    { width: 8, height: 8.5, color: "#cfc3b0" },
    { width: 5, height: 6, color: "#e2d6c1" },
    { width: 9, height: 9.5, color: "#c9bca8" },
    { width: 3.5, height: 7.5, color: "#d6c8c0" },
    { width: 6.5, height: 6.5, color: "#e0d4bf" },
    { width: 7, height: 10, color: "#bfc2b6" },
    { width: 4.5, height: 6, color: "#d9cdb8" },
    { width: 8, height: 8.5, color: "#cfc3b0" },
    { width: 5, height: 7, color: "#e2d6c1" },
  ],
};

export default backdrop;
