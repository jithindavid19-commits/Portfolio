"use client";

import type { ReactNode } from "react";
import Layer from "../Layer";
import { Eyebrow, Panel, RegionCover } from "../Common";
import Frame from "@/components/ui/Frame";
import { RankedBars, Sparkline, SplitBar } from "@/components/ui/InsightBars";
import {
  ANCHORS,
  DEEP_SCALE,
  MID_SCALE,
  READ_SCALE,
  gridSlots,
  slotCentre,
  useCamera,
  useFit,
  useViewport,
  type Point,
} from "../world";
import { caseStudies, instagramInsights, music, photography, type CaseStudy } from "@/lib/data";

const CARD_W = 400;
const CARD_H = 200;

type Item = {
  key: string;
  index: string;
  title: string;
  line: string;
  tint: string;
  detail: (width: number) => ReactNode;
};

const [eleve, magnifly] = caseStudies;

export default function ProjectsRegion() {
  const anchor = ANCHORS.projects;
  const camera = useCamera();
  const fit = useFit();
  const { narrow } = useViewport();

  const items: Item[] = [
    {
      key: "eleve",
      index: "03.1",
      title: eleve.title,
      line: eleve.tagline,
      tint: "rgba(111,181,173,0.14)",
      detail: () => <CaseStudyDetail study={eleve} />,
    },
    {
      key: "magnifly",
      index: "03.2",
      title: magnifly.title,
      line: magnifly.tagline,
      tint: "rgba(138,111,184,0.16)",
      detail: () => <CaseStudyDetail study={magnifly} />,
    },
    {
      key: "insights",
      index: "03.3",
      title: "Proof of Work",
      line: instagramInsights.description,
      tint: "rgba(201,184,255,0.12)",
      detail: (w) => <InsightsDetail width={w} />,
    },
    {
      key: "creative",
      index: "03.4",
      title: "Creative & DJ",
      line: photography.description,
      tint: "rgba(255,191,152,0.12)",
      detail: (w) => <CreativeDetail width={w} />,
    },
  ];

  const introW = fit(640);
  const cardW = narrow ? fit(340) : CARD_W;
  const slots = gridSlots(items.length, narrow ? 1 : 2, cardW, CARD_H, 40);
  const deepW = fit(600);

  return (
    <>
      <RegionCover id="projects" index="03" title="Projects" />

      <Layer anchor={anchor} at={READ_SCALE} dx={-introW / 2} dy={-190} width={introW}>
        <Eyebrow>Projects</Eyebrow>
        <p className="mt-5 font-display text-[34px] leading-[1.2] text-paper">
          Two take-home strategy assignments, the account insights I read every month, and the creative side of the work.
        </p>
      </Layer>

      {items.map((item, i) => {
        const slot = slots[i];
        const centre = slotCentre(anchor, slot, cardW, CARD_H, MID_SCALE);
        return (
          <Layer
            key={item.key}
            anchor={anchor}
            at={MID_SCALE}
            dx={slot.left}
            dy={slot.top}
            width={cardW}
            focus={anchor}
            reach={700}
          >
            <Panel
              as="button"
              label={`Zoom into ${item.title}`}
              onClick={() => camera.flyTo(centre, DEEP_SCALE)}
              tint={item.tint}
              className="flex h-[200px] flex-col"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">{item.index}</p>
              <p className="mt-3 font-display text-[26px] leading-[1.15] text-paper">{item.title}</p>
              <p className="mt-auto line-clamp-2 text-[14px] leading-relaxed text-paper-dim">{item.line}</p>
            </Panel>
          </Layer>
        );
      })}

      {items.map((item, i) => {
        const centre: Point = slotCentre(anchor, slots[i], cardW, CARD_H, MID_SCALE);
        return (
          <Layer
            key={`${item.key}-detail`}
            anchor={centre}
            at={DEEP_SCALE}
            dx={-deepW / 2}
            dy={-260}
            width={deepW}
            focus={centre}
            reach={200}
          >
            {item.detail(deepW)}
          </Layer>
        );
      })}
    </>
  );
}

function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const pdf = study.assets.find((a) => a.type === "pdf");
  return (
    <Panel tint="rgba(111,181,173,0.1)" className="space-y-6">
      <div>
        <Eyebrow className="text-teal">{study.context}</Eyebrow>
        <p className="mt-4 font-display text-[34px] leading-[1.12] text-paper">{study.title}</p>
        <p className="mt-3 text-[16px] leading-relaxed text-paper-dim">{study.tagline}</p>
      </div>

      <ol className="space-y-5">
        {study.stages.map((s, i) => (
          <li key={s.label} className="grid gap-1.5 border-t border-ink-line/70 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
              {String(i + 1).padStart(2, "0")} · {s.label}
            </p>
            <p className="text-[15px] leading-[1.6] text-paper/90">{s.text}</p>
          </li>
        ))}
      </ol>

      {study.creatorGroups && (
        <div className="space-y-3 border-t border-ink-line/70 pt-4">
          <Eyebrow className="text-teal">Shortlisted creators</Eyebrow>
          {study.creatorGroups.map((g) => (
            <p key={g.category} className="text-[14px] leading-relaxed text-paper/85">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-dim">
                {g.category}
                {g.total ? ` (${g.total})` : ""}
              </span>
              <span className="block">{g.entries.map((e) => e.name).join(" · ")}</span>
            </p>
          ))}
        </div>
      )}

      {study.costTable && (
        <div className="overflow-x-auto border-t border-ink-line/70 pt-4">
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">
                {study.costTable.columns.map((c) => (
                  <th key={c} className="pb-2 pr-4 font-normal">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {study.costTable.rows.map((row) => (
                <tr key={row.join("|")} className="border-t border-ink-line/50 text-paper/90">
                  {row.map((cell, j) => (
                    <td key={j} className="py-2 pr-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pdf && (
        <a
          href={pdf.path}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-opacity hover:opacity-90"
        >
          Open full assignment ↗
        </a>
      )}
    </Panel>
  );
}

function InsightsDetail({ width }: { width: number }) {
  const { stats, reelGrid, viewsTrend, audienceSplit, genderSplit, ageRange, contentType, period } = instagramInsights;
  return (
    <Panel tint="rgba(201,184,255,0.1)" className="space-y-6">
      <div>
        <Eyebrow>{instagramInsights.eyebrow}</Eyebrow>
        <p className="mt-3 font-display text-[32px] leading-tight text-paper">{instagramInsights.title}</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim">{period}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-ink-line/70 bg-ink/40 p-4">
            <p className="font-display text-[30px] leading-none text-paper">{s.value}</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">{s.label}</p>
          </div>
        ))}
      </div>

      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">Views over the period</p>
        <Sparkline data={viewsTrend} className="h-14 w-full text-accent" />
      </div>

      <div className="space-y-5">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">{audienceSplit.label}</p>
          <SplitBar a={audienceSplit.a} b={audienceSplit.b} />
        </div>
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">{genderSplit.label}</p>
          <SplitBar a={genderSplit.a} b={genderSplit.b} />
        </div>
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">Age range</p>
          <RankedBars items={ageRange.map((r) => ({ label: r.label, value: r.value }))} maxValue={100} />
        </div>
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-dim">Content type</p>
          <RankedBars items={contentType.map((r) => ({ label: r.label, value: r.value }))} maxValue={100} />
        </div>
      </div>

      <Frame
        src={reelGrid.path}
        alt={reelGrid.label}
        label={reelGrid.label}
        sizes={`${width}px`}
        className="aspect-[4/3] w-full rounded-2xl"
      />
    </Panel>
  );
}

function CreativeDetail({ width }: { width: number }) {
  const tileW = (width - 56 - 16) / 3;
  return (
    <Panel tint="rgba(255,191,152,0.1)" className="space-y-6">
      <div>
        <Eyebrow className="text-peach">{photography.eyebrow}</Eyebrow>
        <p className="mt-3 font-display text-[32px] leading-tight text-paper">{photography.title}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-paper-dim">{photography.description}</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {photography.categories.map((c, i) => (
          <Frame
            key={c.key}
            src={c.path}
            alt={`${c.label} photograph`}
            label={c.label}
            sizes={`${Math.round(tileW)}px`}
            className={`aspect-[4/5] w-full rounded-xl ${i % 2 ? "translate-y-3" : ""}`}
          />
        ))}
      </div>

      <div className="border-t border-ink-line/70 pt-5">
        <Eyebrow className="text-peach">{music.eyebrow}</Eyebrow>
        <p className="mt-3 font-display text-[28px] leading-tight text-paper">{music.title}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-paper-dim">{music.description}</p>
        <Frame
          src={music.poster}
          alt="DJing"
          label="DJing"
          sizes={`${width - 56}px`}
          className="mt-4 aspect-video w-full rounded-2xl"
        />
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim">Video coming soon</p>
      </div>
    </Panel>
  );
}
