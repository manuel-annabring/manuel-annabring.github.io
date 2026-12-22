import pedestrian from "./pedestrianConfig";

// One figure. The origin is between its feet on the ground; it faces +z.
// Legs and arms hang inside groups placed at the hip and shoulder, so they can swing around those points later.
export default function Pedestrian() {
  const { leg, torso, arm, head, scarf, colors } = pedestrian;
  const hipY = leg.length;
  const torsoHeight = torso.length + 2 * torso.radius;
  const torsoY = hipY + torsoHeight / 2 - 0.08; // sinks a little over the legs
  const neckY = torsoY + torsoHeight / 2;
  const shoulderY = neckY - torso.radius * 0.7;
  const headY = neckY + head.radius * 0.8;

  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * leg.spacing, hipY, 0]}>
          <mesh position-y={-leg.length / 2}>
            <capsuleGeometry args={[leg.radius, leg.length - 2 * leg.radius, 4, 12]} />
            <meshStandardMaterial color={colors.trousers} roughness={0.9} />
          </mesh>
        </group>
      ))}

      <mesh position-y={torsoY}>
        <capsuleGeometry args={[torso.radius, torso.length, 6, 20]} />
        <meshStandardMaterial color={colors.coat} roughness={0.9} />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={side} position={[side * torso.radius, shoulderY, 0]} rotation-z={side * arm.spread}>
          <mesh position-y={-arm.length / 2}>
            <capsuleGeometry args={[arm.radius, arm.length - 2 * arm.radius, 4, 12]} />
            <meshStandardMaterial color={colors.coat} roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* scarf: a ring around the neck and one loose end in front */}
      <mesh position-y={neckY - 0.03} rotation-x={Math.PI / 2}>
        <torusGeometry args={[scarf.radius, scarf.thickness, 10, 24]} />
        <meshStandardMaterial color={colors.scarf} roughness={1} />
      </mesh>
      <mesh position={[0.07, neckY - 0.2, torso.radius]}>
        <boxGeometry args={[0.1, 0.3, 0.04]} />
        <meshStandardMaterial color={colors.scarf} roughness={1} />
      </mesh>

      <mesh position-y={headY}>
        <sphereGeometry args={[head.radius, 24, 16]} />
        <meshStandardMaterial color={colors.skin} roughness={0.8} />
      </mesh>

      {/* beanie: the upper part of a slightly larger sphere, plus a pompom */}
      <mesh position-y={headY + 0.02}>
        <sphereGeometry args={[head.radius * 1.07, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
        <meshStandardMaterial color={colors.hat} roughness={1} />
      </mesh>
      <mesh position-y={headY + head.radius * 1.15}>
        <sphereGeometry args={[head.radius * 0.3, 12, 8]} />
        <meshStandardMaterial color={colors.hat} roughness={1} />
      </mesh>
    </group>
  );
}
