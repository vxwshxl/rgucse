"use client";

// Shared drawing helpers for the Data Communication visuals: axes, waveforms, bit cells.
import { cn } from "@/lib/utils";

export const AX = "var(--ds-border-strong)";
export const GRID = "var(--ds-border)";
export const ACC = "var(--ds-accent)";
export const T = { fontSize: 10, fontWeight: 800, fill: "currentColor" } as const;

export const lin = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
export const fmt = (n: number, d = 2) => (Math.round(n * 10 ** d) / 10 ** d).toString();

/** SVG path of y = fn(t) for t in [t0, t1], mapped by sx / sy. */
export function wave(fn: (t: number) => number, t0: number, t1: number, sx: (t: number) => number, sy: (v: number) => number, n = 240) {
  let d = "";
  for (let k = 0; k <= n; k++) {
    const t = t0 + ((t1 - t0) * k) / n;
    d += `${k ? "L" : "M"}${sx(t).toFixed(1)} ${sy(fn(t)).toFixed(1)}`;
  }
  return d;
}

/** A step waveform from levels per cell (each cell may hold several half-levels). */
export function steps(levels: number[][], x0: number, cell: number, sy: (v: number) => number) {
  let d = "";
  let x = x0;
  let first = true;
  for (const cellLv of levels) {
    const w = cell / cellLv.length;
    for (const v of cellLv) {
      const y = sy(v).toFixed(1);
      d += first ? `M${x} ${y}` : `L${x} ${y}`;
      d += `L${x + w} ${y}`;
      x += w;
      first = false;
    }
  }
  return d;
}

/** A time axis with a zero line and optional label. */
export function TimeAxis({ x0, x1, y, label = "time →" }: { x0: number; x1: number; y: number; label?: string }) {
  return (
    <g className="text-secondary-fg">
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={GRID} strokeWidth={1.5} strokeDasharray="3 4" />
      <text x={x1} y={y - 4} textAnchor="end" {...T} fontSize={9}>
        {label}
      </text>
    </g>
  );
}

export function Axes({ x0, y0, x1, y1, xl, yl }: { x0: number; y0: number; x1: number; y1: number; xl?: string; yl?: string }) {
  return (
    <g className="text-secondary-fg">
      <line x1={x0} y1={y1} x2={x1} y2={y1} stroke={AX} strokeWidth={2} />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth={2} />
      {xl && (
        <text x={x1} y={y1 - 6} textAnchor="end" {...T}>
          {xl}
        </text>
      )}
      {yl && (
        <text x={x0 - 30} y={(y0 + y1) / 2} textAnchor="middle" transform={`rotate(-90 ${x0 - 30} ${(y0 + y1) / 2})`} {...T}>
          {yl}
        </text>
      )}
    </g>
  );
}

export function Stat({ label, value, tone, sub }: { label: string; value: React.ReactNode; tone?: "good" | "bad" | "accent"; sub?: string }) {
  return (
    <div className={cn("rounded-lg border-2 px-2.5 py-1.5", tone === "bad" ? "border-danger bg-danger-subtle" : tone === "good" ? "border-success bg-success-subtle" : tone === "accent" ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
      <p className="text-[10px] font-extrabold uppercase tracking-wide text-secondary-fg">{label}</p>
      <p className="text-lg font-extrabold tabular-nums leading-tight">{value}</p>
      {sub && <p className="text-[10px] font-bold text-secondary-fg">{sub}</p>}
    </div>
  );
}

/** A row of bit cells; `mark` colours some cells (e.g. flipped or parity bits). */
export function Bits({ bits, mark, tone = "accent", label, className, onFlip }: { bits: string; mark?: (i: number) => boolean; tone?: "accent" | "bad" | "good" | "warn"; label?: string; className?: string; onFlip?: (i: number) => void }) {
  const toneCls = tone === "bad" ? "border-danger bg-danger-subtle text-danger" : tone === "good" ? "border-success bg-success-subtle text-success" : tone === "warn" ? "border-(--ds-hue-orange) text-(--ds-hue-orange)" : "border-(--ds-accent) bg-accent-subtle text-primary";
  return (
    <div className={cn("flex flex-wrap items-center gap-1", className)}>
      {label && <span className="mr-1 min-w-16 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">{label}</span>}
      {bits.split("").map((b, i) => {
        const cls = cn("grid size-7 place-items-center rounded-md border-2 font-mono text-sm font-extrabold tabular-nums transition-colors duration-300", mark?.(i) ? toneCls : "border-border");
        return onFlip ? (
          <button key={i} type="button" onClick={() => onFlip(i)} className={cn(cls, "hover:border-(--ds-accent)")} aria-label={`Bit ${i + 1}: ${b}. Flip it`}>
            {b}
          </button>
        ) : (
          <span key={i} className={cls}>
            {b}
          </span>
        );
      })}
    </div>
  );
}

/** The note under a figure that explains the current option. */
export function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-2 rounded-lg bg-subtle px-3 py-2 text-sm leading-snug" aria-live="polite">
      {children}
    </p>
  );
}

/** A small labelled arrow-head marker set, one id per figure instance. */
export function ArrowDefs({ id, color = AX }: { id: string; color?: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill={color} />
      </marker>
    </defs>
  );
}
