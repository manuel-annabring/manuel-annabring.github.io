import shadow from "./shadowConfig";
import shadowTexture from "./shadowTexture";

// One soft shadow lying on the ground. Place it at the object's foot; it costs a single draw call.
export default function BlobShadow({ width, depth = width }: { width: number; depth?: number }) {
  return (
    <mesh position-y={0.006} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[width, depth]} />
      <meshBasicMaterial
        color={shadow.color}
        alphaMap={shadowTexture}
        transparent
        opacity={shadow.opacity}
        depthWrite={false}
      />
    </mesh>
  );
}
