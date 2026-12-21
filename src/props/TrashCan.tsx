import trashCan from "./trashCanConfig";

// One trash can, built from cylinders. The origin is the center of the bin's foot.
export default function TrashCan() {
  const { height, radiusTop, radiusBottom, lidHeight, lidOverhang, bandHeight, bodyColor, lidColor } = trashCan;
  const bodyHeight = height - lidHeight;
  // the body tapers, so the radius at a given height is interpolated between bottom and top
  const radiusAt = (y: number) => radiusBottom + ((radiusTop - radiusBottom) * y) / bodyHeight;
  const bandY = bodyHeight * 0.55;

  return (
    <group>
      {/* body */}
      <mesh position-y={bodyHeight / 2}>
        <cylinderGeometry args={[radiusTop, radiusBottom, bodyHeight, 24]} />
        <meshStandardMaterial color={bodyColor} roughness={0.7} metalness={0.2} />
      </mesh>
      {/* band: a slightly wider short cylinder around the body */}
      <mesh position-y={bandY}>
        <cylinderGeometry args={[radiusAt(bandY) + 0.01, radiusAt(bandY) + 0.01, bandHeight, 24]} />
        <meshStandardMaterial color={lidColor} roughness={0.6} metalness={0.3} />
      </mesh>
      {/* lid */}
      <mesh position-y={bodyHeight + lidHeight / 2}>
        <cylinderGeometry args={[radiusTop + lidOverhang, radiusTop + lidOverhang, lidHeight, 24]} />
        <meshStandardMaterial color={lidColor} roughness={0.6} metalness={0.3} />
      </mesh>
    </group>
  );
}
