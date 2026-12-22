import { useMemo } from "react";
import backdrop from "./backdropConfig";
import createWindows from "./windowShader";

type FacadeProps = {
  x: number; // center along x
  width: number;
  height: number;
  color: string;
  baseY: number; // y of the road surface the building stands on
  frontZ: number; // z of the building's front face
  seed: number; // arranges the lit windows
};

export default function Facade({ x, width, height, color, baseY, frontZ, seed }: FacadeProps) {
  const addWindows = useMemo(() => createWindows({ width, height, seed }), [width, height, seed]);

  return (
    <mesh position={[x, baseY + height / 2, frontZ - backdrop.depth / 2]}>
      <boxGeometry args={[width, height, backdrop.depth]} />
      <meshStandardMaterial color={color} roughness={1} onBeforeCompile={addWindows} />
    </mesh>
  );
}
