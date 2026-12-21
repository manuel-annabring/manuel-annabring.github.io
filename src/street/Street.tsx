import useColumn from "../column/useColumn";
import CenterLine from "./CenterLine";
import Curb from "./Curb";
import Road from "./Road";
import Sidewalk from "./Sidewalk";
import street from "./streetConfig";

export default function Street() {
  const { bottomY, base } = useColumn();

  // z of the curb's outer edge (road side), measured from the column axis
  const curbEdgeZ = -(base.radius + street.curb.offsetFromColumn);
  const sidewalkTopY = bottomY - street.groundGap;
  const roadTopY = sidewalkTopY - street.curb.height;

  return (
    <group>
      <Sidewalk topY={sidewalkTopY} curbEdgeZ={curbEdgeZ} />
      <Curb topY={sidewalkTopY} curbEdgeZ={curbEdgeZ} />
      <Road topY={roadTopY} curbEdgeZ={curbEdgeZ} />
      <CenterLine topY={roadTopY} curbEdgeZ={curbEdgeZ} />
    </group>
  );
}
