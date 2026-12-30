"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { about, education, certifications, statBand } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import ChapterHeader from "@/components/ui/ChapterHeader";
import TabBar, { type TabDef } from "@/components/ui/TabBar";

type TabKey = "who" | "credentials" | "numbers";

const TABS: TabDef<TabKey>[] = [
  { key: "who", label: "Who I Am" },
  { key: "credentials", label: "Education & Certs" },
  { key: "numbers", label: "By the Numbers" },
];

const STAT_ICONS = [
  <path key="creators" d="M7 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm10 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM2.5 18c0-2.8 2-4.5 4.5-4.5s4.5 1.7 4.5 4.5M12.5 18c0-2.8 2-4.5 4.5-4.5s4.5 1.7 4.5 4.5" />,
  <path key="campaigns" d="M12 2.5c2.5 2 4 5.2 4 8.5 0 2-1 4-4 8-3-4-4-6-4-8 0-3.3 1.5-6.5 4-8.5ZM8.5 13 5 15.5m10.5-2.5 3.5 2.5M9.5 17 8 20.5M14.5 17 16 20.5" />,
  <path key="posts" d="M4 20V10m6.5 10V4m6.5 16v-7" />,
  <path key="turnaround" d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />,
];

export default function AboutChapter() {
  const [active, setActive] = useState<TabKey>("who");

  return (
    <div className="relative min-h-full w-full bg-ink py-20 md:py-28">
      <div
        className="pointer-events-none absolute -right-[10%] top-[-10%] h-[55vmax] w-[55vmax] rounded-full opacity-20 blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 65%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-6 md:px-10">
        <ChapterHeader index="01" eyebrow={about.eyebrow} />

        <Reveal>
          <h2 className="max-w-3xl font-display text-2xl leading-[1.3] tracking-tight text-paper md:text-4xl">
            {about.summary}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <TabBar tabs={TABS} active={active} onChange={setActive} layoutId="about-tabs" />
        </Reveal>

        <div className="mt-10 min-h-[22rem]">
          <AnimatePresence mode="wait">
            {active === "who" && (
              <motion.div
                key="who"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 gap-8 md:grid-cols-2"
              >
                {about.paragraphs.map((p, i) => (
                  <p key={i} className="glass-panel rounded-2xl p-6 text-base leading-relaxed text-paper-dim md:text-[17px]">
                    {p}
                  </p>
                ))}
              </motion.div>
            )}

            {active === "credentials" && (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 gap-8 sm:grid-cols-2"
              >
                <div className="glass-panel rounded-2xl p-6">
                  <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    Education
                  </h3>
                  <ul className="space-y-5">
                    {education.map((e) => (
                      <li key={e.degree}>
                        <p className="font-display text-lg text-paper">{e.degree}</p>
                        <p className="text-sm text-paper-dim">
                          {e.institution}
                          <span className="ml-2 text-paper-dim/70">{e.period}</span>
                        </p>
                        {e.detail && (
                          <p className="mt-1.5 text-sm leading-relaxed text-paper-dim/80">{e.detail}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-panel rounded-2xl p-6">
                  <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    Certifications
                  </h3>
                  <ul className="space-y-2.5">
                    {certifications.map((c) => (
                      <li key={c} className="flex gap-3 text-sm leading-relaxed text-paper-dim">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {active === "numbers" && (
              <motion.div
                key="numbers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-2 gap-4 md:grid-cols-4"
              >
                {statBand.map((stat, i) => (
                  <div key={stat.label} className="glass-panel rounded-2xl px-5 py-7 text-center">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mx-auto mb-3 text-accent"
                      aria-hidden
                    >
                      {STAT_ICONS[i % STAT_ICONS.length]}
                    </svg>
                    <p className="font-display text-2xl text-paper md:text-3xl">{stat.value}</p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
