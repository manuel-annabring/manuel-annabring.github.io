import { useLayoutEffect, useMemo, useRef } from "react";
import { InstancedMesh, Object3D } from "three";
import tree from "./treeConfig";
import { getSurfaceRadius } from "./treeTiers";

// The string of lights: small warm bulbs along a spiral that winds from the bottom to the top of the tree.
// All bulbs are one InstancedMesh (one draw call).
export default function StringLights() {
  const meshRef = useRef<InstancedMesh>(null);
  const { count, turns, bulbRadius, color, startHeight, endMargin } = tree.stringLights;

  const positions = useMemo(() => {
    const yStart = startHeight;
    const yEnd = tree.height - endMargin;

    // a point on the spiral; t = 0 is the start of the string (bottom), t = 1 its end (top)
    const pointAt = (t: number): [number, number, number] => {
      const y = yStart + t * (yEnd - yStart);
      const angle = t * turns * Math.PI * 2;
      // follow the foliage surface at this height, with the bulb sitting just on top of it
      const radius = getSurfaceRadius(y) + bulbRadius * 0.5;
      return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
    };

    // Equal steps in t would NOT give equal gaps: the lower windings are wider, so they are longer.
    // So measure the spiral finely, then place the bulbs at equal distances along its length.
    const samples = 2000;
    const path = Array.from({ length: samples + 1 }, (_, i) => pointAt(i / samples));
    const lengths = [0]; // lengths[i] = distance along the path up to sample i
    for (let i = 1; i < path.length; i++) {
      lengths.push(lengths[i - 1] + Math.hypot(...path[i].map((v, axis) => v - path[i - 1][axis])));
    }
    const totalLength = lengths[samples];

    let sample = 0;
    return Array.from({ length: count }, (_, i) => {
      const target = (i / (count - 1)) * totalLength;
      while (sample < samples - 1 && lengths[sample + 1] < target) sample++;
      return path[sample]; // 2000 samples are fine enough that no interpolation is needed
    });
  }, [count, turns, bulbRadius, startHeight, endMargin]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new Object3D();
    positions.forEach((position, index) => {
      dummy.position.set(...position);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[bulbRadius, 8, 6]} />
      {/* basic material: not affected by scene lights, so the bulbs always look lit */}
      <meshBasicMaterial color={color} toneMapped={false} />
    </instancedMesh>
  );
}
