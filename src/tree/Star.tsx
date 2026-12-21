import { useMemo } from "react";
import { ExtrudeGeometry, Shape } from "three";
import tree from "./treeConfig";

// The star on top of the tree: a five-pointed star outline, extruded into a thick flat shape.
// The origin is the tip of the tree; without rotation the star faces +z (toward the street side).
export default function Star() {
  const { outerRadius, innerRadius, thickness, color, rotationDegrees, sinkFactor } = tree.star;

  const geometry = useMemo(() => {
    // walk around the star alternating between outer and inner points (10 corners), starting with a point straight up
    const shape = new Shape();
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = Math.PI / 2 + (i * Math.PI) / 5;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const extruded = new ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: true,
      bevelThickness: thickness * 0.3,
      bevelSize: outerRadius * 0.06,
      bevelSegments: 1,
    });
    extruded.translate(0, 0, -thickness / 2); // center it on the tree axis
    return extruded;
  }, [outerRadius, innerRadius, thickness]);

  // the star's center sits a little above the tip, so its lower points stick into the cone instead of floating above it;
  // it turns around the vertical axis (a point stays up); a positive angle is clockwise seen from above, and three.js
  // rotates counter-clockwise for positive angles, hence the minus
  return (
    <mesh geometry={geometry} position-y={outerRadius * sinkFactor} rotation-y={-(rotationDegrees * Math.PI) / 180}>
      {/* basic material: not affected by scene lights, so the star always looks lit */}
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}
