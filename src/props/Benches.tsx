import street from "../street/streetConfig";
import useStreetLevels from "../street/useStreetLevels";
import Bench from "./Bench";
import bench from "./benchConfig";

// Places the benches on the sidewalk, near the curb.
export default function Benches() {
  const { curbEdgeZ, sidewalkTopY } = useStreetLevels();
  const z = curbEdgeZ + street.curb.width + bench.distanceFromCurb;

  return (
    <group>
      {bench.positionsX.map((x) => (
        <group key={x} position={[x, sidewalkTopY, z]}>
          <Bench />
        </group>
      ))}
    </group>
  );
}
