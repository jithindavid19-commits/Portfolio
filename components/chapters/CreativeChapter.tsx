"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { photography, music } from "@/lib/data";
import Frame from "@/components/ui/Frame";
import VideoFrame from "@/components/ui/VideoFrame";
import Lightbox from "@/components/ui/Lightbox";
import ChapterHeader from "@/components/ui/ChapterHeader";
import TabBar, { type TabDef } from "@/components/ui/TabBar";

type TabKey = "photography" | "music";

const TABS: TabDef<TabKey>[] = [
  { key: "photography", label: "Photography" },
  { key: "music", label: "DJing" },
];

const WIDTHS = ["w-[70vw] sm:w-[320px]", "w-[55vw] sm:w-[240px]", "w-[70vw] sm:w-[360px]"];
const HEIGHTS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square"];

export default function CreativeChapter() {
  const [active, setActive] = useState<TabKey>("photography");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lightboxImages = photography.categories.map((item) => ({
    src: item.path,
    alt: `${item.label} photography by Jithin George`,
    label: item.label,
  }));

  return (
    <div className="relative min-h-full w-full bg-ink py-20 md:py-28">
      <div
        className="pointer-events-none absolute right-0 top-0 h-[50vmax] w-[50vmax] translate-x-1/3 -translate-y-1/3 rounded-full opacity-[0.15] blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 65%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <ChapterHeader index="05" eyebrow="My Creative World" />

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-2xl leading-[1.2] tracking-tight text-paper md:text-4xl">
            Visual storytelling, on camera and on the decks.
          </h2>
          <TabBar tabs={TABS} active={active} onChange={setActive} layoutId="creative-tabs" />
        </div>

        <div className="mt-10 min-h-[22rem]">
          <AnimatePresence mode="wait">
            {active === "photography" && (
              <motion.div
                key="photography"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <p className="mb-6 max-w-lg text-sm leading-relaxed text-paper-dim">
                  {photography.description}
                </p>
                <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
                  {photography.categories.map((item, i) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`View ${item.label} photo full size`}
                      data-cursor="magnetic"
                      className={`group relative shrink-0 snap-start overflow-hidden rounded-2xl text-left ${WIDTHS[i % WIDTHS.length]} ${HEIGHTS[i % HEIGHTS.length]}`}
                    >
                      <Frame
                        src={item.path}
                        alt={`${item.label} photography by Jithin George`}
                        label={item.label}
                        index={String(i + 1).padStart(2, "0")}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper">
                          {item.label}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">
                  Drag to explore · Click a photo for the full view →
                </p>
              </motion.div>
            )}

            {active === "music" && (
              <motion.div
                key="music"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-3xl tracking-tight text-paper md:text-5xl">
                      {music.title}
                    </h3>
                    <span className="flex items-end gap-[3px]" aria-hidden>
                      {[0, 0.15, 0.3, 0.1].map((delay, i) => (
                        <span
                          key={i}
                          className="h-3.5 w-[3px] origin-bottom animate-eq rounded-full bg-accent"
                          style={{ animationDelay: `${delay}s` }}
                        />
                      ))}
                    </span>
                  </div>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-paper-dim">
                    {music.description}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <VideoFrame
                    src={music.video}
                    poster={music.poster}
                    label="DJ set video"
                    className="aspect-video w-full rounded-2xl"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Lightbox
        images={lightboxImages}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  );
}
