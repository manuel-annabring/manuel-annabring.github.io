import { getLeva } from "./debugControls";

// The leva panel, if it was loaded.
export default function DebugPanel() {
  const leva = getLeva();
  return leva ? <leva.Leva /> : null;
}
