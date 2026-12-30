"use client";

import { useState } from "react";
import { useMotionValueEvent } from "framer-motion";
import { ANCHORS, READ_SCALE, REGION_IDS, REGION_LABEL, nearestRegion, useCamera, useViewport, type RegionId } from "./world";

/** Chrome that never moves with the world: where you are, how to get back,
 * and the six regions as direct shortcuts. Everything here is secondary to
 * zooming — the world is the primary way through the site. */
export default function Hud({ interacted }: { interacted: boolean }) {
  const camera = useCamera();
  const { width, height } = useViewport();
  const [region, setRegion] = useState<RegionId | null>(null);
  const [deep, setDeep] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const update = () => {
    const s = camera.scale.get();
    const next = s > 1.1 ? nearestRegion(camera.x.get(), camera.y.get(), s, width, height) : null;
    setRegion((prev) => (prev === next ? prev : next));
    setZoomed((prev) => (prev === s > 1.1 ? prev : s > 1.1));
    const isDeep = s > 2.4;
    setDeep((prev) => (prev === isDeep ? prev : isDeep));
  };
  useMotionValueEvent(camera.scale, "change", update);
  useMotionValueEvent(camera.x, "change", update);
  useMotionValueEvent(camera.y, "change", update);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 font-sans text-paper">
      {/* Top left: wordmark and breadcrumb */}
      <div className="absolute left-5 top-5 md:left-8 md:top-7">
        <button
          type="button"
          onClick={camera.overview}
          className="pointer-events-auto text-left"
          aria-label="Return to the overview"
        >
          <span className="block font-display text-2xl leading-none tracking-tight md:text-[28px]">Jithin George</span>
          <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-paper-dim">
            Marketing Executive
          </span>
        </button>
        <nav aria-label="Breadcrumb" className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
          <button
            type="button"
            onClick={camera.overview}
            className={`pointer-events-auto transition-colors ${region ? "text-paper-dim hover:text-paper" : "text-accent"}`}
          >
            Overview
          </button>
          {region && (
            <>
              <span className="text-paper-dim/50" aria-hidden>
                /
              </span>
              <button
                type="button"
                onClick={() => camera.flyTo(ANCHORS[region], READ_SCALE)}
                className="pointer-events-auto text-accent"
              >
                {REGION_LABEL[region]}
              </button>
            </>
          )}
        </nav>
      </div>

      {/* Top right: zoom controls */}
      <div className="absolute right-5 top-5 flex items-center gap-1.5 md:right-8 md:top-7">
        <ControlButton label="Zoom out" onClick={() => camera.zoomBy(0.8)}>
          <path d="M5 12h14" />
        </ControlButton>
        <ControlButton label="Zoom in" onClick={() => camera.zoomBy(1.25)}>
          <path d="M12 5v14M5 12h14" />
        </ControlButton>
      </div>

      {/* Bottom: region shortcuts and a gentle first-use hint */}
      <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-3 px-4 md:bottom-7">
        <p
          className={`font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim transition-opacity duration-700 ${
            interacted || zoomed ? "opacity-0" : "opacity-80"
          }`}
        >
          Scroll or pinch to zoom · Drag to move · Zoom in on anything
        </p>
        <div
          className={`pointer-events-auto no-scrollbar flex max-w-full gap-2 overflow-x-auto rounded-full border border-ink-line/80 bg-ink/60 p-1.5 backdrop-blur-md transition-opacity duration-500 hover:opacity-100 ${
            deep ? "opacity-30" : "opacity-100"
          }`}
        >
          {REGION_IDS.map((id) => {
            const active = region === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => camera.flyTo(ANCHORS[id], READ_SCALE)}
                aria-current={active ? "true" : undefined}
                className={`shrink-0 rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors md:text-[11px] ${
                  active ? "bg-accent text-ink" : "text-paper-dim hover:text-paper"
                }`}
              >
                {REGION_LABEL[id]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ControlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-ink-line/80 bg-ink/60 text-paper backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
        {children}
      </svg>
    </button>
  );
}
