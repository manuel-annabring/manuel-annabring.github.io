import SnowyMaterial from "../snow/SnowyMaterial";
import street from "./streetConfig";

export default function Sidewalk({ topY, curbEdgeZ }: { topY: number; curbEdgeZ: number }) {
  const { depth, color } = street.sidewalk;
  // starts where the curb ends, so the two slabs touch but never overlap (overlapping faces cause z-fighting)
  const startZ = curbEdgeZ + street.curb.width;
  const centerZ = startZ + depth / 2;

  return (
    <mesh position={[0, topY - street.slabThickness / 2, centerZ]}>
      <boxGeometry args={[street.length, street.slabThickness, depth]} />
      <SnowyMaterial color={color} />
    </mesh>
  );
}
