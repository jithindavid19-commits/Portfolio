import type { ReactNode } from "react";

type ChapterHeaderProps = {
  index: string;
  eyebrow: string;
  action?: ReactNode;
};

/** The repeated "01 — eyebrow" header row at the top of every chapter. */
export default function ChapterHeader({ index, eyebrow, action }: ChapterHeaderProps) {
  return (
    <div className="mb-10 flex items-center gap-4 md:mb-14">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{index}</span>
      <span className="h-px flex-1 max-w-16 bg-ink-line" />
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-paper-dim">{eyebrow}</span>
      {action && <span className="ml-auto">{action}</span>}
    </div>
  );
}
