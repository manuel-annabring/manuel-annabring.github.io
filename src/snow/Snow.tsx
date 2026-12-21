import { useThree } from "@react-three/fiber";
import { useControls } from "leva";
import { useMemo } from "react";
import { BufferGeometry, Color, Float32BufferAttribute } from "three";
import useStreetLevels from "../street/useStreetLevels";
import { createRandom } from "../utils/random";
import snow from "./snowConfig";
import snowFragmentShader from "./snow.frag?raw";
import snowVertexShader from "./snow.vert?raw";

// The snow: one Points object. Every flake is a vertex with a random position and size; the shaders draw them.
export default function Snow() {
  const { roadTopY } = useStreetLevels();
  const pixelRatio = useThree((state) => state.viewport.dpr);
  const { size } = useControls("Snow", { size: { value: 1, min: 0.2, max: 4, step: 0.1 } });

  const geometry = useMemo(() => {
    const random = createRandom(snow.seed);
    const positions = new Float32Array(snow.count * 3);
    const sizes = new Float32Array(snow.count);
    for (let i = 0; i < snow.count; i++) {
      positions[i * 3] = (random() - 0.5) * snow.area.width;
      positions[i * 3 + 1] = roadTopY + random() * snow.area.height; // from the road surface upward
      positions[i * 3 + 2] = snow.centerZ + (random() - 0.5) * snow.area.depth;
      sizes[i] = snow.size.min + random() * (snow.size.max - snow.size.min);
    }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    bufferGeometry.setAttribute("aSize", new Float32BufferAttribute(sizes, 1));
    return bufferGeometry;
  }, [roadTopY]);

  const uniforms = useMemo(
    () => ({
      uSize: { value: 1 },
      uPixelRatio: { value: 1 },
      uColor: { value: new Color(snow.color) },
      uOpacity: { value: snow.opacity },
    }),
    [],
  );

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        vertexShader={snowVertexShader}
        fragmentShader={snowFragmentShader}
        uniforms={uniforms}
        uniforms-uSize-value={size}
        uniforms-uPixelRatio-value={pixelRatio}
        transparent
        depthWrite={false}
      />
    </points>
  );
}
