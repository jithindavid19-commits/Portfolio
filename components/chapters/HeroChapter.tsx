"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";
import { usePager } from "@/components/pager/PagerContext";

const TICKER_ITEMS = [
  "Influencer Marketing",
  "Social Strategy",
  "Content Storytelling",
  "Campaign Management",
  "Creator Partnerships",
];

export default function HeroChapter() {
  const { jump } = usePager();

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-ink">
      {/* Ambient holographic blobs — slowly drifting, this is the mood
          that recurs (re-hued per chapter) across the whole site. */}
      <div
        className="pointer-events-none absolute -left-[10%] top-[-10%] h-[60vmax] w-[60vmax] animate-holo-drift rounded-full opacity-25 blur-[110px]"
        style={{ background: "radial-gradient(circle, #22d3ee, transparent 65%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-[15%] bottom-[-15%] h-[65vmax] w-[65vmax] animate-holo-drift rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, #f472b6, transparent 65%)", animationDelay: "-9s" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-paper) 1px, transparent 1px), linear-gradient(90deg, var(--color-paper) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-6 pt-24 md:grid-cols-12 md:gap-8 md:px-10 md:pt-28">
        <div className="order-2 md:order-1 md:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-accent"
          >
            Marketing Executive · Influencer &amp; Content
          </motion.p>

          <h1 className="font-name font-bold leading-[1.05] tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-holo block text-[clamp(2.25rem,8vw,5.25rem)]"
            >
              {profile.name}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-lg text-paper-dim md:text-xl"
          >
            Digital Marketing <span className="text-accent">×</span> Influencer Marketing{" "}
            <span className="text-accent">×</span> Creative Storytelling.
            <br className="hidden sm:block" /> Real campaigns, not just theory.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => jump(3)}
              className="group inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-ink [background-image:var(--gradient-holo)]"
            >
              Explore My Work
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </MagneticButton>
            <MagneticButton
              onClick={() => jump(6)}
              className="inline-flex items-center gap-3 rounded-full border border-ink-line px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-paper transition-colors hover:border-accent hover:text-accent"
            >
              Let&rsquo;s Connect
            </MagneticButton>
          </motion.div>
        </div>

        <div className="order-1 md:order-2 md:col-span-5">
          <HoloPortrait />
        </div>
      </div>

      <div className="relative border-t border-ink-line">
        <div className="no-scrollbar flex overflow-hidden py-4">
          <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span
                key={i}
                className="flex shrink-0 items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-paper-dim"
              >
                {item}
                <span className="text-accent">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The portrait: starts soft and desaturated (a nod to "pixelated/animated"),
 * then racks into focus, with a slow holographic color sheen drifting over
 * it continuously afterward rather than ever sitting fully static. */
function HoloPortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl"
    >
      <motion.div
        initial={{ filter: "blur(22px) saturate(0.2)" }}
        animate={{ filter: "blur(0px) saturate(1)" }}
        transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 scale-105"
      >
        <Image
          src="/assets/photography/portrait.jpg"
          alt="Portrait of Jithin George"
          fill
          priority
          sizes="(max-width: 768px) 80vw, 420px"
          className="object-cover"
        />
      </motion.div>
      <div
        className="pointer-events-none absolute inset-0 animate-holo-drift opacity-30 mix-blend-color"
        style={{ backgroundImage: "var(--gradient-holo)", backgroundSize: "200% 200%" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-paper/10" />
      <span className="pointer-events-none absolute -left-2 -top-2 h-7 w-7 rounded-tl-3xl border-l-2 border-t-2 border-accent" />
      <span className="pointer-events-none absolute -bottom-2 -right-2 h-7 w-7 rounded-br-3xl border-b-2 border-r-2 border-accent" />
    </motion.div>
  );
}
