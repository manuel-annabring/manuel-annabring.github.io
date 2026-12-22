import SnowyMaterial from "../snow/SnowyMaterial";
import street from "./streetConfig";

export default function Sidewalk({ topY, curbEdgeZ }: { topY: number; curbEdgeZ: number }) {
  const { color } = street.sidewalk;
  // reaches right to the road; its side face is the step down (there is no separate curb stone)
  const depth = street.curb.width + street.sidewalk.depth;
  const centerZ = curbEdgeZ + depth / 2;

  return (
    <mesh position={[0, topY - street.slabThickness / 2, centerZ]}>
      <boxGeometry args={[street.length, street.slabThickness, depth]} />
      <SnowyMaterial color={color} />
    </mesh>
  );
}
