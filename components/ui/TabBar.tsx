"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export type TabDef<T extends string> = {
  key: T;
  label: string;
  icon?: ReactNode;
};

type TabBarProps<T extends string> = {
  tabs: TabDef<T>[];
  active: T;
  onChange: (key: T) => void;
  layoutId: string;
  className?: string;
  orientation?: "horizontal" | "vertical";
};

/** Shared animated tab control — an accent-filled pill slides between
 * whichever tab is active. `layoutId` must be unique per tab bar instance
 * so unrelated tab bars elsewhere on the page never cross-animate. */
export default function TabBar<T extends string>({
  tabs,
  active,
  onChange,
  layoutId,
  className = "",
  orientation = "horizontal",
}: TabBarProps<T>) {
  return (
    <div
      className={`flex gap-2 ${orientation === "vertical" ? "flex-col" : "flex-row flex-wrap"} ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.key)}
            className={`relative shrink-0 overflow-hidden rounded-full px-5 py-2.5 text-left font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
              isActive ? "text-ink" : "text-paper-dim hover:text-paper"
            }`}
            data-cursor="magnetic"
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full"
                style={{ backgroundImage: "var(--gradient-holo)" }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {tab.icon}
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
