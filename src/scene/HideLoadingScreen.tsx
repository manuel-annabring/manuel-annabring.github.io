import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

// Fades out the loading screen from index.html. Canvas wraps the scene in Suspense, so useFrame here only
// starts running once all textures and the environment map have loaded.
export default function HideLoadingScreen() {
  const frames = useRef(0);

  useFrame(() => {
    frames.current += 1;
    // wait for the second frame: by then the first one (with all shader compiling) is on screen
    if (frames.current !== 2) return;

    const loader = document.getElementById("loader");
    if (!loader) return;
    loader.classList.add("is-hidden");
    loader.addEventListener("transitionend", () => loader.remove(), { once: true });
  });

  return null;
}
