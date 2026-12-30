import type { ReactNode } from "react";
import { instagramInsights } from "@/lib/data";
import { SplitBar, RankedBars, Sparkline } from "@/components/ui/InsightBars";
import Frame from "@/components/ui/Frame";
import DetailShell from "../DetailShell";

const ICON = (
  <path d="M3.5 7.5 12 3l8.5 4.5L12 12 3.5 7.5Zm0 0V16L12 20.5M20.5 7.5V16L12 20.5M12 12v8.5" />
);

function PanelIcon({ children }: { children: ReactNode }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
      {children}
    </svg>
  );
}

export default function InstagramDetail() {
  const d = instagramInsights;
  return (
    <DetailShell
      id="project-instagram"
      index="03.3"
      label={d.title}
      icon={ICON}
      layoutId="project-card-project-instagram"
      maxWidth="max-w-6xl"
    >
      <p className="max-w-lg text-sm leading-relaxed text-paper-dim">{d.description}</p>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Frame src={d.reelGrid.path} alt={d.reelGrid.label} className="aspect-[977/2000] w-full rounded-2xl" fit="contain" />
        </div>
        <div className="lg:col-span-4">
          <div className="grid grid-cols-2 gap-3">
            {d.stats.map((s) => (
              <div key={s.label} className="panel rounded-xl p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">{s.label}</p>
                <p className="mt-2 text-3xl font-semibold text-paper">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="panel mt-3 rounded-xl p-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">Views · {d.period}</p>
            <Sparkline data={d.viewsTrend} className="h-14 w-full" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="panel rounded-xl p-6">
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">
                <PanelIcon><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.75" /></PanelIcon>
                Viewer split
              </p>
              <SplitBar a={d.audienceSplit.a} b={d.audienceSplit.b} />
            </div>
            <div className="panel rounded-xl p-6">
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">
                <PanelIcon><circle cx="9" cy="7" r="3" /><path d="M3.5 19c0-2.7 2.2-4.5 5.5-4.5s5.5 1.8 5.5 4.5M16 4.5a3 3 0 0 1 0 6M18.5 14.2c1.9.4 3 1.7 3 3.3" /></PanelIcon>
                Gender
              </p>
              <SplitBar a={d.genderSplit.a} b={d.genderSplit.b} />
            </div>
            <div className="panel rounded-xl p-6">
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">
                <PanelIcon><rect x="3.5" y="4.5" width="17" height="16" rx="1.5" /><path d="M3.5 9.5h17M8 3v3M16 3v3" /></PanelIcon>
                Age range
              </p>
              <RankedBars items={d.ageRange} maxValue={100} />
            </div>
            <div className="panel rounded-xl p-6">
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">
                <PanelIcon><rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1" /><rect x="13" y="3.5" width="7.5" height="7.5" rx="1" /><rect x="3.5" y="13" width="7.5" height="7.5" rx="1" /><rect x="13" y="13" width="7.5" height="7.5" rx="1" /></PanelIcon>
                Content type
              </p>
              <RankedBars items={d.contentType} maxValue={100} />
            </div>
          </div>
        </div>
      </div>
    </DetailShell>
  );
}
