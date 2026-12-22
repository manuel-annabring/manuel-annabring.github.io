import { Color, Vector2, type WebGLProgramParametersWithUniforms } from "three";
import windows from "./windowConfig";

type FacadeSize = { width: number; height: number; seed: number };

// Returns an onBeforeCompile function that paints a window grid onto the front face of one facade box.
export default function createWindows({ width, height, seed }: FacadeSize) {
  // as many whole cells as fit; the leftover is split into equal margins left and right
  const columns = Math.floor(width / windows.cell.width);
  const rows = Math.floor((height - windows.firstFloorY - windows.topMargin) / windows.cell.height);
  const gridStart = new Vector2((width - columns * windows.cell.width) / 2, windows.firstFloorY);

  return (shader: WebGLProgramParametersWithUniforms) => {
    Object.assign(shader.uniforms, {
      uFacadeSize: { value: new Vector2(width, height) },
      uGridStart: { value: gridStart },
      uGridCount: { value: new Vector2(columns, rows) },
      uCell: { value: new Vector2(windows.cell.width, windows.cell.height) },
      uWindow: { value: new Vector2(windows.size.width, windows.size.height) },
      uSeed: { value: seed },
      uLitShare: { value: windows.litShare },
      uLitColor: { value: new Color(windows.litColor).multiplyScalar(windows.litStrength) },
      uDarkColor: { value: new Color(windows.darkColor) },
    });

    // vertex shader: position on the facade, measured from its lower left corner
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform vec2 uFacadeSize;
        varying vec2 vFacadePosition;
        varying float vIsFront;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vFacadePosition = position.xy + uFacadeSize * 0.5;
        vIsFront = step(0.5, normal.z); // only the side facing the street gets windows`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform vec2 uGridStart; // lower left corner of the window grid
        uniform vec2 uGridCount; // columns and rows
        uniform vec2 uCell; // size of one grid cell
        uniform vec2 uWindow; // size of the window inside its cell
        uniform float uSeed; // differs per building, so the lit windows do too
        uniform float uLitShare;
        uniform vec3 uLitColor;
        uniform vec3 uDarkColor;
        varying vec2 vFacadePosition;
        varying float vIsFront;`,
      )
      // emissivemap_fragment comes after the base color and before lighting: both can be changed here
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        vec2 grid = (vFacadePosition - uGridStart) / uCell;
        vec2 cellIndex = floor(grid);
        // distance from the cell's center in scene units
        vec2 fromCenter = abs(fract(grid) - 0.5) * uCell;
        // soft, one-pixel edges, so distant windows do not flicker
        vec2 edge = fwidth(vFacadePosition);
        vec2 inside = 1.0 - smoothstep(uWindow * 0.5 - edge, uWindow * 0.5 + edge, fromCenter);
        float inGrid = step(0.0, cellIndex.x) * step(cellIndex.x, uGridCount.x - 1.0)
          * step(0.0, cellIndex.y) * step(cellIndex.y, uGridCount.y - 1.0);
        float windowMask = inside.x * inside.y * inGrid * vIsFront;

        // a fixed random number per window decides whether the light is on
        float random = fract(sin(dot(cellIndex + uSeed, vec2(12.9898, 78.233))) * 43758.5453);
        float lit = step(random, uLitShare);

        diffuseColor.rgb = mix(diffuseColor.rgb, uDarkColor, windowMask);
        totalEmissiveRadiance += uLitColor * windowMask * lit;`,
      );
  };
}
