import street from "../street/streetConfig";
import useStreetLevels from "../street/useStreetLevels";
import StreetLamp from "./StreetLamp";
import streetLamp from "./streetLampConfig";

// Places the lamps along the curb, standing on the sidewalk.
export default function StreetLamps() {
  const { curbEdgeZ, sidewalkTopY } = useStreetLevels();
  // the pole stands behind the curb stone, on the sidewalk
  const z = curbEdgeZ + street.curb.width + streetLamp.distanceFromCurb;

  return (
    <group>
      {streetLamp.positionsX.map((x) => (
        <group key={x} position={[x, sidewalkTopY, z]}>
          <StreetLamp />
        </group>
      ))}
    </group>
  );
}
