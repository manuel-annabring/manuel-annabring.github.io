import { Environment } from "@react-three/drei";
import { useControls } from "../utils/debugControls";
import light from "./lightConfig";

export default function Lights() {
  const { environmentIntensity } = useControls("Environment", {
    environmentIntensity: { value: light.environmentIntensity, min: 0, max: 5, step: 0.1 },
  });

  const { color, position, intensity } = useControls("Directional light", {
    color: light.moon.color,
    position: { value: light.moon.position },
    intensity: { value: light.moon.intensity, min: 0, max: 10, step: 0.1 },
  });

  return (
    <>
      <Environment files="/environments/potsdamer_platz_256.hdr" environmentIntensity={environmentIntensity} />
      <directionalLight color={color} position={position} intensity={intensity} />
    </>
  );
}
