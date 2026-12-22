import { DataTexture, LinearFilter, RGBAFormat } from "three";

const SIZE = 64; // the gradient is soft, so the texture can be tiny

// alphaMap: white in the middle, fading to black at the rim. Created once, shared by all shadows.
function createShadowTexture() {
  const data = new Uint8Array(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const distance = Math.hypot(x + 0.5 - SIZE / 2, y + 0.5 - SIZE / 2) / (SIZE / 2);
      const strength = Math.max(0, 1 - distance) ** 1.3;
      data.fill(Math.round(strength * 255), (y * SIZE + x) * 4, (y * SIZE + x + 1) * 4);
    }
  }
  const texture = new DataTexture(data, SIZE, SIZE, RGBAFormat);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const shadowTexture = createShadowTexture();

export default shadowTexture;
