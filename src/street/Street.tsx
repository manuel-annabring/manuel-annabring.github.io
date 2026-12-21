import CenterLine from "./CenterLine";
import Curb from "./Curb";
import Road from "./Road";
import Sidewalk from "./Sidewalk";
import useStreetLevels from "./useStreetLevels";

export default function Street() {
  const { curbEdgeZ, sidewalkTopY, roadTopY } = useStreetLevels();

  return (
    <group>
      <Sidewalk topY={sidewalkTopY} curbEdgeZ={curbEdgeZ} />
      <Curb topY={sidewalkTopY} curbEdgeZ={curbEdgeZ} />
      <Road topY={roadTopY} curbEdgeZ={curbEdgeZ} />
      <CenterLine topY={roadTopY} curbEdgeZ={curbEdgeZ} />
    </group>
  );
}
