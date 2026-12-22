import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import useStreetLevels from "../street/useStreetLevels";
import Pedestrian from "./Pedestrian";
import pedestrian from "./pedestrianConfig";

// Moves the pedestrians along the sidewalk. For now: one figure walking toward +x.
export default function Pedestrians() {
  const { sidewalkTopY } = useStreetLevels();
  const walkerRef = useRef<Group>(null);
  const { z, startX, range, speed } = pedestrian.walk;

  useFrame((state) => {
    if (!walkerRef.current) return;
    // distance walked since the start, wrapped into -range..range
    const walked = startX + range + state.clock.elapsedTime * speed;
    walkerRef.current.position.x = (walked % (2 * range)) - range;
  });

  return (
    // rotation: the figure faces +z by itself, a quarter turn makes it face +x (the walking direction)
    <group ref={walkerRef} position={[startX, sidewalkTopY, z]} rotation-y={Math.PI / 2}>
      <Pedestrian speed={speed} />
    </group>
  );
}
