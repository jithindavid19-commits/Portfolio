"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { caseStudies } from "@/lib/data";
import DetailShell from "../DetailShell";
import type { LevelId } from "../ZoomNavigator";

const ICON = (
  <path d="M3.5 7.5 12 3l8.5 4.5L12 12 3.5 7.5Zm0 0V16L12 20.5M20.5 7.5V16L12 20.5M12 12v8.5" />
);

export default function CaseStudyDetail({ slug }: { slug: "eleve" | "magnifly" }) {
  const study = caseStudies.find((c) => c.slug === slug)!;
  const [openStage, setOpenStage] = useState(0);
  const pdf = study.assets.find((a) => a.type === "pdf");
  const id: LevelId = slug === "eleve" ? "project-eleve" : "project-magnifly";

  return (
    <DetailShell
      id={id}
      index={study.slug === "eleve" ? "03.1" : "03.2"}
      label={study.title}
      icon={ICON}
      layoutId={`project-card-${id}`}
      maxWidth="max-w-5xl"
    >
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper-dim">{study.context}</p>
      <h3 className="mt-4 max-w-2xl font-display text-2xl leading-[1.25] tracking-tight text-paper md:text-3xl">
        {study.tagline}
      </h3>
      {pdf && (
        <a
          href={pdf.path}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-transform hover:scale-[1.03]"
          data-cursor="magnetic"
        >
          Open Full Campaign PDF ↗
        </a>
      )}

      <div className="panel mt-10 divide-y divide-ink-line rounded-2xl">
        {study.stages.map((stage, i) => {
          const isOpen = openStage === i;
          return (
            <div key={stage.label} className="px-6">
              <button
                type="button"
                onClick={() => setOpenStage(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
                aria-expanded={isOpen}
              >
                <span className="flex items-center gap-4">
                  <span className={`font-mono text-xs ${isOpen ? "text-accent" : "text-paper-dim"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-lg text-paper md:text-xl">{stage.label}</span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  className={`font-mono text-xl ${isOpen ? "text-accent" : "text-paper-dim"}`}
                  aria-hidden
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl border-l-2 border-accent/40 pb-6 pl-4 text-sm leading-relaxed text-paper-dim">
                      {stage.text}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {study.creatorGroups && (
        <div className="mt-10">
          <h4 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim">
            Recommended Creators
          </h4>
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 md:grid-cols-5">
            {study.creatorGroups.map((group) => (
              <div key={group.category}>
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {group.category}
                  {group.total ? ` · ${group.total}` : ""}
                </p>
                <ul className="space-y-1.5">
                  {group.entries.map((entry) => (
                    <li key={entry.name} className="text-sm text-paper">
                      {entry.name}
                      {entry.metric && <span className="ml-1.5 text-paper-dim">{entry.metric}</span>}
                    </li>
                  ))}
                  {group.total && group.total > group.entries.length && (
                    <li className="text-sm text-paper-dim">+{group.total - group.entries.length} more</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {study.costTable && (
        <div className="mt-10">
          <h4 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim">
            Estimated Commercials
          </h4>
          <div className="overflow-x-auto rounded-xl border border-ink-line">
            <table className="w-full min-w-[480px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink-line">
                  {study.costTable.columns.map((col) => (
                    <th key={col} className="px-4 py-3 font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-paper-dim">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {study.costTable.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-ink-line last:border-b-0">
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 text-sm ${j === 0 ? "text-paper" : "text-paper-dim"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DetailShell>
  );
}
