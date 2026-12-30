"use client";

import { useMemo, type ReactNode } from "react";
import { motion, useTransform } from "framer-motion";
import { useCamera, useViewport, type Point } from "./world";

function smooth(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

/** How present a level is at a camera scale. Log-scaled, so each zoom
 * step feels equal. Fully present at `at`, fades in just below it and
 * dissolves just above it. */
export function levelOpacity(scale: number, at: number, persist: boolean, forever: boolean): number {
  const l = Math.log(scale / at);
  const inn = persist ? 1 : smooth((l + 0.35) / 0.25);
  const out = forever ? 1 : 1 - smooth((l - 0.1) / 0.3);
  return inn * out;
}

/** 1 when the camera is near `focus`, fading out as it moves away — so a
 * sibling item's detail doesn't pile up on top of the one you're reading. */
export function proximity(
  cx: number,
  cy: number,
  scale: number,
  focus: Point,
  reach: number,
  width: number,
  height: number,
): number {
  const wx = (width / 2 - cx) / scale;
  const wy = (height / 2 - cy) / scale;
  const screenDistance = Math.hypot(focus.x - wx, focus.y - wy) * scale;
  return 1 - smooth((screenDistance - reach) / (reach * 0.8));
}

type LayerProps = {
  /** World point this level hangs off. */
  anchor: Point;
  /** Reference scale: the camera scale at which this level is 1:1. */
  at: number;
  /** Offset from the anchor, in px at the reference scale. */
  dx?: number;
  dy?: number;
  /** Width in px at the reference scale. */
  width?: number;
  /** Visible without fading in (used for the overview). */
  persist?: boolean;
  /** Never fades out as you zoom past it (used for the backdrop). */
  forever?: boolean;
  /** Gate visibility on how close the camera is to this point. */
  focus?: Point;
  reach?: number;
  className?: string;
  children: ReactNode;
};

/**
 * One level of content placed in the world. It is real DOM — crisp,
 * selectable, readable and crawlable — and it is positioned, sized and
 * faded purely by the camera. There is no route change and no mounting
 * when you zoom; it is the same element the whole time.
 */
export default function Layer({
  anchor,
  at,
  dx = 0,
  dy = 0,
  width,
  persist = false,
  forever = false,
  focus,
  reach = 300,
  className = "",
  children,
}: LayerProps) {
  const camera = useCamera();
  const { width: vw, height: vh } = useViewport();

  const motionInputs = useMemo(() => [camera.scale, camera.x, camera.y], [camera]);
  const opacity = useTransform(motionInputs, (values: number[]) => {
    const [s, cx, cy] = values;
    const base = levelOpacity(s, at, persist, forever);
    if (!focus || base === 0) return base;
    return base * proximity(cx, cy, s, focus, reach, vw, vh);
  });
  const pointerEvents = useTransform(opacity, (o: number) => (o > 0.5 ? "auto" : "none"));

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{
        left: anchor.x + dx / at,
        top: anchor.y + dy / at,
        width,
        transform: `scale(${1 / at})`,
        transformOrigin: "0 0",
        opacity,
        pointerEvents,
      }}
    >
      {children}
    </motion.div>
  );
}
