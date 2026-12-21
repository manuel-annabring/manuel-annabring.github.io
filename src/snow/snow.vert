// Vertex shader of the falling snow. Runs once per flake (per vertex):
// it decides where on the screen the point is and how big it is.

// aSize: random size factor of this flake (set once from JavaScript)
// aSpeed: random fall speed of this flake, in scene units per second
// aPhase: random start angle of this flake's swaying, so the flakes do not all sway in step
attribute float aSize;
attribute float aSpeed;
attribute float aPhase;

// uSize: global size multiplier (leva slider)
// uPixelRatio: device pixel ratio, so flakes look equally big on retina and normal screens
uniform float uSize;
uniform float uPixelRatio;

// uTime: seconds since the start, updated every frame from JavaScript
// uBaseY / uHeight: bottom and height of the box the flakes live in
uniform float uTime;
uniform float uBaseY;
uniform float uHeight;

// uWidth: width of the box (x direction), used to wrap the sideways drift around
// uDrift: constant sideways speed, in units per second
// uSwayAmount: how far a flake swings left and right, in units
// uSwaySpeed: how fast it swings, in radians per second
uniform float uWidth;
uniform float uDrift;
uniform float uSwayAmount;
uniform float uSwaySpeed;

void main() {
  // every flake sinks with its own speed. mod() wraps the height around the box: a flake that falls out
  // at the bottom comes back in at the top, so the snow never runs out. All of it is computed here on the
  // GPU from the time alone, nothing is updated per flake from JavaScript.
  vec3 flakePosition = position;
  float fallen = aSpeed * uTime;
  flakePosition.y = uBaseY + mod(position.y - uBaseY - fallen, uHeight);

  // slow sideways drift: move along x with a constant speed and wrap around the box (centered at x = 0), like the fall
  flakePosition.x = -uWidth * 0.5 + mod(position.x + uWidth * 0.5 + uDrift * uTime, uWidth);

  // gentle swaying: a sine wave of the time, shifted by the flake's own phase. x and z use different speeds
  // so that the flakes do not just swing along a line but wander in small loops
  float swayAngle = uTime * uSwaySpeed + aPhase;
  flakePosition.x += sin(swayAngle) * uSwayAmount;
  flakePosition.z += cos(swayAngle * 0.7 + aPhase) * uSwayAmount * 0.6;

  // position moved into the camera's view (modelView) and then onto the screen (projection)
  vec4 viewPosition = modelViewMatrix * vec4(flakePosition, 1.0);
  gl_Position = projectionMatrix * viewPosition;

  // point size in pixels; dividing by the distance to the camera makes far flakes smaller (perspective)
  gl_PointSize = aSize * uSize * uPixelRatio * (100.0 / -viewPosition.z);
}
