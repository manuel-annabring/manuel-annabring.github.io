import { useMemo } from "react";
import { DataTexture, LinearFilter, RGBAFormat } from "three";
import streetLamp from "./streetLampConfig";

const SIZE = 64; // texture resolution; the gradient is soft, so it can be tiny

// A soft round spot on the ground that fakes the light of a distant lamp. Costs one flat, transparent mesh.
export default function LightPool() {
  const { color, radius, opacity } = streetLamp.pool;

  // alphaMap: white in the middle, fading to black at the rim (three.js reads the green channel)
  const gradient = useMemo(() => {
    const data = new Uint8Array(SIZE * SIZE * 4);
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const distance = Math.hypot(x + 0.5 - SIZE / 2, y + 0.5 - SIZE / 2) / (SIZE / 2);
        const strength = Math.max(0, 1 - distance) ** 2;
        data.fill(Math.round(strength * 255), (y * SIZE + x) * 4, (y * SIZE + x) * 4 + 4);
      }
    }
    const texture = new DataTexture(data, SIZE, SIZE, RGBAFormat);
    texture.magFilter = LinearFilter;
    texture.needsUpdate = true;
    return texture;
  }, []);

  return (
    <mesh rotation-x={-Math.PI / 2}>
      <circleGeometry args={[radius, 32]} />
      <meshBasicMaterial color={color} alphaMap={gradient} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
}
