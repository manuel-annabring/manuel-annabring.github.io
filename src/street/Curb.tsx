import snowCover from "../snow/snowCoverConfig";
import SnowyMaterial from "../snow/SnowyMaterial";
import street from "./streetConfig";

// The curb stone is the lighter strip at the sidewalk's road-side edge. Its side face drops down to the road.
// It is a full-height slab (like the sidewalk) so no gap is visible underneath.
export default function Curb({ topY, curbEdgeZ }: { topY: number; curbEdgeZ: number }) {
  const { width, height, color } = street.curb;
  const totalHeight = height + street.slabThickness;
  const centerZ = curbEdgeZ + width / 2;

  return (
    <mesh position={[0, topY - totalHeight / 2, centerZ]}>
      <boxGeometry args={[street.length, totalHeight, width]} />
      <SnowyMaterial color={color} snow={snowCover.curb} />
    </mesh>
  );
}
