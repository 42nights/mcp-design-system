"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

/**
 * Smoothly tweens between integer values. Renders the rounded value.
 * Tabular-nums (`.tabular` from tokens.css) for stable counter width.
 */
export function AnimatedNumber({
  value,
  className = "",
  format = (n: number) => n.toLocaleString(),
  duration = 0.7,
}: {
  value: number;
  className?: string;
  format?: (n: number) => string;
  duration?: number;
}) {
  const mv = useMotionValue(value);
  const rounded = useTransform(mv, (latest) => format(Math.round(latest)));

  useEffect(() => {
    const controls = animate(mv, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [value, duration, mv]);

  return <motion.span className={`tabular ${className}`}>{rounded}</motion.span>;
}
