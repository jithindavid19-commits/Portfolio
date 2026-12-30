"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { LevelId } from "./ZoomNavigator";

type DetailShellProps = {
  id: LevelId;
  index: string;
  label: string;
  icon: ReactNode;
  children: ReactNode;
  maxWidth?: string;
  layoutId?: string;
};

/** The fullscreen view every zoomed-in level lands in. Its header shares a
 * layoutId with whatever card opened it (an overview node, or a project
 * card one level down), so Framer Motion morphs that small card into this
 * header automatically — the "zoom" is a real animated transform, not a
 * fade-in modal. */
export default function DetailShell({
  id,
  index,
  label,
  icon,
  children,
  maxWidth = "max-w-4xl",
  layoutId,
}: DetailShellProps) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="no-scrollbar fixed inset-0 overflow-y-auto bg-ink"
    >
      <motion.div
        layoutId={layoutId ?? `node-${id}`}
        className="panel sticky top-0 z-10 flex items-center gap-4 rounded-none border-x-0 border-t-0 px-6 pb-6 pt-20 md:px-10 md:pb-8 md:pt-24"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-accent"
          aria-hidden
        >
          {icon}
        </svg>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{index}</p>
          <h2 className="font-display text-3xl tracking-tight text-paper md:text-4xl">{label}</h2>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`relative mx-auto ${maxWidth} px-6 py-12 pb-24 md:px-10 md:py-16`}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
