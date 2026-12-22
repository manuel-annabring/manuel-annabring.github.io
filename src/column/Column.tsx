import BlobShadow from "../scene/BlobShadow";
import shadow from "../scene/shadowConfig";
import ColumnBase from "./ColumnBase";
import ColumnBody from "./ColumnBody";
import ColumnCap from "./ColumnCap";
import useColumn from "./useColumn";

export default function Column() {
  const { bottomY } = useColumn();

  return (
    <group>
      <ColumnCap />
      <ColumnBody />
      <ColumnBase />
      <group position-y={bottomY}>
        <BlobShadow width={shadow.column.size} />
      </group>
    </group>
  );
}
