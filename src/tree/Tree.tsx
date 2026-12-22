import { useMemo } from "react";
import { ConeGeometry } from "three";
import snowCover from "../snow/snowCoverConfig";
import SnowyMaterial from "../snow/SnowyMaterial";
import { createRandom } from "../utils/random";
import tree from "./treeConfig";
import { getTreeTiers } from "./treeTiers";

// The tree body: a trunk and a stack of cones that get smaller toward the top.
// Every cone differs a little from the others: its own shade of green and an uneven, wavy lower edge.
// The origin is the center of the trunk's foot.
export default function Tree() {
  const { trunkHeight, trunkRadius, radialSegments, foliageColors, edgeJitter, seed } = tree;

  const cones = useMemo(() => {
    const random = createRandom(seed);
    return getTreeTiers().map((tier, i) => {
      const geometry = new ConeGeometry(tier.radius, tier.height, radialSegments);
      // random phases, so every cone gets a different wavy outline
      const phase1 = random() * Math.PI * 2;
      const phase2 = random() * Math.PI * 2;
      const position = geometry.attributes.position;
      for (let v = 0; v < position.count; v++) {
        const x = position.getX(v);
        const z = position.getZ(v);
        // a smooth wave around the cone, a function of the angle only (so the seam of the cone stays closed)
        const angle = Math.atan2(z, x);
        const wave = 0.6 * Math.sin(2 * angle + phase1) + 0.4 * Math.sin(5 * angle + phase2);
        // the unevenness is strongest at the lower edge and fades to nothing at the tip
        const fromTip = 0.5 - position.getY(v) / tier.height; // 0 = tip, 1 = bottom edge
        const scale = 1 + edgeJitter * wave * fromTip;
        position.setX(v, x * scale);
        position.setZ(v, z * scale);
      }
      geometry.computeVertexNormals();
      return { geometry, tier, color: foliageColors[i % foliageColors.length], rotation: random() * Math.PI * 2 };
    });
  }, [radialSegments, edgeJitter, seed, foliageColors]);

  return (
    <group>
      <mesh position-y={trunkHeight / 2}>
        <cylinderGeometry args={[trunkRadius, trunkRadius, trunkHeight, 12]} />
        <meshStandardMaterial color={tree.trunkColor} roughness={0.9} />
      </mesh>
      {cones.map(({ geometry, tier, color, rotation }, i) => (
        <mesh key={i} geometry={geometry} position-y={tier.y + tier.height / 2} rotation-y={rotation}>
          <SnowyMaterial color={color} roughness={0.9} flatShading snow={snowCover.tree} />
        </mesh>
      ))}
    </group>
  );
}
