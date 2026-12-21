// Shaders of the falling snow. Written as strings (GLSL) in their own module.

// Runs once per flake (per vertex). It decides where on the screen the point is and how big it is.
export const snowVertexShader = /* glsl */ `
  // aSize: random size factor of this flake (set once from JavaScript)
  attribute float aSize;

  // uSize: global size multiplier (leva slider)
  // uPixelRatio: device pixel ratio, so flakes look equally big on retina and normal screens
  uniform float uSize;
  uniform float uPixelRatio;

  void main() {
    // position from the geometry, moved into the camera's view (modelView) and then onto the screen (projection)
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewPosition;

    // point size in pixels; dividing by the distance to the camera makes far flakes smaller (perspective)
    gl_PointSize = aSize * uSize * uPixelRatio * (100.0 / -viewPosition.z);
  }
`;

// Runs once per pixel of every flake. It paints the round, soft shape.
export const snowFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    // gl_PointCoord is the position inside the point's square, 0..1 in both directions; (0.5, 0.5) is the middle
    float distanceToCenter = length(gl_PointCoord - 0.5);

    // opaque in the middle, fading to transparent at the edge of the circle (radius 0.5): a soft round flake
    float alpha = smoothstep(0.5, 0.1, distanceToCenter) * uOpacity;

    gl_FragColor = vec4(uColor, alpha);
  }
`;
