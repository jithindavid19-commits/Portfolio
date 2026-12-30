"use client";

import { motion } from "framer-motion";
import { usePager } from "./PagerContext";
import type { Chapter } from "./ChapterPager";

type ChapterNavProps = {
  chapters: Chapter[];
};

export default function ChapterNav({ chapters }: ChapterNavProps) {
  const { activeIndex, jump, count } = usePager();

  return (
    <>
      {/* Progress rail — a thin holographic sweep tracking position through
          the chapters, doubling as the "you are here" indicator. */}
      <div
        className="pointer-events-none fixed left-0 top-0 z-[60] h-1 w-full bg-ink-line/40"
        aria-hidden
      >
        <motion.div
          className="h-full"
          style={{ backgroundImage: "var(--gradient-holo)" }}
          animate={{ width: `${((activeIndex + 1) / count) * 100}%` }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <button
        type="button"
        onClick={() => jump(0)}
        className="fixed left-5 top-5 z-[65] font-display text-lg tracking-tight text-paper md:left-8 md:top-7"
        data-cursor="magnetic"
        aria-label="Back to start"
      >
        JG<span className="text-holo">.</span>
      </button>

      <nav
        aria-label="Chapters"
        className="fixed right-4 top-1/2 z-[65] flex -translate-y-1/2 flex-col items-end gap-3 md:right-7 md:gap-4"
      >
        {chapters.map((chapter, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jump(i)}
              className="group flex items-center gap-3"
              aria-label={`Go to ${chapter.label}`}
              aria-current={isActive}
              data-cursor="magnetic"
            >
              <span
                className={`hidden font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300 md:inline-block ${
                  isActive
                    ? "translate-x-0 text-paper opacity-100"
                    : "translate-x-2 text-paper-dim opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`relative flex h-3 w-3 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive ? "border-accent" : "border-ink-line group-hover:border-paper-dim"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "scale-100 bg-accent" : "scale-0 bg-paper-dim"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
