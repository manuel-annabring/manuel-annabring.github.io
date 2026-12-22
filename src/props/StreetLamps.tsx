import BlobShadow from "../scene/BlobShadow";
import shadow from "../scene/shadowConfig";
import street from "../street/streetConfig";
import useStreetLevels from "../street/useStreetLevels";
import StreetLamp from "./StreetLamp";
import streetLamp from "./streetLampConfig";

// only the lamps nearest to the column (at x = 0) get real lights; the others just have a glowing head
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
          <BlobShadow width={shadow.lampBase.size} />
          {litPositions.includes(x) && (
            // just below the lamp head
            <pointLight
              position={[0, poleHeight - headRadius * 2, -armLength]}
              color={light.color}
              intensity={light.intensity}
              distance={light.distance}
              decay={2}
            />
          )}
        </group>
      ))}
    </group>
  );
}
