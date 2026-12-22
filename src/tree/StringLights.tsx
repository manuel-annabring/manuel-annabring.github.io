import { useLayoutEffect, useMemo, useRef } from "react";
import { CatmullRomCurve3, Color, InstancedMesh, Object3D, TubeGeometry, Vector3 } from "three";
import { createRandom } from "../utils/random";
import tree from "./treeConfig";
import { getSurfaceRadius } from "./treeTiers";

// The string of lights: a thin cable winding from the bottom to the top of the tree, with small warm bulbs on it.
// The bulbs are one InstancedMesh (one draw call), the cable is one tube.
export default function StringLights() {
  const meshRef = useRef<InstancedMesh>(null);
  const config = tree.stringLights;
  const { count, bulbRadius } = config;

  const { bulbs, cableGeometry } = useMemo(() => {
    const { turns, startHeight, endMargin, radiusWobble, heightWobble, spacingJitter, bulbScale, colors } = config;
    const random = createRandom(config.seed);
    const yStart = startHeight;
    const yEnd = tree.height - endMargin;
    // random phases for the slow wobbles, so every tree would get its own irregularities
    const phases = [random() * 6.28, random() * 6.28, random() * 6.28];

    // a point on the spiral; t = 0 is the start of the string (bottom), t = 1 its end (top)
    const pointAt = (t: number): Vector3 => {
      // windings drift up and down a little (zero at both ends so the string still starts and ends where configured)
      const edgeFade = Math.sin(t * Math.PI);
      const y = yStart + t * (yEnd - yStart) + heightWobble * edgeFade * Math.sin(t * turns * 2 * Math.PI * 0.8 + phases[0]);
      const angle = t * turns * Math.PI * 2;
      // the cable sags in and out of the surface; never below it, so it cannot sink into the foliage
      const drift = radiusWobble * (0.5 + 0.5 * Math.sin(t * 37 + phases[1]) * Math.sin(t * 11 + phases[2]));
      const radius = getSurfaceRadius(y) + config.cableRadius + drift;
      return new Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    };

    // Equal steps in t would NOT give equal gaps: the lower windings are wider, so they are longer.
    // So measure the path finely and place the bulbs by distance along its length.
    const samples = 2000;
    const path = Array.from({ length: samples + 1 }, (_, i) => pointAt(i / samples));
    const lengths = [0]; // lengths[i] = distance along the path up to sample i
    for (let i = 1; i < path.length; i++) lengths.push(lengths[i - 1] + path[i].distanceTo(path[i - 1]));
    const totalLength = lengths[samples];

    const color = new Color();
    const bulbs = Array.from({ length: count }, (_, i) => {
      // evenly spaced, then nudged by up to half a gap (jitter) so the gaps differ a bit
      const jitter = (random() - 0.5) * spacingJitter;
      const u = Math.min(1, Math.max(0, (i + jitter) / (count - 1)));
      const target = u * totalLength;
      // the first sample that reaches this distance (2000 samples are fine enough that no interpolation is needed)
      const sample = Math.max(0, lengths.findIndex((length) => length >= target));
      return {
        position: path[sample],
        scale: bulbScale[0] + random() * (bulbScale[1] - bulbScale[0]),
        color: color.set(colors[Math.floor(random() * colors.length)]).clone(),
      };
    });

    // the cable: a thin tube along every 10th path point, smoothed by a spline
    const curve = new CatmullRomCurve3(path.filter((_, i) => i % 10 === 0));
    const cableGeometry = new TubeGeometry(curve, 600, config.cableRadius, 5, false);

    return { bulbs, cableGeometry };
  }, [config, count]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new Object3D();
    bulbs.forEach((bulb, index) => {
      dummy.position.copy(bulb.position);
      dummy.scale.setScalar(bulb.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, bulb.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [bulbs]);

  return (
    <group>
      <mesh geometry={cableGeometry}>
        <meshStandardMaterial color={config.cableColor} roughness={0.8} />
      </mesh>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[bulbRadius, 8, 6]} />
        {/* basic material: not affected by scene lights, so the bulbs always look lit */}
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
