import SnowyMaterial from "../snow/SnowyMaterial";
import streetLamp from "./streetLampConfig";

// One lamp, built from simple shapes. The origin is the pole's foot; the arm points toward -z (the road).
export default function StreetLamp() {
  const { poleHeight, poleRadius, baseRadius, baseHeight, armLength, armRadius, headRadius, metalColor, glowColor, glowIntensity } =
    streetLamp;

  return (
    <group>
      {/* base */}
      <mesh position-y={baseHeight / 2}>
        <cylinderGeometry args={[baseRadius, baseRadius * 1.2, baseHeight, 16]} />
        <SnowyMaterial color={metalColor} roughness={0.6} metalness={0.3} />
      </mesh>
      {/* pole */}
      <mesh position-y={poleHeight / 2}>
        <cylinderGeometry args={[poleRadius, poleRadius * 1.2, poleHeight, 12]} />
        <meshStandardMaterial color={metalColor} roughness={0.6} metalness={0.3} />
      </mesh>
      {/* arm: a cylinder lying along z, starting at the top of the pole */}
      <mesh position={[0, poleHeight, -armLength / 2]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[armRadius, armRadius, armLength, 8]} />
        <SnowyMaterial color={metalColor} roughness={0.6} metalness={0.3} />
      </mesh>
      {/* lamp head: warm and self-lit */}
      <mesh position={[0, poleHeight - headRadius * 0.4, -armLength]}>
        <sphereGeometry args={[headRadius, 24, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={glowIntensity} />
      </mesh>
    </group>
  );
}
