import street from "../street/streetConfig";
import useStreetLevels from "../street/useStreetLevels";
import LightPool from "./LightPool";
import StreetLamp from "./StreetLamp";
import streetLamp from "./streetLampConfig";

// the lamps nearest to the column (at x = 0) get real lights, the rest a painted light pool
const litPositions = [...streetLamp.positionsX].sort((a, b) => Math.abs(a) - Math.abs(b)).slice(0, streetLamp.realLights);

// Places the lamps along the curb, standing on the sidewalk.
export default function StreetLamps() {
  const { curbEdgeZ, sidewalkTopY } = useStreetLevels();
  // the pole stands behind the curb stone, on the sidewalk
  const z = curbEdgeZ + street.curb.width + streetLamp.distanceFromCurb;
  const { poleHeight, headRadius, armLength, light } = streetLamp;

  return (
    <group>
      {streetLamp.positionsX.map((x) => (
        <group key={x} position={[x, sidewalkTopY, z]}>
          <StreetLamp />
          {litPositions.includes(x) ? (
            // just below the lamp head
            <pointLight
              position={[0, poleHeight - headRadius * 2, -armLength]}
              color={light.color}
              intensity={light.intensity}
              distance={light.distance}
              decay={2}
            />
          ) : (
            <group position={[0, 0.01, -armLength]}>
              <LightPool />
            </group>
          )}
        </group>
      ))}
    </group>
  );
}
