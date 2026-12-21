import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, InstancedMesh, Object3D } from "three";
import tree from "./treeConfig";
import { getTreeTiers } from "./treeTiers";

// A small deterministic random generator (mulberry32), so the baubles sit in the same spots on every load.
function createRandom(seed: number) {
  let a = seed;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// All baubles of the tree in ONE draw call (InstancedMesh): one sphere geometry, one transform and one color per bauble.
export default function Baubles() {
  const meshRef = useRef<InstancedMesh>(null);

  // for every bauble: where it sits on a cone surface and which color it gets
  const baubles = useMemo(() => {
    const { baubles: config, baseRadius } = tree;
    const random = createRandom(config.seed);
    const tiers = getTreeTiers();
    const result: { position: [number, number, number]; color: string }[] = [];

    tiers.forEach((tier, i) => {
      const isTop = i === tiers.length - 1;
      // wider cones get more baubles
      const count = Math.round(config.countAtBase * (tier.radius / baseRadius));
      // the upper part of every cone but the top one is hidden inside the cone above, so keep clear of it
      const maxFraction = isTop ? 0.65 : 1 - tree.tierOverlap - 0.05;

      let firstColor = "";
      let previousColor = "";
      for (let n = 0; n < count; n++) {
        // evenly spread around the cone, with only a little jitter so neighbors never end up close together
        const angle = ((n + random() * 0.3) / count) * Math.PI * 2 + i * 1.3;
        // how far up the slope (0 = cone bottom edge, 1 = tip)
        const fraction = 0.1 + random() * (maxFraction - 0.1);
        // the cone narrows linearly toward the tip; push the bauble outward so it sits on the surface
        const radius = tier.radius * (1 - fraction) + config.radius * 0.6;
        // random color, but never the same as the previous bauble on this cone (or the first one, for the last bauble)
        const options = config.colors.filter((c) => c !== previousColor && (n < count - 1 || c !== firstColor));
        const randomColor = options[Math.floor(random() * options.length)];
        if (n === 0) firstColor = randomColor;
        previousColor = randomColor;
        // hand-picked recolors for the top cone (applied after the random pick, so all other baubles stay as they are)
        const color = (isTop && config.topTierRecolors[randomColor]) || randomColor;
        result.push({
          position: [Math.cos(angle) * radius, tier.y + fraction * tier.height, Math.sin(angle) * radius],
          color,
        });
      }
    });
    return result;
  }, []);

  // write the transforms and colors into the instanced mesh once
  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new Object3D();
    const color = new Color();
    baubles.forEach((bauble, index) => {
      dummy.position.set(...bauble.position);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, color.set(bauble.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [baubles]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, baubles.length]}>
      <sphereGeometry args={[tree.baubles.radius, 12, 8]} />
      <meshStandardMaterial roughness={0.3} metalness={0.4} />
    </instancedMesh>
  );
}
