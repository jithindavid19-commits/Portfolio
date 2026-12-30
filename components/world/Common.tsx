"use client";

import type { ReactNode } from "react";
import Layer from "./Layer";
import { ANCHORS, useCamera, useFit, type RegionId } from "./world";
import { RegionArt } from "./art";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.22em] text-accent ${className}`}>{children}</p>
  );
}

/** A soft, tinted surface for one piece of content. Not a hard-edged card:
 * a gradient wash with a hairline edge, like light falling on glass. */
export function Panel({
  children,
  tint = "rgba(201,184,255,0.08)",
  className = "",
  as: Tag = "div",
  onClick,
  label,
}: {
  children: ReactNode;
  tint?: string;
  className?: string;
  as?: "div" | "button";
  onClick?: () => void;
  label?: string;
}) {
  const shared = `rounded-[30px] border border-ink-line/70 p-6 backdrop-blur-sm md:p-7 ${className}`;
  const style = { background: `linear-gradient(160deg, ${tint}, rgba(12,19,48,0.72) 70%)` };
  if (Tag === "button") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={`${shared} pointer-events-auto block text-left transition-transform duration-500 hover:-translate-y-1 hover:border-accent/60`}
        style={style}
      >
        {children}
      </button>
    );
  }
  return (
    <div className={shared} style={style}>
      {children}
    </div>
  );
}

/** The region as it appears in the overview: its emblem and its name. The
 * name is the way in — clicking it glides the camera to the region. */
export function RegionCover({
  id,
  index,
  title,
}: {
  id: RegionId;
  index: string;
  title: string;
}) {
  const camera = useCamera();
  const fit = useFit();
  const anchor = ANCHORS[id];
  const w = fit(640);

  return (
    <>
      <Layer anchor={anchor} at={1} persist dx={-230} dy={-236} width={460}>
        <RegionArt id={id} />
      </Layer>
      <Layer anchor={anchor} at={1} persist dx={-w / 2} dy={176} width={w}>
        <button
          type="button"
          onClick={() => camera.flyTo(anchor, 1.6)}
          className="group pointer-events-auto block w-full text-center"
          aria-label={`Zoom into ${title}`}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-dim">{index}</p>
          <p className="mt-2 font-display text-[64px] leading-none text-paper transition-colors duration-500 group-hover:text-accent md:text-[72px]">
            {title}
          </p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim/80">
            Zoom in to explore
          </p>
        </button>
      </Layer>
    </>
  );
}
