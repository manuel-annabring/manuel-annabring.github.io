import tree from "./treeConfig";

// The tree body: a trunk and a stack of cones that get smaller toward the top.
// The origin is the center of the trunk's foot.
export default function Tree() {
  const { trunkHeight, trunkRadius, tiers, tierOverlap, height, baseRadius, topRadiusFactor, radialSegments } = tree;

  // the cones share the space above the trunk; each one is taller than its slot so it overlaps the cone below
  const foliageHeight = height - trunkHeight;
  const slotHeight = foliageHeight / (1 + (tiers - 1) * (1 - tierOverlap));
  const step = slotHeight * (1 - tierOverlap);

  return (
    <group>
      <mesh position-y={trunkHeight / 2}>
        <cylinderGeometry args={[trunkRadius, trunkRadius, trunkHeight, 12]} />
        <meshStandardMaterial color={tree.trunkColor} roughness={0.9} />
      </mesh>
      {Array.from({ length: tiers }, (_, i) => {
        const t = tiers === 1 ? 0 : i / (tiers - 1); // 0 = lowest cone, 1 = highest
        const radius = baseRadius * (1 - t * (1 - topRadiusFactor));
        return (
          <mesh key={i} position-y={trunkHeight + i * step + slotHeight / 2}>
            <coneGeometry args={[radius, slotHeight, radialSegments]} />
            <meshStandardMaterial color={tree.foliageColor} roughness={0.9} flatShading />
          </mesh>
        );
      })}
    </group>
  );
}
