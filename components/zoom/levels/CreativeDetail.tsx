"use client";

import { useState } from "react";
import { photography, music } from "@/lib/data";
import Frame from "@/components/ui/Frame";
import VideoFrame from "@/components/ui/VideoFrame";
import Lightbox from "@/components/ui/Lightbox";
import DetailShell from "../DetailShell";

const ICON = (
  <path d="M3.5 7.5 12 3l8.5 4.5L12 12 3.5 7.5Zm0 0V16L12 20.5M20.5 7.5V16L12 20.5M12 12v8.5" />
);

export default function CreativeDetail() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lightboxImages = photography.categories.map((item) => ({
    src: item.path,
    alt: `${item.label} photography by Jithin George`,
    label: item.label,
  }));

  return (
    <DetailShell
      id="project-creative"
      index="03.4"
      label="Creative Work"
      icon={ICON}
      layoutId="project-card-project-creative"
      maxWidth="max-w-6xl"
    >
      <p className="max-w-lg text-sm leading-relaxed text-paper-dim">{photography.description}</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {photography.categories.map((item, i) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={`View ${item.label} photo full size`}
            data-cursor="magnetic"
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
          >
            <Frame
              src={item.path}
              alt={`${item.label} photography by Jithin George`}
              className="h-full w-full"
              imgClassName="transition-transform duration-500 group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper">{item.label}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-14 border-t border-ink-line pt-10">
        <h3 className="font-display text-2xl tracking-tight text-paper md:text-3xl">{music.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-paper-dim">{music.description}</p>
        <VideoFrame src={music.video} poster={music.poster} label="DJ set video" className="mt-6 aspect-video w-full rounded-2xl" />
      </div>

      <Lightbox images={lightboxImages} index={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
    </DetailShell>
  );
}
