import street from "./streetConfig";

export default function Sidewalk({ topY, curbEdgeZ }) {
  const { depth, color } = street.sidewalk;
  // spans from the curb's outer edge toward the camera
  const centerZ = curbEdgeZ + depth / 2;

  return (
    <mesh position={[0, topY - street.slabThickness / 2, centerZ]}>
      <boxGeometry args={[street.length, street.slabThickness, depth]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
