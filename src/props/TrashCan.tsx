import { useMemo } from "react";
import { DoubleSide, LatheGeometry, Vector2 } from "three";
import SnowyMaterial from "../snow/SnowyMaterial";
import trashCan from "./trashCanConfig";

// One trash can: a tapered body, a lid ring with an opening, and a dark disc inside the opening.
// The origin is the center of the bin's foot.
export default function TrashCan() {
  const { height, radiusTop, radiusBottom, lidHeight, lidOverhang, openingRadius, bodyColor, lidColor, openingColor } =
    trashCan;
  const bodyHeight = height - lidHeight;
  const lidOuterRadius = radiusTop + lidOverhang;

  // the lid is a ring: a rectangle (inner radius -> outer radius, height) revolved around the y axis
  const lidGeometry = useMemo(() => {
    const profile = [
      new Vector2(openingRadius, 0),
      new Vector2(lidOuterRadius, 0),
      new Vector2(lidOuterRadius, lidHeight),
      new Vector2(openingRadius, lidHeight),
      new Vector2(openingRadius, 0),
    ];
    return new LatheGeometry(profile, 24);
  }, [openingRadius, lidOuterRadius, lidHeight]);

  return (
    <group>
      {/* body */}
      <mesh position-y={bodyHeight / 2}>
        <cylinderGeometry args={[radiusTop, radiusBottom, bodyHeight, 24]} />
        <meshStandardMaterial color={bodyColor} roughness={0.7} metalness={0.2} />
      </mesh>
      {/* lid ring (double sided so the inner wall of the opening is always drawn) */}
      <mesh position-y={bodyHeight} geometry={lidGeometry}>
        <SnowyMaterial color={lidColor} roughness={0.6} metalness={0.3} side={DoubleSide} />
      </mesh>
      {/* dark disc inside the opening, so it reads as a hole */}
      <mesh position-y={bodyHeight + 0.002} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[openingRadius, 24]} />
        <meshStandardMaterial color={openingColor} roughness={1} />
      </mesh>
    </group>
  );
}
