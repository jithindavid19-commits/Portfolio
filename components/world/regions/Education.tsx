"use client";

import Layer from "../Layer";
import { Eyebrow, Panel, RegionCover } from "../Common";
import { ANCHORS, MID_SCALE, READ_SCALE, gridSlots, useFit, useViewport } from "../world";
import { certifications, education } from "@/lib/data";

const CARD_W = 420;
const CARD_H = 300;

export default function EducationRegion() {
  const anchor = ANCHORS.education;
  const fit = useFit();
  const { narrow } = useViewport();

  const introW = fit(640);
  const cardW = narrow ? fit(340) : CARD_W;
  const slots = gridSlots(education.length, narrow ? 1 : 2, cardW, CARD_H, 40);
  const lastRowTop = slots[slots.length - 1].top;
  const certW = narrow ? fit(340) : fit(880);
  const certTop = lastRowTop + CARD_H + 30;

  return (
    <>
      <RegionCover id="education" index="05" title="Education" />

      <Layer anchor={anchor} at={READ_SCALE} dx={-introW / 2} dy={-190} width={introW}>
        <Eyebrow>Education</Eyebrow>
        <p className="mt-5 font-display text-[34px] leading-[1.2] text-paper">
          An MSc in Digital Marketing and a BA in Mass Media &amp; Communication, plus four certifications.
        </p>
      </Layer>

      {education.map((ed, i) => (
        <Layer
          key={ed.degree}
          anchor={anchor}
          at={MID_SCALE}
          dx={slots[i].left}
          dy={slots[i].top}
          width={cardW}
          focus={anchor}
          reach={700}
        >
          <Panel tint={i === 0 ? "rgba(111,181,173,0.14)" : "rgba(138,111,184,0.14)"} className="space-y-3">
            <Eyebrow className="text-teal">{ed.period}</Eyebrow>
            <p className="font-display text-[28px] leading-[1.1] text-paper">{ed.degree}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper-dim">{ed.institution}</p>
            {ed.detail && <p className="pt-2 text-[14px] leading-relaxed text-paper/85">{ed.detail}</p>}
          </Panel>
        </Layer>
      ))}

      <Layer anchor={anchor} at={MID_SCALE} dx={-certW / 2} dy={certTop} width={certW} focus={anchor} reach={700}>
        <Panel tint="rgba(239,217,168,0.08)">
          <Eyebrow className="text-champagne">Certifications</Eyebrow>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {certifications.map((c) => (
              <li key={c} className="flex gap-3 text-[15px] leading-snug text-paper/90">
                <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" aria-hidden />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </Layer>
    </>
  );
}
