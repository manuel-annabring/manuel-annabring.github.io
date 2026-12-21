// Vertex shader of the falling snow. Runs once per flake (per vertex):
// it decides where on the screen the point is and how big it is.

// aSize: random size factor of this flake (set once from JavaScript)
// aSpeed: random fall speed of this flake, in scene units per second
attribute float aSize;
attribute float aSpeed;

// uSize: global size multiplier (leva slider)
// uPixelRatio: device pixel ratio, so flakes look equally big on retina and normal screens
uniform float uSize;
uniform float uPixelRatio;

// uTime: seconds since the start, updated every frame from JavaScript
// uBaseY / uHeight: bottom and height of the box the flakes live in
uniform float uTime;
uniform float uBaseY;
uniform float uHeight;

void main() {
  // every flake sinks with its own speed. mod() wraps the height around the box: a flake that falls out
  // at the bottom comes back in at the top, so the snow never runs out. All of it is computed here on the
  // GPU from the time alone, nothing is updated per flake from JavaScript.
  vec3 flakePosition = position;
  float fallen = aSpeed * uTime;
  flakePosition.y = uBaseY + mod(position.y - uBaseY - fallen, uHeight);

  // position moved into the camera's view (modelView) and then onto the screen (projection)
  vec4 viewPosition = modelViewMatrix * vec4(flakePosition, 1.0);
  gl_Position = projectionMatrix * viewPosition;

  // point size in pixels; dividing by the distance to the camera makes far flakes smaller (perspective)
  gl_PointSize = aSize * uSize * uPixelRatio * (100.0 / -viewPosition.z);
}
