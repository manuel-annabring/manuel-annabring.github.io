import { useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import type { Group } from "three";
import pedestrian, { type PedestrianColors } from "./pedestrianConfig";

// One figure. The origin is between its feet on the ground; it faces +z.
// Legs and arms hang inside groups placed at the hip and shoulder, so they swing around those points.
// motion: written every frame by whoever moves the figure; the step rhythm follows from it.
export type PedestrianMotion = {
  distance: number; // ground covered so far (stands still while the figure does)
  stride: number; // 0 = standing, 1 = full swing
};

type PedestrianProps = { motion: RefObject<PedestrianMotion>; colors: PedestrianColors };

export default function Pedestrian({ motion, colors }: PedestrianProps) {
  const { swing, leg, torso, arm, head, scarf, skinColor } = pedestrian;
  const bodyRef = useRef<Group>(null);
  const legRefs = useRef<(Group | null)[]>([]);
  const armRefs = useRef<(Group | null)[]>([]);
  const hipY = leg.length;
  const torsoHeight = torso.length + 2 * torso.radius;
  const torsoY = hipY + torsoHeight / 2 - 0.08; // sinks a little over the legs
  const neckY = torsoY + torsoHeight / 2;
  const shoulderY = neckY - torso.radius * 0.7;
  const headY = neckY + head.radius * 0.8;
  // ground covered by one step, so that the feet do not appear to slide
  const stepLength = 2 * leg.length * Math.sin(swing.leg);

  useFrame(() => {
    // half a sine wave (PI) per step
    const wave = Math.sin((motion.current.distance * Math.PI) / stepLength) * motion.current.stride;
    // left and right move in opposite directions, and each arm opposite to the leg on its side
    [-1, 1].forEach((side, i) => {
      const legRef = legRefs.current[i];
      const armRef = armRefs.current[i];
      if (legRef) legRef.rotation.x = side * wave * swing.leg;
      if (armRef) armRef.rotation.x = -side * wave * swing.arm;
    });
    // a tilted leg reaches less far down: lower the whole body by that difference (the walking bob)
    if (bodyRef.current) bodyRef.current.position.y = leg.length * (Math.cos(wave * swing.leg) - 1);
  });

  return (
    <group ref={bodyRef}>
      {[-1, 1].map((side, i) => (
        <group
          key={side}
          ref={(group) => {
            legRefs.current[i] = group;
          }}
          position={[side * leg.spacing, hipY, 0]}
        >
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

      {[-1, 1].map((side, i) => (
        <group
          key={side}
          ref={(group) => {
            armRefs.current[i] = group;
          }}
          position={[side * torso.radius, shoulderY, 0]}
          rotation-z={side * arm.spread}
        >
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
      {/* the loose end leans back at the top, following the rounded shoulder of the coat */}
      <mesh position={[0.06, neckY - 0.2, torso.radius - 0.015]} rotation-x={-0.22}>
        <boxGeometry args={[0.09, 0.26, 0.03]} />
        <meshStandardMaterial color={colors.scarf} roughness={1} />
      </mesh>

      <mesh position-y={headY}>
        <sphereGeometry args={[head.radius, 24, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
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
