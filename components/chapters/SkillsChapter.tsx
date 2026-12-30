"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import ChapterHeader from "@/components/ui/ChapterHeader";
import TabBar, { type TabDef } from "@/components/ui/TabBar";

const CATEGORY_ICONS: Record<string, ReactNode> = {
  marketing: (
    <path d="M3 10v4a1 1 0 0 0 1 1h2l3.5 5v-6M3 10l7.5-5v16M3 10h2m14-6-4 4v4l4 4a9 9 0 0 0 0-12Z" />
  ),
  analytics: <path d="M4 20V10m6.5 10V4m6.5 16v-7" />,
  creative: <path d="M9 18a6 6 0 1 1 6 0M9 18v2h6v-2M12 2v3M4.2 5.2l2 2M19.8 5.2l-2 2" />,
};

export default function SkillsChapter() {
  const tabs: TabDef<string>[] = skills.categories.map((c) => ({
    key: c.key,
    label: c.label,
    icon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden
      >
        {CATEGORY_ICONS[c.key]}
      </svg>
    ),
  }));
  const [active, setActive] = useState(skills.categories[0].key);
  const activeCategory = skills.categories.find((c) => c.key === active)!;

  return (
    <div className="relative min-h-full w-full bg-ink-raised py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, var(--color-accent) 0%, transparent 38%), radial-gradient(circle at 85% 15%, var(--color-accent-dim) 0%, transparent 42%), radial-gradient(circle at 75% 85%, var(--color-accent) 0%, transparent 40%), radial-gradient(circle at 10% 90%, var(--color-accent-dim) 0%, transparent 45%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-6 md:px-10">
        <ChapterHeader index="02" eyebrow={skills.eyebrow} />

        <Reveal>
          <h2 className="max-w-2xl font-display text-2xl leading-[1.2] tracking-tight text-paper md:text-4xl">
            Strategy, analysis and creative execution in one skill set.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <TabBar tabs={tabs} active={active} onChange={setActive} layoutId="skills-tabs" />
        </Reveal>

        <div className="mt-8 min-h-[9rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap gap-3"
            >
              {activeCategory.items.map((item) => (
                <span
                  key={item}
                  className="glass-panel rounded-full px-4 py-2.5 text-sm text-paper transition-colors hover:text-accent md:text-base"
                >
                  {item}
                </span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-14 border-t border-ink-line pt-8">
          <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim">
            Tools
          </h3>
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            {skills.tools.map((tool) => (
              <span key={tool} className="font-display text-lg text-paper-dim transition-colors hover:text-accent md:text-xl">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
