import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import { MathUtils, PerspectiveCamera } from "three";
import sceneConfig from "./sceneConfig";

// On narrow (portrait) screens a fixed vertical field of view would cut off the column, so the camera
// opens its angle until enough is visible sideways. The camera itself does not move.
export default function ResponsiveFov() {
  const get = useThree((state) => state.get);
  const aspect = useThree((state) => state.size.width / state.size.height);

  useLayoutEffect(() => {
    const camera = get().camera as PerspectiveCamera;
    // tan(half horizontal angle) = tan(half vertical angle) * aspect
    const baseTan = Math.tan(MathUtils.degToRad(sceneConfig.fov / 2));
    const halfTan = Math.max(baseTan, sceneConfig.minHorizontalTan / aspect);
    camera.fov = MathUtils.radToDeg(2 * Math.atan(halfTan));
    camera.updateProjectionMatrix();
  }, [get, aspect]);

  return null;
}
