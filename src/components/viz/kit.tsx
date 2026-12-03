"use client";

import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** One colour per process / item, from the subject hues. */
export const PC = ["var(--ds-hue-blue)", "var(--ds-hue-green)", "var(--ds-hue-orange)", "var(--ds-hue-pink)", "var(--ds-hue-teal)", "var(--ds-hue-purple)", "var(--ds-hue-red)", "var(--ds-hue-yellow)"];
export const pc = (i: number) => PC[i % PC.length]!;

/** The frame every visual sits in. */
export function Fig({ title, hint, children, className }: { title: string; hint?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <figure className={cn("viz min-w-0 rounded-xl border-2 border-border bg-elevated p-3 sm:p-4", className)}>
      <figcaption className="mb-3 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-primary">
        <Sparkles className="size-3.5" /> {title}
      </figcaption>
      {children}
      {hint && <p className="mt-3 text-xs font-bold leading-relaxed text-secondary-fg">{hint}</p>}
    </figure>
  );
}

/** A segmented switch (radio group). */
export function Seg<T extends string>({ value, onChange, options, label, className }: { value: T; onChange: (v: T) => void; options: readonly { v: T; l: string }[]; label: string; className?: string }) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("print-hide mb-3 flex flex-wrap gap-1 rounded-xl border-2 border-border p-1", className)}>
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={cn("h-8 flex-1 whitespace-nowrap rounded-lg px-2.5 text-xs font-extrabold text-secondary-fg hover:bg-muted", value === o.v && "bg-primary text-primary-foreground hover:bg-primary")}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

export type Player = { i: number; n: number; running: boolean; play: () => void; pause: () => void; go: (k: number) => void };

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Steps 0..n-1 that play on a timer. Starts on the last step (the finished picture, which is also what prints)
 * or the first; plays once by itself the first time it scrolls into view, unless motion is reduced.
 */
export function usePlayer(n: number, { ms = 1100, start = "end" as "end" | "start" } = {}) {
  const [i, setI] = useState(start === "end" ? n - 1 : 0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const running = playing && i < n - 1;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setI((x) => Math.min(x + 1, n - 1)), ms);
    return () => clearInterval(id);
  }, [running, n, ms]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || n < 2) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        setI(0);
        setPlaying(true);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [n]);

  const p: Player = {
    i,
    n,
    running,
    play: () => {
      if (i >= n - 1) setI(0);
      setPlaying(true);
    },
    pause: () => setPlaying(false),
    go: (k) => {
      setPlaying(false);
      setI(Math.max(0, Math.min(n - 1, k)));
    },
  };
  return [p, ref] as const;
}

/** Play / pause / step controls, plus what the current step means. */
export function Controls({ p, children, className }: { p: Player; children?: React.ReactNode; className?: string }) {
  const btn = "grid size-9 place-items-center rounded-lg border-2 border-border text-secondary-fg hover:bg-muted disabled:opacity-40";
  return (
    <div className={cn("mt-3 flex flex-col gap-2", className)}>
      {children && (
        <div aria-live="polite" className="min-h-10 rounded-lg bg-subtle px-3 py-2 text-sm leading-snug">
          {children}
        </div>
      )}
      <div className="print-hide flex items-center gap-1.5">
        <button type="button" className={btn} onClick={() => p.go(p.i - 1)} disabled={p.i === 0} aria-label="Previous step">
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={p.running ? p.pause : p.play}
          className="ledge flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-extrabold uppercase tracking-wide text-primary-foreground [--ledge:var(--ds-accent-ledge)]"
        >
          {p.running ? <Pause className="size-4" /> : p.i >= p.n - 1 ? <RotateCcw className="size-4" /> : <Play className="size-4" fill="currentColor" />}
          {p.running ? "Pause" : p.i >= p.n - 1 ? "Replay" : "Play"}
        </button>
        <button type="button" className={btn} onClick={() => p.go(p.i + 1)} disabled={p.i >= p.n - 1} aria-label="Next step">
          <ChevronRight className="size-4" />
        </button>
        <span className="ml-auto text-xs font-extrabold tabular-nums text-secondary-fg">
          Step {p.i + 1}/{p.n}
        </span>
      </div>
    </div>
  );
}

export type Step = { t: string; d: string };

/** A chain of steps that lights up one at a time: boot, interrupts, page faults. */
export function FlowSteps({ title, steps, hint, vertical }: { title: string; steps: Step[]; hint?: React.ReactNode; vertical?: boolean }) {
  const [p, ref] = usePlayer(steps.length, { ms: 1600, start: "start" });
  return (
    <Fig title={title} hint={hint}>
      <div ref={ref}>
        <ol className={cn("flex gap-1.5", vertical ? "flex-col" : "flex-wrap items-center")}>
          {steps.map((s, k) => (
            <li key={s.t} className={cn("flex gap-1.5", vertical ? "items-stretch" : "items-center")}>
              <button
                type="button"
                onClick={() => p.go(k)}
                className={cn(
                  "flex items-center gap-2 rounded-lg border-2 px-2.5 py-1.5 text-left text-xs font-extrabold transition-colors duration-300",
                  vertical && "w-full",
                  k === p.i ? "border-(--ds-accent) bg-primary text-primary-foreground" : k < p.i ? "border-(--ds-accent) bg-accent-subtle text-primary" : "border-border text-secondary-fg",
                )}
              >
                <span className={cn("grid size-5 shrink-0 place-items-center rounded-md text-[11px]", k === p.i ? "bg-white/25" : "bg-muted")}>{k + 1}</span>
                {s.t}
              </button>
              {!vertical && k < steps.length - 1 && <ChevronRight className="size-4 shrink-0 text-primary" aria-hidden />}
            </li>
          ))}
        </ol>
        <Controls p={p}>
          <strong className="font-extrabold">
            {p.i + 1}. {steps[p.i]!.t}:
          </strong>{" "}
          {steps[p.i]!.d}
        </Controls>
      </div>
    </Fig>
  );
}

/** A labelled box used in block diagrams. */
export function Box({ children, on, color, className }: { children: React.ReactNode; on?: boolean; color?: string; className?: string }) {
  return (
    <div
      className={cn("rounded-lg border-2 px-2.5 py-1.5 text-center text-xs font-extrabold transition-all duration-300", on ? "scale-[1.04] text-white" : "border-border bg-subtle", className)}
      style={on ? { background: color ?? "var(--ds-accent)", borderColor: color ?? "var(--ds-accent)" } : color ? { borderColor: color } : undefined}
    >
      {children}
    </div>
  );
}

/** A small titled table for simulator results. */
export function MiniTable({ head, rows, hi, foot }: { head: string[]; rows: (string | number)[][]; hi?: number; foot?: (string | number)[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border-2 border-border">
      <table className="w-full border-collapse text-center text-xs tabular-nums">
        <thead className="bg-muted">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-2 py-1.5 font-extrabold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k} className={cn("border-t-2 border-border transition-colors duration-300", hi === k && "bg-accent-subtle")}>
              {r.map((c, j) => (
                <td key={j} className={cn("px-2 py-1", j === 0 && "font-extrabold")}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {foot && (
          <tfoot>
            <tr className="border-t-2 border-border bg-subtle font-extrabold">
              {foot.map((c, j) => (
                <td key={j} className="px-2 py-1">
                  {c}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
