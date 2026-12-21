import useColumn from "../column/useColumn";
import street from "./streetConfig";

// Shared street measurements, derived from the column so everything stays aligned with it.
// Used by the street itself and by objects standing on or behind it (facades, lamps, bench, ...).
export default function useStreetLevels() {
  const { bottomY, base } = useColumn();

  // z of the curb's outer edge (road side), measured from the column axis
  const curbEdgeZ = -(base.radius + street.curb.offsetFromColumn);
  // y of the sidewalk surface (the column stands on it) and of the road surface
  const sidewalkTopY = bottomY - street.groundGap;
  const roadTopY = sidewalkTopY - street.curb.height;
  // z where the road ends, away from the camera
  const roadEndZ = curbEdgeZ - street.road.width;

  return { curbEdgeZ, sidewalkTopY, roadTopY, roadEndZ };
}
