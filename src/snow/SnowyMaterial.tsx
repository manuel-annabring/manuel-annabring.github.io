import type { ThreeElements } from "@react-three/fiber";
import addSnowCover from "./snowCoverShader";

// A meshStandardMaterial with snow on its upward-facing sides. Takes the same props.
export default function SnowyMaterial(props: ThreeElements["meshStandardMaterial"]) {
  return <meshStandardMaterial {...props} onBeforeCompile={addSnowCover} />;
}
