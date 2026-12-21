import street from "./streetConfig";

export default function Road({ topY, curbEdgeZ }) {
  const { width, color } = street.road;
  // spans from the curb away from the camera (-z)
  const centerZ = curbEdgeZ - width / 2;

  return (
    <mesh position={[0, topY - street.slabThickness / 2, centerZ]}>
      <boxGeometry args={[street.length, street.slabThickness, width]} />
      <meshStandardMaterial color={color} roughness={1} />
    </mesh>
  );
}
