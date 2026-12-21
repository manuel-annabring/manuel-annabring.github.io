import street from "./streetConfig";

export default function CenterLine({ topY, curbEdgeZ }: { topY: number; curbEdgeZ: number }) {
  const { width, dashLength, gapLength, color, lift } = street.centerLine;
  const z = curbEdgeZ - street.road.width / 2;
  const period = dashLength + gapLength;
  const dashCount = Math.floor(street.length / period);
  // center the pattern around x = 0
  const startX = -((dashCount - 1) * period) / 2;

  return (
    <group position={[0, topY + lift, z]}>
      {Array.from({ length: dashCount }, (_, i) => (
        <mesh key={i} position-x={startX + i * period} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[dashLength, width]} />
          <meshStandardMaterial color={color} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}
