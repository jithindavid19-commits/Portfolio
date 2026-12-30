"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skills } from "@/lib/data";
import TabBar from "@/components/ui/TabBar";
import DetailShell from "../DetailShell";

const ICON = (
  <path d="M12 2.5 14.5 9l7 .6-5.3 4.6 1.6 6.8L12 17.5 5.2 21l1.6-6.8L1.5 9.6l7-.6L12 2.5Z" />
);

export default function SkillsDetail() {
  const tabs = skills.categories.map((c) => ({ key: c.key, label: c.label }));
  const [active, setActive] = useState(skills.categories[0].key);
  const activeCategory = skills.categories.find((c) => c.key === active)!;

  return (
    <DetailShell id="skills" index="04" label="Skills" icon={ICON} maxWidth="max-w-4xl">
      <TabBar tabs={tabs} active={active} onChange={setActive} layoutId="skills-detail-tabs" />
      <div className="mt-7 min-h-[9rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            {activeCategory.items.map((item) => (
              <span key={item} className="panel rounded-full px-4 py-2.5 text-sm text-paper">
                {item}
              </span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 border-t border-ink-line pt-8">
        <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim">Tools</h3>
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          {skills.tools.map((tool) => (
            <span key={tool} className="font-display text-lg text-paper-dim md:text-xl">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </DetailShell>
  );
}
