"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { useZoomPan } from "./useZoomPan";
import { useZoomNavigator, type LevelId } from "./ZoomNavigator";

type NodeDef = {
  id: LevelId;
  index: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  icon: ReactNode;
};

const NODES: NodeDef[] = [
  {
    id: "about",
    index: "01",
    label: "About Me",
    x: -560,
    y: -200,
    w: 230,
    h: 150,
    icon: <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2.5c-4.4 0-8 2.2-8 5v1.5h16V19.5c0-2.8-3.6-5-8-5Z" />,
  },
  {
    id: "experience",
    index: "02",
    label: "Experience",
    x: 500,
    y: -270,
    w: 230,
    h: 150,
    icon: <path d="M4 7.5h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11Zm3 0V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.5M4 12h16" />,
  },
  {
    id: "projects",
    index: "03",
    label: "Projects",
    x: 660,
    y: 190,
    w: 270,
    h: 190,
    icon: <path d="M3.5 7.5 12 3l8.5 4.5L12 12 3.5 7.5Zm0 0V16L12 20.5M20.5 7.5V16L12 20.5M12 12v8.5" />,
  },
  {
    id: "skills",
    index: "04",
    label: "Skills",
    x: -70,
    y: 430,
    w: 230,
    h: 150,
    icon: <path d="M12 2.5 14.5 9l7 .6-5.3 4.6 1.6 6.8L12 17.5 5.2 21l1.6-6.8L1.5 9.6l7-.6L12 2.5Z" />,
  },
  {
    id: "education",
    index: "05",
    label: "Education",
    x: -660,
    y: 160,
    w: 230,
    h: 150,
    icon: <path d="M2 8.5 12 4l10 4.5-10 4.5L2 8.5Zm5 2.5v5.5c0 1.5 2.5 3 5 3s5-1.5 5-3V11M20 9v7" />,
  },
  {
    id: "connect",
    index: "06",
    label: "Let's Connect",
    x: 70,
    y: -520,
    w: 230,
    h: 150,
    icon: <path d="M4 5.5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm0 0 8 7 8-7" />,
  },
];

export default function OverviewCanvas() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { push } = useZoomNavigator();
  const { transform, setTransform } = useZoomPan(stageRef, true);
  const [showHint, setShowHint] = useState(true);

  // Fit the whole constellation inside the viewport on first paint,
  // regardless of screen size, so every node is reachable without panning
  // first on a smaller laptop screen.
  useEffect(() => {
    const maxX = Math.max(...NODES.map((n) => Math.abs(n.x) + n.w / 2));
    const maxY = Math.max(...NODES.map((n) => Math.abs(n.y) + n.h / 2));
    const fitScale = Math.min(
      (window.innerWidth / 2 / maxX) * 0.92,
      (window.innerHeight / 2 / maxY) * 0.92,
      1
    );
    setTransform({ x: 0, y: 0, scale: fitScale });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      key="overview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 overflow-hidden bg-ink"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-paper) 1px, transparent 1px), linear-gradient(90deg, var(--color-paper) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden
      />

      <div
        ref={stageRef}
        className="zoom-surface absolute inset-0"
        onPointerDown={() => setShowHint(false)}
        onWheel={() => setShowHint(false)}
      >
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
            transformOrigin: "0 0",
          }}
        >
          {/* connecting lines from center to each node — reinforces the
              "spatial map" reading of the canvas */}
          <svg
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
            width="1"
            height="1"
            aria-hidden
          >
            {NODES.map((n) => (
              <line
                key={n.id}
                x1={0}
                y1={0}
                x2={n.x}
                y2={n.y}
                stroke="var(--color-ink-line)"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
            ))}
          </svg>

          {/* centerpiece — name + photo */}
          <div className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-5 text-center">
            <div className="relative h-40 w-40 overflow-hidden rounded-full ring-2 ring-ink-line md:h-48 md:w-48">
              <Image
                src="/assets/photography/portrait.jpg"
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="200px"
                className="object-cover"
              />
              <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-accent/40" />
            </div>
            <div>
              <h1 className="font-display text-4xl font-medium tracking-tight text-paper md:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                {profile.role}
              </p>
            </div>
          </div>

          {NODES.map((n) => (
            <motion.button
              key={n.id}
              type="button"
              data-zoom-node
              layoutId={`node-${n.id}`}
              onClick={() => push(n.id)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="panel group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-start justify-between rounded-2xl p-5 text-left shadow-[0_20px_60px_-25px_rgba(0,0,0,0.6)] transition-colors hover:border-accent"
              style={{ left: n.x, top: n.y, width: n.w, height: n.h }}
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {n.index}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-paper-dim transition-colors group-hover:text-accent"
                  aria-hidden
                >
                  {n.icon}
                </svg>
              </div>
              <span className="font-display text-2xl tracking-tight text-paper">{n.label}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-dim opacity-0 transition-opacity group-hover:opacity-100">
                Click to zoom in →
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {showHint && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="pointer-events-none fixed bottom-7 left-1/2 w-full max-w-[90vw] -translate-x-1/2 px-4 text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-paper-dim sm:w-auto sm:max-w-none sm:whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]"
        >
          Scroll or pinch to explore · Click a node to zoom in
        </motion.p>
      )}
    </motion.div>
  );
}
