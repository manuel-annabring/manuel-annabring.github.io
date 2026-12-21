import street from "../street/streetConfig";
import useStreetLevels from "../street/useStreetLevels";
import Baubles from "./Baubles";
import Tree from "./Tree";
import tree from "./treeConfig";

// Places the Christmas tree on the sidewalk, near the curb.
export default function ChristmasTree() {
  const { curbEdgeZ, sidewalkTopY } = useStreetLevels();
  const z = curbEdgeZ + street.curb.width + tree.distanceFromCurb;

  return (
    <group position={[tree.positionX, sidewalkTopY, z]}>
      <Tree />
      <Baubles />
    </group>
  );
}
