import { useMemo } from "react";
import snowCover from "../snow/snowCoverConfig";
import SnowyMaterial from "../snow/SnowyMaterial";
import street from "./streetConfig";

export default function Road({ topY, curbEdgeZ }: { topY: number; curbEdgeZ: number }) {
  const { width, color } = street.road;
  // spans from the curb away from the camera (-z)
  const centerZ = curbEdgeZ - width / 2;
  // two lanes: the middle of each is a quarter of the road width away from the center line
  const snow = useMemo(
    () => ({ ...snowCover.road, tracks: { ...snowCover.road.tracks, centerZ, laneOffset: width / 4 } }),
    [centerZ, width],
  );

  return (
    <mesh position={[0, topY - street.slabThickness / 2, centerZ]}>
      <boxGeometry args={[street.length, street.slabThickness, width]} />
      <SnowyMaterial color={color} roughness={1} snow={snow} />
    </mesh>
  );
}
