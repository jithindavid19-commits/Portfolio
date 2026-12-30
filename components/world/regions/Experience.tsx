"use client";

import Layer from "../Layer";
import { Eyebrow, Panel, RegionCover } from "../Common";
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
} from "../world";
import { experience } from "@/lib/data";

const CARD_W = 380;
const CARD_H = 300;

export default function ExperienceRegion() {
  const anchor = ANCHORS.experience;
  const camera = useCamera();
  const fit = useFit();
  const { narrow } = useViewport();

  const introW = fit(640);
  const cardW = narrow ? fit(340) : CARD_W;
  const slots = gridSlots(experience.length, narrow ? 1 : 3, cardW, CARD_H, 40);
  const deepW = fit(560);

  return (
    <>
      <RegionCover id="experience" index="02" title="Experience" />

      {/* Level 1 — the introduction */}
      <Layer anchor={anchor} at={READ_SCALE} dx={-introW / 2} dy={-190} width={introW}>
        <Eyebrow>Experience</Eyebrow>
        <p className="mt-5 font-display text-[34px] leading-[1.2] text-paper">
          Three roles across influencer marketing, campaign delivery and talent operations, 2022 to present.
        </p>
      </Layer>

      {experience.map((job, i) => {
        const slot = slots[i];
        const centre = slotCentre(anchor, slot, cardW, CARD_H, MID_SCALE);
        return (
          <Layer
            key={job.company}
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
              label={`Zoom into ${job.company}`}
              onClick={() => camera.flyTo(centre, DEEP_SCALE)}
              tint="rgba(255,191,152,0.12)"
              className="flex h-[300px] flex-col"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">{job.period}</p>
              <p className="mt-4 font-display text-[30px] leading-[1.1] text-paper">{job.company}</p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-peach">{job.role}</p>
              <p className="mt-auto font-mono text-[10px] uppercase tracking-[0.2em] text-paper-dim">
                {job.bullets.length} achievements · zoom in →
              </p>
            </Panel>
          </Layer>
        );
      })}

      {/* Level 3 — one company in full. Only visible when the camera is on it. */}
      {experience.map((job, i) => {
        const centre = slotCentre(anchor, slots[i], cardW, CARD_H, MID_SCALE);
        return (
          <Layer
            key={`${job.company}-detail`}
            anchor={centre}
            at={DEEP_SCALE}
            dx={-deepW / 2}
            dy={-250}
            width={deepW}
            focus={centre}
            reach={300}
          >
            <Panel tint="rgba(255,191,152,0.1)" className="space-y-5">
              <Eyebrow className="text-peach">{job.role}</Eyebrow>
              <div>
                <p className="font-display text-[38px] leading-[1.05] text-paper">{job.company}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-dim">{job.period}</p>
              </div>
              <ul className="space-y-3.5">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[16px] leading-[1.6] text-paper/90">
                    <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-peach" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </Layer>
        );
      })}
    </>
  );
}
