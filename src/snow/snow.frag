// Fragment shader of the falling snow. Runs once per pixel of every flake:
// it paints the round, soft shape.

uniform vec3 uColor;
uniform float uOpacity;

// vAlpha: visibility of this flake from the vertex shader (fades at the box edges and near the camera)
varying float vAlpha;

void main() {
  // gl_PointCoord is the position inside the point's square, 0..1 in both directions; (0.5, 0.5) is the middle
  float distanceToCenter = length(gl_PointCoord - 0.5);

  // opaque in the middle, fading to transparent at the edge of the circle (radius 0.5): a soft round flake
  float alpha = smoothstep(0.5, 0.1, distanceToCenter) * uOpacity * vAlpha;

  gl_FragColor = vec4(uColor, alpha);
}
