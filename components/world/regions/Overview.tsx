"use client";

import Image from "next/image";
import Layer from "../Layer";
import { profile } from "@/lib/data";

const WORDS = [
  { text: "Creators", x: -560, y: -360, color: "var(--color-peach)", size: 40, delay: "0s" },
  { text: "Strategy", x: 470, y: -430, color: "var(--color-champagne)", size: 34, delay: "-3s" },
  { text: "Culture", x: -600, y: 150, color: "var(--color-teal)", size: 30, delay: "-6s" },
  { text: "Numbers", x: 560, y: 120, color: "var(--color-accent)", size: 44, delay: "-2s" },
  { text: "Story", x: 60, y: 430, color: "var(--color-violet)", size: 38, delay: "-8s" },
];

/** The starting point: the portrait at the centre of the world, your name
 * laid across it, and an atmosphere that the whole world sits inside. */
export default function Overview() {
  return (
    <>
      {/* Atmosphere — part of the world, so zooming reveals the light too. */}
      <Layer anchor={{ x: 0, y: 0 }} at={1} persist forever dx={-1400} dy={-1400} width={2800}>
        <div
          className="h-[2800px] w-[2800px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(201,184,255,0.22), rgba(255,191,152,0.09) 28%, rgba(111,181,173,0.06) 50%, transparent 70%)",
          }}
        />
      </Layer>

      {/* The portrait */}
      <Layer anchor={{ x: 0, y: 0 }} at={1} persist dx={-262} dy={-292} width={524}>
        <div className="relative h-[560px] w-[524px]">
          <div
            className="blob-photo absolute -inset-3"
            style={{
              background: "linear-gradient(135deg, var(--color-accent), var(--color-peach) 55%, var(--color-teal))",
              opacity: 0.9,
              filter: "blur(0.5px)",
            }}
          />
          <div className="blob-photo absolute inset-0 overflow-hidden bg-ink">
            <Image
              src="/assets/photography/portrait.jpg"
              alt="Jithin George"
              fill
              priority
              sizes="524px"
              className="object-cover object-[50%_18%]"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(12,19,48,0.55), transparent 45%)" }}
              aria-hidden
            />
          </div>
        </div>
      </Layer>

      {/* The name, integrated across the lower edge of the portrait */}
      <Layer anchor={{ x: 0, y: 0 }} at={1} persist dx={-340} dy={170} width={680}>
        <h1 className="text-center">
          <span className="block font-display text-[104px] leading-[0.86] tracking-[-0.02em] text-paper drop-shadow-[0_6px_40px_rgba(12,19,48,0.7)]">
            Jithin
          </span>
          <span className="block font-display text-[104px] italic leading-[0.86] tracking-[-0.02em] text-champagne drop-shadow-[0_6px_40px_rgba(12,19,48,0.7)]">
            George
          </span>
        </h1>
        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
          {profile.role}
        </p>
        <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim">
          {profile.positioning}
        </p>
      </Layer>

      {/* Floating typography — words that drift in the open space */}
      {WORDS.map((w) => (
        <Layer key={w.text} anchor={{ x: 0, y: 0 }} at={1} persist dx={w.x} dy={w.y} width={320}>
          <span
            className="block animate-drift whitespace-nowrap font-display italic opacity-80"
            style={{ color: w.color, fontSize: w.size, animationDelay: w.delay }}
          >
            {w.text}
          </span>
        </Layer>
      ))}
    </>
  );
}
