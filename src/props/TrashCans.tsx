import BlobShadow from "../scene/BlobShadow";
import shadow from "../scene/shadowConfig";
import street from "../street/streetConfig";
import useStreetLevels from "../street/useStreetLevels";
import TrashCan from "./TrashCan";
import trashCan from "./trashCanConfig";

// Places the trash cans on the sidewalk, near the curb.
export default function TrashCans() {
  const { curbEdgeZ, sidewalkTopY } = useStreetLevels();
  const z = curbEdgeZ + street.curb.width + trashCan.distanceFromCurb;

  return (
    <group>
      {trashCan.positionsX.map((x) => (
        <group key={x} position={[x, sidewalkTopY, z]}>
          <TrashCan />
          <BlobShadow width={shadow.trashCan.size} />
        </group>
      ))}
    </group>
  );
}
