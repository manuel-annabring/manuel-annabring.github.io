import street from "./streetConfig";

// The curb stone is the lighter strip at the sidewalk's road-side edge. Its side face drops down to the road.
export default function Curb({ topY, curbEdgeZ }) {
  const { width, height, color } = street.curb;
  const centerZ = curbEdgeZ + width / 2;

  return (
    <mesh position={[0, topY - height / 2 + 0.001, centerZ]}>
      <boxGeometry args={[street.length, height + 0.002, width]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
