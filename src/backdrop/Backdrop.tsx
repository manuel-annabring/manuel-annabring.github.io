import useStreetLevels from "../street/useStreetLevels";
import backdrop from "./backdropConfig";
import Facade from "./Facade";

export default function Backdrop() {
  const { roadTopY, roadEndZ } = useStreetLevels();
  const frontZ = roadEndZ - backdrop.distanceFromRoad;

  // place the buildings next to each other, centered around x = 0
  const totalWidth = backdrop.facades.reduce((sum, facade) => sum + facade.width, 0);

  return (
    <group>
      {backdrop.facades.map((facade, index) => {
        // left edge = start of the row + widths of all buildings before this one
        const widthBefore = backdrop.facades.slice(0, index).reduce((sum, f) => sum + f.width, 0);
        const x = -totalWidth / 2 + widthBefore + facade.width / 2;
        return <Facade key={index} x={x} {...facade} baseY={roadTopY} frontZ={frontZ} seed={index * 7.31} />;
      })}
    </group>
  );
}
