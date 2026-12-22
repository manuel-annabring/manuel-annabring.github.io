import SnowyMaterial from "../snow/SnowyMaterial";
import bench from "./benchConfig";

// One bench, built from boxes. The origin is the center of the bench on the ground; the seat faces -z.
export default function Bench() {
  const { width, seatDepth, seatHeight, seatThickness, backHeight, backTilt, frameThickness, woodColor, metalColor } = bench;
  const frameX = width / 2 - 0.1; // side frames sit slightly inside the seat's ends

  return (
    <group>
      {/* seat */}
      <mesh position-y={seatHeight - seatThickness / 2}>
        <boxGeometry args={[width, seatThickness, seatDepth]} />
        <SnowyMaterial color={woodColor} roughness={0.8} />
      </mesh>
      {/* backrest: leans back toward the sidewalk (+z) */}
      <mesh
        position={[0, seatHeight + backHeight / 2, seatDepth / 2 - seatThickness / 2]}
        rotation-x={backTilt}
      >
        <boxGeometry args={[width, backHeight, seatThickness]} />
        <SnowyMaterial color={woodColor} roughness={0.8} />
      </mesh>
      {/* side frames: one flat box per end, from the ground up to the seat */}
      {[-frameX, frameX].map((x) => (
        <mesh key={x} position={[x, (seatHeight - seatThickness) / 2, 0]}>
          <boxGeometry args={[frameThickness, seatHeight - seatThickness, seatDepth * 0.9]} />
          <meshStandardMaterial color={metalColor} roughness={0.6} metalness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
