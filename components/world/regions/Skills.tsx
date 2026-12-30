"use client";

import Layer from "../Layer";
import { Eyebrow, Panel, RegionCover } from "../Common";
import { ANCHORS, MID_SCALE, READ_SCALE, gridSlots, useFit, useViewport } from "../world";
import { skills } from "@/lib/data";

const TINTS = ["rgba(255,191,152,0.12)", "rgba(111,181,173,0.13)", "rgba(201,184,255,0.13)"];
const CARD_W = 420;
const CARD_H = 330;

export default function SkillsRegion() {
  const anchor = ANCHORS.skills;
  const fit = useFit();
  const { narrow } = useViewport();

  const introW = fit(640);
  const cardW = narrow ? fit(340) : CARD_W;
  const slots = gridSlots(skills.categories.length, narrow ? 1 : 3, cardW, CARD_H, 40);
  const toolsW = narrow ? fit(340) : fit(1320);
  const toolsTop = narrow ? slots[slots.length - 1].top + CARD_H + 30 : slots[0].top + CARD_H + 40;

  return (
    <>
      <RegionCover id="skills" index="04" title="Skills" />

      <Layer anchor={anchor} at={READ_SCALE} dx={-introW / 2} dy={-190} width={introW}>
        <Eyebrow>{skills.eyebrow}</Eyebrow>
        <p className="mt-5 font-display text-[34px] leading-[1.2] text-paper">
          Strategy, analytics and creative, working as one brief.
        </p>
      </Layer>

      {skills.categories.map((cat, i) => (
        <Layer
          key={cat.key}
          anchor={anchor}
          at={MID_SCALE}
          dx={slots[i].left}
          dy={slots[i].top}
          width={cardW}
          focus={anchor}
          reach={700}
        >
          <Panel tint={TINTS[i]}>
            <Eyebrow className="text-paper">{cat.label}</Eyebrow>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-ink-line bg-ink/50 px-3 py-1.5 text-[13px] leading-snug text-paper/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Panel>
        </Layer>
      ))}

      <Layer
        anchor={anchor}
        at={MID_SCALE}
        dx={-toolsW / 2}
        dy={toolsTop}
        width={toolsW}
        focus={anchor}
        reach={700}
      >
        <Panel tint="rgba(239,217,168,0.08)">
          <Eyebrow className="text-champagne">Tools I use</Eyebrow>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {skills.tools.map((t) => (
              <li key={t} className="font-display text-[24px] leading-snug text-paper">
                {t}
              </li>
            ))}
          </ul>
        </Panel>
      </Layer>
    </>
  );
}
