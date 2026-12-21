import tree from "./treeConfig";
import { getTreeTiers } from "./treeTiers";

// The tree body: a trunk and a stack of cones that get smaller toward the top.
// The origin is the center of the trunk's foot.
export default function Tree() {
  const { trunkHeight, trunkRadius, radialSegments } = tree;

  return (
    <group>
      <mesh position-y={trunkHeight / 2}>
        <cylinderGeometry args={[trunkRadius, trunkRadius, trunkHeight, 12]} />
        <meshStandardMaterial color={tree.trunkColor} roughness={0.9} />
      </mesh>
      {getTreeTiers().map((tier, i) => (
        <mesh key={i} position-y={tier.y + tier.height / 2}>
          <coneGeometry args={[tier.radius, tier.height, radialSegments]} />
          <meshStandardMaterial color={tree.foliageColor} roughness={0.9} flatShading />
        </mesh>
      ))}
    </group>
  );
}
