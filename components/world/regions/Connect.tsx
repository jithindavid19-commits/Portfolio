"use client";

import Layer from "../Layer";
import { Eyebrow, Panel, RegionCover } from "../Common";
import { ANCHORS, MID_SCALE, READ_SCALE, gridSlots, useFit, useViewport } from "../world";
import { contact, profile } from "@/lib/data";

const LINK_W = 300;
const LINK_H = 150;

export default function ConnectRegion() {
  const anchor = ANCHORS.connect;
  const fit = useFit();
  const { narrow } = useViewport();

  const introW = fit(640);
  const emailW = fit(960);
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`;

  const links = [
    {
      eyebrow: "LinkedIn",
      value: profile.linkedin.label,
      href: profile.linkedin.url,
      tint: "rgba(111,181,173,0.14)",
    },
    {
      eyebrow: "Instagram",
      value: profile.instagram.handle,
      href: profile.instagram.url,
      tint: "rgba(138,111,184,0.16)",
    },
    {
      eyebrow: "Phone · Based in",
      value: `${profile.phone} · ${profile.location}`,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      tint: "rgba(255,191,152,0.12)",
    },
  ];

  const linkW = narrow ? fit(340) : LINK_W;
  const slots = gridSlots(links.length, 3, linkW, LINK_H, 40);

  return (
    <>
      <RegionCover id="connect" index="06" title="Let's Connect" />

      <Layer anchor={anchor} at={READ_SCALE} dx={-introW / 2} dy={-200} width={introW}>
        <Eyebrow>{contact.eyebrow}</Eyebrow>
        <p className="mt-5 font-display text-[60px] leading-[1.02] text-paper">{contact.headline}</p>
        <p className="mt-4 text-[17px] leading-relaxed text-paper-dim">{contact.sub}</p>
      </Layer>

      {/* Level 2 — the way in */}
      <Layer anchor={anchor} at={MID_SCALE} dx={-emailW / 2} dy={-170} width={emailW} focus={anchor} reach={700}>
        <Panel tint="rgba(201,184,255,0.14)" className="text-center">
          <Eyebrow>Email</Eyebrow>
          <a
            href={gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto mt-4 inline-block break-all font-display text-[52px] leading-tight text-paper underline decoration-accent/50 underline-offset-[10px] transition-colors hover:text-accent max-md:text-[30px]"
          >
            {profile.email}
          </a>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim">
            Opens Gmail
          </p>
        </Panel>
      </Layer>

      {links.map((l, i) => (
        <Layer
          key={l.eyebrow}
          anchor={anchor}
          at={MID_SCALE}
          dx={narrow ? -linkW / 2 : slots[i].left}
          dy={narrow ? 260 + i * (LINK_H + 36) : 60}
          width={linkW}
          focus={anchor}
          reach={700}
        >
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="pointer-events-auto block">
            <Panel tint={l.tint} className="h-[150px] transition-transform duration-500 hover:-translate-y-1">
              <Eyebrow className="text-paper-dim">{l.eyebrow}</Eyebrow>
              <p className="mt-4 break-all font-display text-[22px] leading-snug text-paper">{l.value}</p>
            </Panel>
          </a>
        </Layer>
      ))}
    </>
  );
}
