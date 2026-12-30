"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type LevelId =
  | "overview"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "connect"
  | "project-eleve"
  | "project-magnifly"
  | "project-instagram"
  | "project-creative";

const LABELS: Record<LevelId, string> = {
  overview: "Overview",
  about: "About Me",
  experience: "Experience",
  projects: "Projects",
  skills: "Skills",
  education: "Education",
  connect: "Let's Connect",
  "project-eleve": "eleve × Airtel",
  "project-magnifly": "Magnifly × Shiamak Davar",
  "project-instagram": "Proof of Work",
  "project-creative": "Creative Work",
};

type ZoomNavigatorApi = {
  stack: LevelId[];
  current: LevelId;
  push: (id: LevelId) => void;
  popTo: (index: number) => void;
  back: () => void;
  labelOf: (id: LevelId) => string;
};

const ZoomNavigatorContext = createContext<ZoomNavigatorApi | null>(null);

export function useZoomNavigator(): ZoomNavigatorApi {
  const ctx = useContext(ZoomNavigatorContext);
  if (!ctx) throw new Error("useZoomNavigator must be used within ZoomNavigatorProvider");
  return ctx;
}

export function ZoomNavigatorProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<LevelId[]>(["overview"]);

  const push = useCallback((id: LevelId) => {
    setStack((s) => (s[s.length - 1] === id ? s : [...s, id]));
  }, []);

  const popTo = useCallback((index: number) => {
    setStack((s) => s.slice(0, Math.max(1, index + 1)));
  }, []);

  const back = useCallback(() => {
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") back();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [back]);

  const value = useMemo(
    () => ({
      stack,
      current: stack[stack.length - 1],
      push,
      popTo,
      back,
      labelOf: (id: LevelId) => LABELS[id],
    }),
    [stack, push, popTo, back]
  );

  return <ZoomNavigatorContext.Provider value={value}>{children}</ZoomNavigatorContext.Provider>;
}
