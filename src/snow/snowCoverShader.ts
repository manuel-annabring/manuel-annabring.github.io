import { Color, type WebGLProgramParametersWithUniforms } from "three";
import snowCover from "./snowCoverConfig";

// Adds the snow cover to a MeshStandardMaterial: three.js hands us its shader source as text
// right before compiling, and we insert a few lines. Lighting and shadows stay untouched.
export default function addSnowCover(shader: WebGLProgramParametersWithUniforms) {
  shader.uniforms.uSnowColor = { value: new Color(snowCover.color) };
  shader.uniforms.uSnowMinUp = { value: snowCover.minUp };
  shader.uniforms.uSnowFullUp = { value: snowCover.fullUp };

  // vertex shader: pass the surface normal in world space on to the fragment shader
  shader.vertexShader = shader.vertexShader
    .replace(
      "#include <common>",
      `#include <common>
      varying vec3 vSnowNormal;`,
    )
    .replace(
      "#include <beginnormal_vertex>",
      `#include <beginnormal_vertex>
      // objectNormal is in the mesh's own space; modelMatrix rotates it into the world
      vSnowNormal = normalize(mat3(modelMatrix) * objectNormal);`,
    );

  // fragment shader: whiten the base color before three.js applies light and shadow to it
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <common>",
      `#include <common>
      uniform vec3 uSnowColor; // color of the snow
      uniform float uSnowMinUp; // normal.y where snow starts
      uniform float uSnowFullUp; // normal.y of full coverage
      varying vec3 vSnowNormal;`,
    )
    .replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      // normal.y says how much the surface faces the sky; smoothstep turns that into 0..1
      float snowAmount = smoothstep(uSnowMinUp, uSnowFullUp, normalize(vSnowNormal).y);
      diffuseColor.rgb = mix(diffuseColor.rgb, uSnowColor, snowAmount);`,
    );
}
