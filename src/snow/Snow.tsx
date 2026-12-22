import { useFrame, useThree } from "@react-three/fiber";
import { useControls } from "../utils/debugControls";
import { useMemo, useRef } from "react";
import { BufferGeometry, Color, Float32BufferAttribute, ShaderMaterial } from "three";
import useStreetLevels from "../street/useStreetLevels";
import { createRandom } from "../utils/random";
import snow from "./snowConfig";
import snowFragmentShader from "./snow.frag?raw";
import snowVertexShader from "./snow.vert?raw";

// The snow: one Points object. Every flake is a vertex with a random position and size; the shaders draw them.
export default function Snow() {
  const { roadTopY } = useStreetLevels();
  const materialRef = useRef<ShaderMaterial>(null);
  const pixelRatio = useThree((state) => state.viewport.dpr);
  const { size } = useControls("Snow", { size: { value: 1, min: 0.2, max: 4, step: 0.1 } });

  const geometry = useMemo(() => {
    const random = createRandom(snow.seed);
    const positions = new Float32Array(snow.count * 3);
    const sizes = new Float32Array(snow.count);
    const speeds = new Float32Array(snow.count);
    const phases = new Float32Array(snow.count);
    for (let i = 0; i < snow.count; i++) {
      positions[i * 3] = (random() - 0.5) * snow.area.width;
      positions[i * 3 + 1] = roadTopY + random() * snow.area.height; // from the road surface upward
      positions[i * 3 + 2] = snow.centerZ + (random() - 0.5) * snow.area.depth;
      sizes[i] = snow.size.min + random() * (snow.size.max - snow.size.min);
      speeds[i] = snow.speed.min + random() * (snow.speed.max - snow.speed.min);
      phases[i] = random() * Math.PI * 2;
    }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    bufferGeometry.setAttribute("aSize", new Float32BufferAttribute(sizes, 1));
    bufferGeometry.setAttribute("aSpeed", new Float32BufferAttribute(speeds, 1));
    bufferGeometry.setAttribute("aPhase", new Float32BufferAttribute(phases, 1));
    return bufferGeometry;
  }, [roadTopY]);

  const uniforms = useMemo(
    () => ({
      uSize: { value: 1 },
      uPixelRatio: { value: 1 },
      uColor: { value: new Color(snow.color) },
      uOpacity: { value: snow.opacity },
      uTime: { value: 0 },
      uBaseY: { value: roadTopY },
      uHeight: { value: snow.area.height },
      uWidth: { value: snow.area.width },
      uDrift: { value: snow.drift },
      uSwayAmount: { value: snow.sway.amount },
      uSwaySpeed: { value: snow.sway.speed },
      uFadeBottom: { value: snow.fade.bottom },
      uFadeTop: { value: snow.fade.top },
      uNearStart: { value: snow.nearFade.start },
      uNearEnd: { value: snow.nearFade.end },
    }),
    [roadTopY],
  );

  // the only thing that changes per frame: the time (one number for all flakes)
  useFrame((state) => {
    if (materialRef.current) materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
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
