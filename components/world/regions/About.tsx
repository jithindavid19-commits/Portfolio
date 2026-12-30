"use client";

import Layer from "../Layer";
import { Eyebrow, Panel, RegionCover } from "../Common";
import { ANCHORS, MID_SCALE, READ_SCALE, useFit, useViewport } from "../world";
import { about, profile } from "@/lib/data";

const TINTS = ["rgba(201,184,255,0.16)", "rgba(255,191,152,0.12)", "rgba(111,181,173,0.14)"];

export default function AboutRegion() {
  const anchor = ANCHORS.about;
  const fit = useFit();
  const { narrow } = useViewport();
  const introW = fit(640);

  // Desktop: two paragraphs side by side, the third beneath. Narrow: a column.
  const slots = narrow
    ? [0, 1, 2].map((i) => ({ dx: -fit(340) / 2, dy: -150 + i * 380 }))
    : [
        { dx: -500, dy: -150 },
        { dx: 40, dy: -150 },
        { dx: -230, dy: 200 },
      ];
  const slotW = narrow ? fit(340) : 460;

  return (
    <>
      <RegionCover id="about" index="01" title="About Me" />

      {/* Level 1 — the introduction */}
      <Layer anchor={anchor} at={READ_SCALE} dx={-introW / 2} dy={-190} width={introW}>
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <p className="mt-5 font-display text-[34px] leading-[1.2] text-paper">{about.summary}</p>
      </Layer>

      {/* Level 2 — the detail */}
      {about.paragraphs.map((p, i) => (
        <Layer
          key={i}
          anchor={anchor}
          at={MID_SCALE}
          dx={slots[i].dx}
          dy={slots[i].dy}
          width={slotW}
          focus={anchor}
          reach={700}
        >
          <Panel tint={TINTS[i]}>
            <p className="text-[17px] leading-[1.65] text-paper/90">{p}</p>
          </Panel>
        </Layer>
      ))}

      {/* Level 2 — the practical facts, in the same register */}
      <Layer
        anchor={anchor}
        at={MID_SCALE}
        dx={narrow ? -fit(340) / 2 : 260}
        dy={narrow ? 990 : 200}
        width={narrow ? fit(340) : 460}
        focus={anchor}
        reach={700}
      >
        <Panel tint="rgba(239,217,168,0.1)">
          <Eyebrow className="text-champagne">Based in</Eyebrow>
          <p className="mt-3 font-display text-[28px] leading-tight text-paper">{profile.location}</p>
          <p className="mt-3 text-[15px] text-paper-dim">
            Targeting Digital Marketing, Influencer Marketing, Social Media and Content Marketing roles across the UK.
          </p>
        </Panel>
      </Layer>
    </>
  );
}
