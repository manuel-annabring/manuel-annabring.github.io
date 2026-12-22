import { useThree } from "@react-three/fiber";
import { useControls } from "../utils/debugControls";

// Factor that shrinks the content on narrow viewports (portrait) so it never exceeds the visible width.
export default function useContentScale() {
  const { designWidth } = useControls("Layout", { designWidth: { value: 7, min: 1, max: 10, step: 0.1 } });
  const viewportWidth = useThree((state) => state.viewport.width);

  return Math.min(1, viewportWidth / designWidth);
}
