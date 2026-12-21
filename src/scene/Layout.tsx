import { useThree } from "@react-three/fiber";
import { useControls } from "leva";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  // shrink the content on narrow viewports (portrait) so it never exceeds the visible width
  const { designWidth } = useControls("Layout", { designWidth: { value: 7, min: 1, max: 10, step: 0.1 } });
  const viewportWidth = useThree((state) => state.viewport.width);
  const contentScale = Math.min(1, viewportWidth / designWidth);

  return <group scale={contentScale}>{children}</group>;
}
