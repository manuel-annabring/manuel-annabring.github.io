import BlobShadow from "../scene/BlobShadow";
import shadow from "../scene/shadowConfig";
import street from "../street/streetConfig";
import useStreetLevels from "../street/useStreetLevels";
import Baubles from "./Baubles";
import Star from "./Star";
import StringLights from "./StringLights";
import Tree from "./Tree";
import tree from "./treeConfig";

// Places the Christmas tree on the sidewalk, near the curb.
export default function ChristmasTree() {
  const { curbEdgeZ, sidewalkTopY } = useStreetLevels();
  const z = curbEdgeZ + street.curb.width + tree.distanceFromCurb;

  return (
    <group position={[tree.positionX, sidewalkTopY, z]}>
      <Tree />
      <BlobShadow width={shadow.tree.size} />
      <Baubles />
      <StringLights />
      <group position-y={tree.height}>
        <Star />
      </group>
      {/* a weak warm light next to the tree: the lit string of lights gives off a little glow */}
      <pointLight position={tree.light.position} color={tree.light.color} intensity={tree.light.intensity} distance={tree.light.distance} decay={2} />
    </group>
  );
}
