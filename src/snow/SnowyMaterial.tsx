import type { ThreeElements } from "@react-three/fiber";
import { useControls } from "../utils/debugControls";
import { useEffect, useMemo } from "react";
import snowCover from "./snowCoverConfig";
import createSnowCover, { snowCoverUniforms, type SnowCoverOverrides } from "./snowCoverShader";

type SnowyMaterialProps = ThreeElements["meshStandardMaterial"] & { snow?: SnowCoverOverrides };

// A meshStandardMaterial with snow on its upward-facing sides. Takes the same props,
// plus `snow` to change the snow values for this material only.
export default function SnowyMaterial({ snow, ...props }: SnowyMaterialProps) {
  const addSnow = useMemo(() => createSnowCover(snow), [snow]);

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

  return <meshStandardMaterial {...props} onBeforeCompile={addSnow} />;
}
