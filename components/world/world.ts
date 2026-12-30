"use client";

import { createContext, useContext } from "react";
import type { MotionValue } from "framer-motion";

/* ------------------------------------------------------------------ *
 * The world. Everything on the site lives at a fixed position in one
 * continuous coordinate space. The camera is just (x, y, scale) — a
 * single transform applied to that space. Nothing is a "page".
 *
 * Content is organised in levels, each authored at a reference scale
 * `at`: at the camera scale `at`, that level is drawn at exactly 1:1
 * (its CSS px are its screen px). Zooming towards it makes it grow
 * and sharpen; zooming past it lets it dissolve into the next level.
 * ------------------------------------------------------------------ */

export type RegionId = "about" | "experience" | "projects" | "skills" | "education" | "connect";
export type Point = { x: number; y: number };

export const ORIGIN: Point = { x: 0, y: 0 };

/** Where each region sits in the world, around the portrait at the origin. */
export const ANCHORS: Record<RegionId, Point> = {
  about: { x: -860, y: -170 },
  experience: { x: 860, y: -230 },
  projects: { x: 900, y: 470 },
  skills: { x: -40, y: 700 },
  education: { x: -900, y: 460 },
  connect: { x: 0, y: -650 },
};

export const REGION_IDS: RegionId[] = ["about", "experience", "projects", "skills", "education", "connect"];

export const REGION_LABEL: Record<RegionId, string> = {
  about: "About Me",
  experience: "Experience",
  projects: "Projects",
  skills: "Skills",
  education: "Education",
  connect: "Let's Connect",
};

/** Reference scales for the three nested levels inside a region. */
export const READ_SCALE = 1.6; // level 1 — a region's introduction
export const MID_SCALE = 2.8; // level 2 — its items (companies, projects, …)
export const DEEP_SCALE = 4.6; // level 3 — one item in full detail

export const MIN_SCALE = 0.25;
export const MAX_SCALE = 14;

/** The overview scale that fits the whole constellation on screen. */
export function overviewScale(width: number, height: number, narrow: boolean): number {
  if (narrow) return 0.42;
  return Math.min(Math.max(0.3, Math.min(width / 2 / 1100, height / 2 / 820)), 0.9);
}

/** Which region the camera is looking at, if any. */
export function nearestRegion(cx: number, cy: number, scale: number, width: number, height: number): RegionId | null {
  const wx = (width / 2 - cx) / scale;
  const wy = (height / 2 - cy) / scale;
  let best: RegionId | null = null;
  let bestDist = Infinity;
  for (const id of REGION_IDS) {
    const a = ANCHORS[id];
    const d = Math.hypot(a.x - wx, a.y - wy);
    if (d < bestDist) {
      bestDist = d;
      best = id;
    }
  }
  return bestDist < 640 ? best : null;
}

/** Lay items out on a grid, in px at the reference scale, centred on the anchor. */
export function gridSlots(n: number, cols: number, w: number, h: number, gap: number) {
  const rows = Math.ceil(n / cols);
  const totalW = cols * w + (cols - 1) * gap;
  const totalH = rows * h + (rows - 1) * gap;
  return Array.from({ length: n }, (_, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    return { left: -totalW / 2 + c * (w + gap), top: -totalH / 2 + r * (h + gap) };
  });
}

/** The world point at the centre of an item placed by `gridSlots`. */
export function slotCentre(anchor: Point, slot: { left: number; top: number }, w: number, h: number, at: number): Point {
  return { x: anchor.x + (slot.left + w / 2) / at, y: anchor.y + (slot.top + h / 2) / at };
}

export type CameraApi = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  /** Glide the camera so `point` sits at the screen centre at `scale`. */
  flyTo: (point: Point, scale: number) => void;
  overview: () => void;
  zoomBy: (factor: number) => void;
  panBy: (dx: number, dy: number) => void;
};

export const CameraContext = createContext<CameraApi | null>(null);

export function useCamera(): CameraApi {
  const camera = useContext(CameraContext);
  if (!camera) throw new Error("useCamera must be used inside <WorldPortfolio />");
  return camera;
}

export type Viewport = { width: number; height: number; narrow: boolean };

export const ViewportContext = createContext<Viewport>({ width: 1440, height: 900, narrow: false });

export function useViewport(): Viewport {
  return useContext(ViewportContext);
}

/** Clamp a block's width to the screen, so nothing is wider than the phone. */
export function useFit() {
  const { width, narrow } = useViewport();
  const margin = narrow ? 40 : 120;
  return (w: number) => Math.min(w, width - margin);
}
