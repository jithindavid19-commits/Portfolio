"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useMotionValue, type AnimationPlaybackControls } from "framer-motion";
import {
  CameraContext,
  MAX_SCALE,
  MIN_SCALE,
  ViewportContext,
  overviewScale,
  type CameraApi,
  type Point,
  type Viewport,
} from "./world";
import Hud from "./Hud";
import Overview from "./regions/Overview";
import AboutRegion from "./regions/About";
import ExperienceRegion from "./regions/Experience";
import ProjectsRegion from "./regions/Projects";
import SkillsRegion from "./regions/Skills";
import EducationRegion from "./regions/Education";
import ConnectRegion from "./regions/Connect";

const DRAG_THRESHOLD = 6;

function clampScale(s: number) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));
}

export default function WorldPortfolio() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(0.5);

  const [viewport, setViewport] = useState<Viewport>({ width: 1440, height: 900, narrow: false });
  const [interacted, setInteracted] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const flight = useRef<AnimationPlaybackControls | null>(null);
  const dragged = useRef(false);

  const cancelFlight = useCallback(() => {
    flight.current?.stop();
    flight.current = null;
  }, []);

  const panBy = useCallback(
    (dx: number, dy: number) => {
      x.set(x.get() + dx);
      y.set(y.get() + dy);
    },
    [x, y],
  );

  /** Zoom by `factor` around a screen point, keeping that point still. */
  const zoomAt = useCallback(
    (px: number, py: number, factor: number) => {
      const s0 = scale.get();
      const s1 = clampScale(s0 * factor);
      const r = s1 / s0;
      x.set(px - (px - x.get()) * r);
      y.set(py - (py - y.get()) * r);
      scale.set(s1);
    },
    [x, y, scale],
  );

  /** Glide the camera: the focal point travels in a straight line through
   * the world while the scale changes geometrically, so the motion reads as
   * a camera dolly rather than a cross-fade. */
  const flyTo = useCallback(
    (target: Point, targetScale: number) => {
      cancelFlight();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const s0 = scale.get();
      const s1 = clampScale(targetScale);
      const x0 = x.get();
      const y0 = y.get();
      const c0 = { x: (vw / 2 - x0) / s0, y: (vh / 2 - y0) / s0 };
      const logS0 = Math.log(s0);
      const logS1 = Math.log(s1);
      const distance = Math.hypot(target.x - c0.x, target.y - c0.y);
      const duration = Math.min(1.9, 0.9 + distance / 1400);

      flight.current = animate(0, 1, {
        duration,
        ease: [0.65, 0, 0.25, 1],
        onUpdate: (t) => {
          const s = Math.exp(logS0 + (logS1 - logS0) * t);
          const cx = c0.x + (target.x - c0.x) * t;
          const cy = c0.y + (target.y - c0.y) * t;
          scale.set(s);
          x.set(vw / 2 - cx * s);
          y.set(vh / 2 - cy * s);
        },
        onComplete: () => {
          flight.current = null;
        },
      });
    },
    [cancelFlight, scale, x, y],
  );

  const overview = useCallback(() => {
    const { width, height, narrow } = viewport;
    flyTo({ x: 0, y: 0 }, overviewScale(width, height, narrow));
  }, [flyTo, viewport]);

  const zoomBy = useCallback(
    (factor: number) => {
      cancelFlight();
      zoomAt(window.innerWidth / 2, window.innerHeight / 2, factor);
    },
    [cancelFlight, zoomAt],
  );

  const camera: CameraApi = useMemo(
    () => ({ x, y, scale, flyTo, overview, zoomBy, panBy }),
    [x, y, scale, flyTo, overview, zoomBy, panBy],
  );

  // Frame the constellation on first paint, and track the viewport.
  useEffect(() => {
    const measure = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setViewport({ width, height, narrow: width < 760 });
      return { width, height };
    };
    const { width, height } = measure();
    x.set(width / 2);
    y.set(height / 2);
    scale.set(overviewScale(width, height, width < 760));

    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [x, y, scale]);

  // Mouse wheel, trackpad, pinch and drag — all as native listeners so we
  // can prevent the browser's own scrolling and zooming.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const markInteracted = () => setInteracted(true);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cancelFlight();
      markInteracted();
      if (e.ctrlKey) {
        // Trackpad pinch arrives as ctrl+wheel with small fractional deltas.
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
        return;
      }
      // A physical mouse wheel reports whole-pixel vertical steps and no
      // horizontal movement. Trackpad scrolling is fractional and usually
      // moves sideways too, so it pans instead.
      const isMouseWheel = e.deltaX === 0 && Number.isInteger(e.deltaY) && e.deltaY !== 0;
      if (isMouseWheel) {
        zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * 0.18));
        return;
      }
      panBy(-e.deltaX, -e.deltaY);
    };

    const pointers = new Map<number, Point>();
    let start: Point | null = null;
    let pinch: { dist: number; mid: Point } | null = null;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      cancelFlight();
      markInteracted();
      if (pointers.size === 1) {
        start = { x: e.clientX, y: e.clientY };
        dragged.current = false;
      }
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch = {
          dist: Math.hypot(a.x - b.x, a.y - b.y),
          mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        };
        dragged.current = true;
        el.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const p = pointers.get(e.pointerId);
      if (!p) return;
      const prev = { x: p.x, y: p.y };
      p.x = e.clientX;
      p.y = e.clientY;

      if (pointers.size === 1 && start) {
        if (!dragged.current && Math.hypot(e.clientX - start.x, e.clientY - start.y) > DRAG_THRESHOLD) {
          dragged.current = true;
          el.setPointerCapture(e.pointerId);
        }
        if (dragged.current) panBy(e.clientX - prev.x, e.clientY - prev.y);
      } else if (pointers.size === 2 && pinch) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        zoomAt(mid.x, mid.y, dist / pinch.dist);
        panBy(mid.x - pinch.mid.x, mid.y - pinch.mid.y);
        pinch = { dist, mid };
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
      if (pointers.size === 0) start = null;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
    };
  }, [cancelFlight, panBy, zoomAt]);

  // Keyboard: +/- to zoom, arrows to pan, 0 or Escape to return to overview.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /input|textarea|select/i.test(target.tagName))) return;
      setInteracted(true);
      switch (e.key) {
        case "+":
        case "=":
          zoomBy(1.25);
          break;
        case "-":
        case "_":
          zoomBy(0.8);
          break;
        case "0":
        case "Escape":
          overview();
          break;
        case "ArrowUp":
          panBy(0, 60);
          break;
        case "ArrowDown":
          panBy(0, -60);
          break;
        case "ArrowLeft":
          panBy(60, 0);
          break;
        case "ArrowRight":
          panBy(-60, 0);
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overview, panBy, zoomBy]);

  return (
    <ViewportContext.Provider value={viewport}>
      <CameraContext.Provider value={camera}>
        <div className="fixed inset-0 overflow-hidden bg-ink">
          <div
            ref={stageRef}
            className="world-surface absolute inset-0"
            onClickCapture={(e) => {
              // A drag that ended on a button is not a click.
              if (dragged.current) {
                e.stopPropagation();
                e.preventDefault();
                dragged.current = false;
              }
            }}
            onDoubleClick={(e) => {
              const target = e.target as HTMLElement;
              if (target.closest("button, a")) return;
              cancelFlight();
              zoomAt(e.clientX, e.clientY, 2);
            }}
          >
            <motion.div
              className="absolute left-0 top-0 h-0 w-0"
              style={{ x, y, scale, transformOrigin: "0 0" }}
            >
              <Overview />
              <AboutRegion />
              <ExperienceRegion />
              <ProjectsRegion />
              <SkillsRegion />
              <EducationRegion />
              <ConnectRegion />
            </motion.div>
          </div>

          <Hud interacted={interacted} />
          <div className="grain-overlay" aria-hidden />
        </div>
      </CameraContext.Provider>
    </ViewportContext.Provider>
  );
}
