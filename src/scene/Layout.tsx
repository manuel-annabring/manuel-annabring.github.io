import type { ReactNode } from "react";
import useContentScale from "./useContentScale";

export default function Layout({ children }: { children: ReactNode }) {
  const contentScale = useContentScale();

  return <group scale={contentScale}>{children}</group>;
}
