"use client";

import { motion } from "framer-motion";
import { useZoomNavigator } from "./ZoomNavigator";

/** Persistent "where am I" trail + zoom-out control — always visible once
 * you've zoomed past the overview, so you never feel lost in the canvas. */
export default function Breadcrumb() {
  const { stack, popTo, back, labelOf } = useZoomNavigator();

  if (stack.length <= 1) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="fixed left-5 top-5 z-[70] flex items-center gap-3 md:left-8 md:top-7"
    >
      <button
        type="button"
        onClick={back}
        className="group flex h-9 items-center gap-2 rounded-full border border-ink-line bg-ink/70 px-3.5 text-xs uppercase tracking-[0.14em] text-paper backdrop-blur-md transition-colors hover:border-accent hover:text-accent md:h-10 md:px-4"
        data-cursor="magnetic"
        aria-label="Zoom out"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M9 9 15 15M9 15 15 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="hidden sm:inline">Zoom out</span>
      </button>

      <nav
        aria-label="Breadcrumb"
        className="hidden items-center gap-2 rounded-full border border-ink-line bg-ink/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-dim backdrop-blur-md sm:flex"
      >
        {stack.map((id, i) => (
          <span key={id} className="flex items-center gap-2">
            {i > 0 && <span className="text-ink-line">/</span>}
            <button
              type="button"
              onClick={() => popTo(i)}
              className={`transition-colors hover:text-accent ${i === stack.length - 1 ? "text-accent" : ""}`}
              data-cursor="magnetic"
            >
              {labelOf(id)}
            </button>
          </span>
        ))}
      </nav>
    </motion.div>
  );
}
