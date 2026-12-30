"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Transform = { x: number; y: number; scale: number };

const MIN_SCALE = 0.5;
const MAX_SCALE = 2.2;
const WHEEL_ZOOM_SENSITIVITY = 0.0016;
const PINCH_ZOOM_SENSITIVITY = 0.012;

function clampScale(scale: number) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

/** Real pan/zoom for the overview canvas: plain mouse-wheel zooms (centered
 * on the cursor), trackpad two-finger scroll pans, trackpad pinch (or
 * ctrl+wheel) zooms, click-drag pans, and two-finger touch does genuine
 * pinch-to-zoom + drag-to-pan on mobile. */
export function useZoomPan(containerRef: React.RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, scale: 1 });
  const transformRef = useRef(transform);
  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  const draggingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });
  const pinchStateRef = useRef<{ distance: number; scale: number } | null>(null);

  const zoomAt = useCallback((clientX: number, clientY: number, scaleDelta: number) => {
    setTransform((t) => {
      const newScale = clampScale(t.scale * (1 + scaleDelta));
      const ratio = newScale / t.scale;
      // Keep the point under the cursor/fingers stationary while scaling.
      const x = clientX - (clientX - t.x) * ratio;
      const y = clientY - (clientY - t.y) * ratio;
      return { x, y, scale: newScale };
    });
  }, []);

  const panBy = useCallback((dx: number, dy: number) => {
    setTransform((t) => ({ ...t, x: t.x + dx, y: t.y + dy }));
  }, []);

  const resetView = useCallback(() => {
    setTransform({ x: 0, y: 0, scale: 1 });
  }, []);

  useEffect(() => {
    const maybeEl = containerRef.current;
    if (!maybeEl || !enabled) return;
    const el: HTMLDivElement = maybeEl;

    function onWheel(e: WheelEvent) {
      e.preventDefault();
      if (e.ctrlKey) {
        zoomAt(e.clientX, e.clientY, -e.deltaY * PINCH_ZOOM_SENSITIVITY);
      } else if (e.deltaMode === 1) {
        // Real mouse wheel reports in "lines" — treat as zoom.
        zoomAt(e.clientX, e.clientY, -e.deltaY * WHEEL_ZOOM_SENSITIVITY * 12);
      } else {
        panBy(-e.deltaX, -e.deltaY);
      }
    }

    function onPointerDown(e: PointerEvent) {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement;
      if (target.closest("[data-zoom-node]")) return; // let node clicks through
      draggingRef.current = true;
      lastPointRef.current = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    }

    function onPointerMove(e: PointerEvent) {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPointRef.current.x;
      const dy = e.clientY - lastPointRef.current.y;
      lastPointRef.current = { x: e.clientX, y: e.clientY };
      panBy(dx, dy);
    }

    function endDrag() {
      draggingRef.current = false;
      el.style.cursor = "grab";
    }

    function touchDistance(touches: TouchList) {
      const [a, b] = [touches[0], touches[1]];
      return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    }

    function onTouchStart(e: TouchEvent) {
      if (e.touches.length === 2) {
        pinchStateRef.current = { distance: touchDistance(e.touches), scale: transformRef.current.scale };
      } else if (e.touches.length === 1) {
        draggingRef.current = true;
        lastPointRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length === 2 && pinchStateRef.current) {
        e.preventDefault();
        const dist = touchDistance(e.touches);
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const targetScale = clampScale(pinchStateRef.current.scale * (dist / pinchStateRef.current.distance));
        setTransform((t) => {
          const ratio = targetScale / t.scale;
          const x = midX - (midX - t.x) * ratio;
          const y = midY - (midY - t.y) * ratio;
          return { x, y, scale: targetScale };
        });
      } else if (e.touches.length === 1 && draggingRef.current) {
        e.preventDefault();
        const dx = e.touches[0].clientX - lastPointRef.current.x;
        const dy = e.touches[0].clientY - lastPointRef.current.y;
        lastPointRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        panBy(dx, dy);
      }
    }

    function onTouchEnd(e: TouchEvent) {
      if (e.touches.length < 2) pinchStateRef.current = null;
      if (e.touches.length === 0) draggingRef.current = false;
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.style.cursor = "grab";

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [containerRef, enabled, zoomAt, panBy]);

  return { transform, zoomAt, panBy, resetView, setTransform };
}
