import type { ThreeElements } from "@react-three/fiber";
import { useControls } from "leva";
import { useEffect } from "react";
import snowCover from "./snowCoverConfig";
import addSnowCover, { snowCoverUniforms } from "./snowCoverShader";

// A meshStandardMaterial with snow on its upward-facing sides. Takes the same props.
export default function SnowyMaterial(props: ThreeElements["meshStandardMaterial"]) {
  const { coverage, patchScale, edgeSoftness } = useControls("Snow cover", {
    coverage: { value: snowCover.coverage, min: 0, max: 1, step: 0.01 },
    patchScale: { value: snowCover.patchScale, min: 0.1, max: 4, step: 0.1 },
    edgeSoftness: { value: snowCover.edgeSoftness, min: 0.01, max: 0.4, step: 0.01 },
  });

  useEffect(() => {
    snowCoverUniforms.uSnowCoverage.value = coverage;
    snowCoverUniforms.uSnowPatchScale.value = patchScale;
    snowCoverUniforms.uSnowEdgeSoftness.value = edgeSoftness;
  }, [coverage, patchScale, edgeSoftness]);

  return <meshStandardMaterial {...props} onBeforeCompile={addSnowCover} />;
}
