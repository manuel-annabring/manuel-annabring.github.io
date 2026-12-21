import backdrop from "./backdropConfig";

type FacadeProps = {
  x: number; // center along x
  width: number;
  height: number;
  color: string;
  baseY: number; // y of the road surface the building stands on
  frontZ: number; // z of the building's front face
};

export default function Facade({ x, width, height, color, baseY, frontZ }: FacadeProps) {
  return (
    <mesh position={[x, baseY + height / 2, frontZ - backdrop.depth / 2]}>
      <boxGeometry args={[width, height, backdrop.depth]} />
      <meshStandardMaterial color={color} roughness={1} />
    </mesh>
  );
}
