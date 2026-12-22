import useStreetLevels from "../street/useStreetLevels";
import Pedestrian from "./Pedestrian";
import pedestrian from "./pedestrianConfig";

// Places the pedestrians on the sidewalk. For now: one figure standing and looking at the column.
export default function Pedestrians() {
  const { sidewalkTopY } = useStreetLevels();
  const { x, z } = pedestrian.position;

  return (
    <group position={[x, sidewalkTopY, z]} rotation-y={Math.atan2(-x, -z)}>
      <Pedestrian />
    </group>
  );
}
