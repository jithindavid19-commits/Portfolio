"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { PagerContext } from "./PagerContext";
import ChapterNav from "./ChapterNav";
import { useMediaQuery } from "@/lib/useMediaQuery";

export type Chapter = {
  id: string;
  label: string;
  index: string;
  content: ReactNode;
};

type ChapterPagerProps = {
  chapters: Chapter[];
};

const WHEEL_THRESHOLD = 30;
const TOUCH_THRESHOLD = 60;
const COOLDOWN_MS = 850;

function getScrollState(target: EventTarget | null): { atTop: boolean; atBottom: boolean } {
  let el = target instanceof Element ? target : null;
  while (el) {
    if (el.hasAttribute("data-chapter-scroll")) {
      const atTop = el.scrollTop <= 1;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      return { atTop, atBottom };
    }
    el = el.parentElement;
  }
  return { atTop: true, atBottom: true };
}

function initialIndexFromHash(chapters: Chapter[]): number {
  if (typeof window === "undefined") return 0;
  const hash = window.location.hash.replace("#", "");
  const found = chapters.findIndex((c) => c.id === hash);
  return found >= 0 ? found : 0;
}

/** The core "zoom between chapters" scroll engine. Each chapter is a
 * full-screen stage; wheel/touch/keyboard input pages discretely between
 * them with a zoom+fade transition, while content taller than the
 * viewport scrolls internally first (via `data-chapter-scroll`) and only
 * releases to the next chapter once it hits its own top/bottom edge. */
export default function ChapterPager({ chapters }: ChapterPagerProps) {
  const [activeIndex, setActiveIndex] = useState(() => initialIndexFromHash(chapters));
  const lockedRef = useRef(false);
  const touchStartY = useRef<number | null>(null);
  const touchBoundary = useRef<{ atTop: boolean; atBottom: boolean }>({ atTop: true, atBottom: true });
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  const jump = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(chapters.length - 1, index));
      setActiveIndex((current) => {
        if (clamped === current || lockedRef.current) return current;
        lockedRef.current = true;
        window.setTimeout(() => {
          lockedRef.current = false;
        }, COOLDOWN_MS);
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", `#${chapters[clamped].id}`);
        }
        return clamped;
      });
    },
    [chapters]
  );

  const advance = useCallback((delta: number) => jump(activeIndex + delta), [activeIndex, jump]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function onWheel(e: WheelEvent) {
      if (lockedRef.current) {
        e.preventDefault();
        return;
      }
      const goingDown = e.deltaY > 0;
      const { atTop, atBottom } = getScrollState(e.target);
      if (goingDown && !atBottom) return; // let it scroll internally
      if (!goingDown && !atTop) return;
      if (Math.abs(e.deltaY) < WHEEL_THRESHOLD) return;
      e.preventDefault();
      advance(goingDown ? 1 : -1);
    }

    function onTouchStart(e: TouchEvent) {
      touchStartY.current = e.touches[0].clientY;
      touchBoundary.current = getScrollState(e.target);
    }

    function onTouchEnd(e: TouchEvent) {
      if (touchStartY.current === null) return;
      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      touchStartY.current = null;
      if (lockedRef.current || Math.abs(deltaY) < TOUCH_THRESHOLD) return;
      const goingDown = deltaY > 0;
      if (goingDown && !touchBoundary.current.atBottom) return;
      if (!goingDown && !touchBoundary.current.atTop) return;
      advance(goingDown ? 1 : -1);
    }

    function onKeyDown(e: KeyboardEvent) {
      const tag = (document.activeElement?.tagName ?? "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        advance(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        advance(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        jump(0);
      } else if (e.key === "End") {
        e.preventDefault();
        jump(chapters.length - 1);
      }
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [advance, jump, chapters.length]);

  const api = useMemo(
    () => ({ activeIndex, count: chapters.length, jump }),
    [activeIndex, chapters.length, jump]
  );

  return (
    <PagerContext.Provider value={api}>
      <ChapterNav chapters={chapters} />
      <div ref={containerRef} className="relative h-[100svh] w-full overflow-hidden" id="top">
        {chapters.map((chapter, i) => {
          const isActive = i === activeIndex;
          const seenAlready = i < activeIndex;
          const scaleTarget = isActive ? 1 : seenAlready ? 0.88 : 1.12;
          return (
            <motion.section
              key={chapter.id}
              id={chapter.id}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`chapter-${chapter.id} absolute inset-0`}
              style={{ pointerEvents: isActive ? "auto" : "none", zIndex: isActive ? 10 : 0 }}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: reduced ? 1 : scaleTarget,
              }}
              transition={{
                duration: reduced ? 0.25 : 0.75,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <div
                data-chapter-scroll
                className="no-scrollbar h-full w-full overflow-y-auto overflow-x-hidden max-md:pr-10"
              >
                {chapter.content}
              </div>
            </motion.section>
          );
        })}
      </div>
    </PagerContext.Provider>
  );
}
