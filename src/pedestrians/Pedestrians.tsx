import useStreetLevels from "../street/useStreetLevels";
import pedestrian from "./pedestrianConfig";
import Walker from "./Walker";

// Places all pedestrians on the sidewalk.
export default function Pedestrians() {
  const { sidewalkTopY } = useStreetLevels();

  return (
    <group>
      {pedestrian.walkers.map((walker, i) => (
        <Walker key={i} walker={walker} groundY={sidewalkTopY} />
      ))}
    </group>
  );
}
