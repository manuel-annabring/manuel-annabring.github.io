import { Canvas } from "@react-three/fiber";
import AccessibleLinks from "./content/AccessibleLinks";
import Experience from "./Experience";
import sceneConfig from "./scene/sceneConfig";
import DebugPanel from "./utils/DebugPanel";

export default function App() {
  return (
    <>
      <Canvas
        className="r3f"
        camera={{
          fov: sceneConfig.fov,
          position: sceneConfig.cameraStartPosition,
        }}
      >
        <Experience />
      </Canvas>
      <DebugPanel />
      <AccessibleLinks />
    </>
  );
}
