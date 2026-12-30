"use client";

import { createContext, useContext } from "react";

export type PagerApi = {
  activeIndex: number;
  count: number;
  jump: (index: number) => void;
};

export const PagerContext = createContext<PagerApi | null>(null);

export function usePager(): PagerApi {
  const ctx = useContext(PagerContext);
  if (!ctx) throw new Error("usePager must be used within ChapterPager");
  return ctx;
}
