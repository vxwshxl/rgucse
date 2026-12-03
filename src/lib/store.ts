"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { todayKey } from "./utils";

type State = {
  xp: number;
  goal: number;
  daily: { day: string; xp: number };
  streak: { count: number; last: string };
  /** Questions you said you can write from memory, keyed "subject:questionId". */
  known: Record<string, true>;
  sound: boolean;
  /** 1-hour plan per subject: when the timer started, and topics ticked off. */
  crash: Record<string, { startedAt: number | null; done: Record<string, true> }>;
  startCrash: (subject: string, at: number | null) => void;
  toggleCrashTopic: (subject: string, topic: string) => void;
  earnXp: (xp: number) => void;
  setKnown: (key: string, on: boolean, xp?: number) => void;
  setGoal: (g: number) => void;
  toggleSound: () => void;
  reset: () => void;
};

function bumpStreak(streak: State["streak"]): State["streak"] {
  const today = todayKey();
  if (streak.last === today) return streak;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return { count: streak.last === todayKey(y) ? streak.count + 1 : 1, last: today };
}

function addXp(s: State, xp: number) {
  const today = todayKey();
  const daily = s.daily.day === today ? { day: today, xp: s.daily.xp + xp } : { day: today, xp };
  return { xp: s.xp + xp, daily, streak: bumpStreak(s.streak) };
}

const initial = {
  xp: 0,
  goal: 50,
  daily: { day: "", xp: 0 },
  streak: { count: 0, last: "" },
  known: {} as Record<string, true>,
  sound: true,
  crash: {} as State["crash"],
};

export const useProgress = create<State>()(
  persist(
    (set) => ({
      ...initial,
      earnXp: (xp) => set((s) => addXp(s, xp)),
      setKnown: (key, on, xp = 0) =>
        set((s) => {
          const known = { ...s.known };
          if (on) known[key] = true;
          else delete known[key];
          // XP only the first time a question is marked known.
          return on && !s.known[key] && xp ? { known, ...addXp(s, xp) } : { known };
        }),
      startCrash: (subject, at) => set((s) => ({ crash: { ...s.crash, [subject]: { done: s.crash[subject]?.done ?? {}, startedAt: at } } })),
      toggleCrashTopic: (subject, topic) =>
        set((s) => {
          const cur = s.crash[subject] ?? { startedAt: null, done: {} };
          const done = { ...cur.done };
          const on = !done[topic];
          if (on) done[topic] = true;
          else delete done[topic];
          return { crash: { ...s.crash, [subject]: { ...cur, done } }, ...(on ? addXp(s, 10) : {}) };
        }),
      setGoal: (goal) => set({ goal }),
      toggleSound: () => set((s) => ({ sound: !s.sound })),
      reset: () => set(initial),
    }),
    { name: "rgucse-progress", skipHydration: true },
  ),
);

export function useTodayXp() {
  return useProgress((s) => (typeof window !== "undefined" && s.daily.day === todayKey() ? s.daily.xp : 0));
}

export function useLiveStreak() {
  return useProgress((s) => {
    if (typeof window === "undefined" || !s.streak.last) return 0;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    return s.streak.last === todayKey() || s.streak.last === todayKey(y) ? s.streak.count : 0;
  });
}
