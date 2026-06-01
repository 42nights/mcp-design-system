"use client";

import { Dithering } from "@paper-design/shaders-react";
import { useEffect, useState } from "react";

/**
 * Animated dithered background. Sits at the very back (z-0); pair it with
 * <StarField /> on top for the white dot layer.
 *
 * Respects `prefers-reduced-motion` — falls back to a static dither (speed 0).
 *
 * Re-skin by passing `colorBack` / `colorFront` (defaults match the purple
 * palette in tokens.css). Keep `colorBack` equal to `--color-bg`.
 */
export function DitherBg({
  colorBack = "#150825",
  colorFront = "#4c1d95",
  opacity = 0.85,
}: {
  colorBack?: string;
  colorFront?: string;
  opacity?: number;
}) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <Dithering
      colorBack={colorBack}
      colorFront={colorFront}
      shape="simplex"
      type="8x8"
      pxSize={1.5}
      scale={1.2}
      speed={reduced ? 0 : 0.4}
      offsetX={0}
      offsetY={0}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
}
