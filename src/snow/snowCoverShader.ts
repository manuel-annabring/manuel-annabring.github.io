import { Color, type WebGLProgramParametersWithUniforms } from "three";
import snowCover from "./snowCoverConfig";

// Shared by all snowy materials, so changing a value here updates every surface at once.
export const snowCoverUniforms = {
  uSnowColor: { value: new Color(snowCover.color) },
  uSnowMinUp: { value: snowCover.minUp },
  uSnowFullUp: { value: snowCover.fullUp },
  uSnowCoverage: { value: snowCover.coverage },
  uSnowPatchScale: { value: snowCover.patchScale },
  uSnowEdgeSoftness: { value: snowCover.edgeSoftness },
};

// Value noise: a random number per grid cell corner, smoothly blended in between (result 0..1).
const noiseFunctions = `
  float snowHash(vec2 cell) {
    return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
  }

  float snowNoise(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f); // smooth the blend, so the grid is not visible
    return mix(
      mix(snowHash(cell), snowHash(cell + vec2(1.0, 0.0)), f.x),
      mix(snowHash(cell + vec2(0.0, 1.0)), snowHash(cell + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
`;

// Values a single material can set differently from the shared ones.
export type SnowCoverOverrides = { minUp?: number; fullUp?: number; coverage?: number; patchScale?: number };

// Adds the snow cover to a MeshStandardMaterial: three.js hands us its shader source as text
// right before compiling, and we insert a few lines. Lighting and shadows stay untouched.
function addSnowCover(shader: WebGLProgramParametersWithUniforms, { minUp, fullUp, coverage, patchScale }: SnowCoverOverrides) {
  Object.assign(shader.uniforms, snowCoverUniforms);
  // an override gets its own uniform, everything else stays shared
  if (minUp !== undefined) shader.uniforms.uSnowMinUp = { value: minUp };
  if (fullUp !== undefined) shader.uniforms.uSnowFullUp = { value: fullUp };
  if (coverage !== undefined) shader.uniforms.uSnowCoverage = { value: coverage };
  if (patchScale !== undefined) shader.uniforms.uSnowPatchScale = { value: patchScale };

  // vertex shader: pass the surface normal and position in world space on to the fragment shader
  shader.vertexShader = shader.vertexShader
    .replace(
      "#include <common>",
      `#include <common>
      varying vec3 vSnowNormal;
      varying vec3 vSnowPosition;`,
    )
    .replace(
      "#include <beginnormal_vertex>",
      `#include <beginnormal_vertex>
      // objectNormal is in the mesh's own space; modelMatrix rotates it into the world
      vSnowNormal = normalize(mat3(modelMatrix) * objectNormal);`,
    )
    .replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      vSnowPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
    );

  // fragment shader: whiten the base color before three.js applies light and shadow to it
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <common>",
      `#include <common>
      uniform vec3 uSnowColor; // color of the snow
      uniform float uSnowMinUp; // normal.y where snow starts
      uniform float uSnowFullUp; // normal.y of full coverage
      uniform float uSnowCoverage; // share of a flat surface that is covered
      uniform float uSnowPatchScale; // noise cells per scene unit
      uniform float uSnowEdgeSoftness; // width of the patch edges
      varying vec3 vSnowNormal;
      varying vec3 vSnowPosition;
      ${noiseFunctions}`,
    )
    .replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      // normal.y says how much the surface faces the sky; smoothstep turns that into 0..1
      float snowUp = smoothstep(uSnowMinUp, uSnowFullUp, normalize(vSnowNormal).y);

      // two layers of noise on the ground plane: large patches plus finer, frayed edges
      vec2 snowUv = vSnowPosition.xz * uSnowPatchScale;
      float patchNoise = 0.7 * snowNoise(snowUv) + 0.3 * snowNoise(snowUv * 4.0);

      // snow where the noise is below the threshold; the threshold leaves room for the soft edge
      float threshold = mix(-uSnowEdgeSoftness, 1.0 + uSnowEdgeSoftness, uSnowCoverage);
      float patches = 1.0 - smoothstep(threshold - uSnowEdgeSoftness, threshold + uSnowEdgeSoftness, patchNoise);

      diffuseColor.rgb = mix(diffuseColor.rgb, uSnowColor, snowUp * patches);`,
    );
}

// Returns the onBeforeCompile function for one material.
export default function createSnowCover(overrides: SnowCoverOverrides = {}) {
  return (shader: WebGLProgramParametersWithUniforms) => addSnowCover(shader, overrides);
}
