// Vertex shader of the falling snow. Runs once per flake (per vertex):
// it decides where on the screen the point is and how big it is.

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
