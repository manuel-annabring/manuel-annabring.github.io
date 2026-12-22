import { useFrame } from "@react-three/fiber";
import { useControls } from "../utils/debugControls";
import { useRef } from "react";
import type { Fog } from "three";
import atmosphere from "./atmosphereConfig";
import useContentScale from "./useContentScale";

// The background color and a fog of the same color.
export default function Atmosphere() {
  const fogRef = useRef<Fog>(null);
  const contentScale = useContentScale();
  const { color, fogStart, fogEnd } = useControls("Atmosphere", {
    color: atmosphere.color,
    fogStart: { value: atmosphere.fogStart, min: 0, max: 20, step: 0.5 },
    fogEnd: { value: atmosphere.fogEnd, min: 1, max: 60, step: 0.5 },
  });

  // three.js measures fog from the camera, so near and far move along with it
  useFrame((state) => {
    if (!fogRef.current) return;
    const columnDistance = state.camera.position.length(); // the column is at the origin
    // on narrow screens the content is scaled down, and the fog with it
    fogRef.current.near = columnDistance + fogStart * contentScale;
    fogRef.current.far = columnDistance + fogEnd * contentScale;
  });

  return (
    <>
      <color args={[color]} attach="background" />
      <fog ref={fogRef} args={[color, 10, 30]} attach="fog" />
    </>
  );
}
