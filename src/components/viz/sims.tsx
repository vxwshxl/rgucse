"use client";

import { useState } from "react";
import { avg, bankers, diskPath, fit, pageReplace, schedule, stats, type DiskAlgo, type FitAlgo, type PRAlgo, type Proc, type SchedAlgo } from "./algo";
import { Controls, Fig, MiniTable, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ================================================================== CPU scheduling */

const SCHED_NAME: Record<SchedAlgo, string> = { fcfs: "FCFS", sjf: "SJF", srtf: "SRTF (pre-emptive SJF)", rr: "Round Robin", prio: "Priority" };
const WHY: Record<SchedAlgo, string> = {
  fcfs: "it arrived first: FCFS runs jobs in arrival order, each to completion",
  sjf: "it has the shortest burst among the ready jobs (non-pre-emptive: it runs to completion)",
  srtf: "it has the shortest remaining time right now; a shorter arrival would pre-empt it",
  rr: "it is next in the ready queue and gets at most one time quantum",
  prio: "it has the highest priority (smallest number) among the ready jobs",
};

export function Scheduler({ procs, algos, q = 4 }: { procs: Proc[]; algos: SchedAlgo[]; q?: number }) {
  const [algo, setAlgo] = useState(algos[0]!);
  return (
    <Fig
      title={`Gantt chart simulator${algos.includes("rr") ? ` · quantum = ${q}` : ""}`}
      hint="Formulas: Turnaround time (TAT) = Completion − Arrival. Waiting time (WT) = TAT − Burst. Draw the Gantt chart first, then fill the table."
    >
      <Seg label="Algorithm" value={algo} onChange={setAlgo} options={algos.map((a) => ({ v: a, l: SCHED_NAME[a] }))} />
      <Gantt key={algo} procs={procs} algo={algo} q={q} />
    </Fig>
  );
}

function Gantt({ procs, algo, q }: { procs: Proc[]; algo: SchedAlgo; q: number }) {
  const slices = schedule(procs, algo, q);
  const st = stats(procs, slices);
  const [p, ref] = usePlayer(slices.length, { ms: 900 });
  const end = slices[slices.length - 1]!.e;
  const now = slices[p.i]!;
  const idx = (id: string) => procs.findIndex((x) => x.id === id);
  const shownT = now.e;
  const fin = (id: string) => st.find((s) => s.id === id)!.ct <= shownT;
  const all = p.i === slices.length - 1;
  return (
    <div ref={ref}>
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[420px]">
          <div className="flex h-11 overflow-hidden rounded-lg border-2 border-border">
            {slices.map((s, k) => (
              <div
                key={k}
                className={cn("grid place-items-center border-r-2 border-background text-xs font-extrabold text-white transition-opacity duration-500 last:border-r-0", k > p.i && "opacity-0", k === p.i && "ring-2 ring-inset ring-white/70")}
                style={{ flexGrow: s.e - s.s, flexBasis: 0, background: s.id === "idle" ? "var(--ds-border-strong)" : pc(idx(s.id)) }}
              >
                {s.id === "idle" ? "idle" : s.id}
              </div>
            ))}
          </div>
          <div className="relative mt-1 h-4 text-[10px] font-extrabold tabular-nums text-secondary-fg">
            {[0, ...slices.map((s) => s.e)].map((t, k) => (
              <span key={k} className={cn("absolute transition-opacity duration-500", t === 0 ? "" : t === end ? "-translate-x-full" : "-translate-x-1/2", k > p.i + 1 && "opacity-0")} style={{ left: `${(t / end) * 100}%` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2">
        <MiniTable
          head={["Process", "Arrival", "Burst", "Completion", "TAT", "Waiting"]}
          rows={st.map((s) => [s.id, s.at, s.bt, fin(s.id) ? s.ct : "–", fin(s.id) ? s.tat : "–", fin(s.id) ? s.wt : "–"])}
          hi={now.id === "idle" ? undefined : idx(now.id)}
          foot={all ? ["Average", "", "", "", avg(st.map((s) => s.tat)), avg(st.map((s) => s.wt))] : undefined}
        />
      </div>
      <Controls p={p}>
        <strong className="font-extrabold tabular-nums">
          t = {now.s} → {now.e}:
        </strong>{" "}
        {now.id === "idle" ? "the CPU is idle: nothing has arrived yet." : `${now.id} runs because ${WHY[algo]}.`}
        {all && (
          <span className="mt-1 block font-extrabold text-primary">
            Average waiting time = {avg(st.map((s) => s.wt))} · average turnaround = {avg(st.map((s) => s.tat))}
          </span>
        )}
      </Controls>
    </div>
  );
}

/* ================================================================== Page replacement */

const PR_NAME: Record<PRAlgo, string> = { fifo: "FIFO", lru: "LRU", opt: "Optimal" };
const PR_WHY: Record<PRAlgo, string> = {
  fifo: "replace the page that came in first (oldest)",
  lru: "replace the page not used for the longest time in the past",
  opt: "replace the page that will not be used for the longest time in the future",
};

export function PageReplace({ refs, frames = 3, algos = ["fifo", "lru", "opt"] }: { refs: number[]; frames?: number; algos?: PRAlgo[] }) {
  const [algo, setAlgo] = useState(algos[0]!);
  return (
    <Fig title={`Page replacement · ${frames} frames`} hint="Red column = page fault (page not in memory). Green = hit. The highlighted cell is where the new page went.">
      <Seg label="Algorithm" value={algo} onChange={setAlgo} options={algos.map((a) => ({ v: a, l: PR_NAME[a] }))} />
      <Frames key={algo} refs={refs} n={frames} algo={algo} />
    </Fig>
  );
}

function Frames({ refs, n, algo }: { refs: number[]; n: number; algo: PRAlgo }) {
  const steps = pageReplace(refs, n, algo);
  const [p, ref] = usePlayer(steps.length, { ms: 650 });
  const faults = steps.slice(0, p.i + 1).filter((s) => s.fault).length;
  const cur = steps[p.i]!;
  const prev = steps[p.i - 1];
  const out = cur.fault && prev && prev.frames[cur.slot!] != null ? prev.frames[cur.slot!] : null;
  return (
    <div ref={ref}>
      <div className="overflow-x-auto pb-1">
        <table className="mx-auto border-separate border-spacing-0.5 text-center text-xs font-extrabold tabular-nums">
          <thead>
            <tr>
              <th className="pr-1 text-left text-[10px] uppercase text-secondary-fg">Ref</th>
              {steps.map((s, k) => (
                <th key={k} className={cn("h-7 w-7 rounded-md transition-colors duration-300", k === p.i ? "bg-primary text-primary-foreground" : "text-foreground", k > p.i && "opacity-30")}>
                  {s.ref}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: n }, (_, f) => (
              <tr key={f}>
                <td className="pr-1 text-left text-[10px] uppercase text-secondary-fg">F{f + 1}</td>
                {steps.map((s, k) => (
                  <td
                    key={k}
                    className={cn(
                      "h-7 w-7 rounded-md border-2 transition-all duration-300",
                      k > p.i ? "border-transparent text-transparent" : s.slot === f && s.fault ? "border-danger bg-danger-subtle" : s.slot === f ? "border-success bg-success-subtle" : "border-border",
                    )}
                  >
                    {k <= p.i ? (s.frames[f] ?? "") : ""}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {steps.map((s, k) => (
                <td key={k} className={cn("h-5 text-[10px]", k > p.i ? "text-transparent" : s.fault ? "text-danger" : "text-success")}>
                  {s.fault ? "F" : "H"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <Controls p={p}>
        <strong className="font-extrabold">Page {cur.ref}:</strong>{" "}
        {cur.fault ? (out != null ? `fault. Memory is full, so ${PR_WHY[algo]}: page ${out} goes out, ${cur.ref} comes in.` : `fault. A frame is still empty, so ${cur.ref} is loaded into it.`) : "hit. It is already in memory, nothing to do."}
        <span className="mt-1 block font-extrabold text-primary tabular-nums">
          Faults so far: {faults} · hits: {p.i + 1 - faults}
          {p.i === steps.length - 1 ? ` · fault ratio ${faults}/${steps.length}` : ""}
        </span>
      </Controls>
    </div>
  );
}

/* ================================================================== Disk scheduling */

const DISK_NAME: Record<DiskAlgo, string> = { fcfs: "FCFS", sstf: "SSTF", scan: "SCAN", cscan: "C-SCAN" };
const DISK_WHY: Record<DiskAlgo, string> = {
  fcfs: "next request in the order it arrived",
  sstf: "the pending request closest to the head",
  scan: "keep going in the same direction (elevator); reverse at the end of the disk",
  cscan: "sweep one way only; at the end jump back to cylinder 0 without serving",
};

export function DiskSched({ queue, head, algos = ["fcfs", "sstf", "scan", "cscan"], max = 199 }: { queue: number[]; head: number; algos?: DiskAlgo[]; max?: number }) {
  const [algo, setAlgo] = useState(algos[0]!);
  return (
    <Fig title={`Disk head movement · queue ${queue.join(", ")} · head at ${head}`} hint={`Cylinders 0–${max}. Total head movement = sum of the distances between consecutive positions; lower is better.`}>
      <Seg label="Algorithm" value={algo} onChange={setAlgo} options={algos.map((a) => ({ v: a, l: DISK_NAME[a] }))} />
      <HeadChart key={algo} queue={queue} head={head} algo={algo} max={max} />
    </Fig>
  );
}

function HeadChart({ queue, head, algo, max }: { queue: number[]; head: number; algo: DiskAlgo; max: number }) {
  const { path, total } = diskPath(queue, head, algo, max);
  const [p, ref] = usePlayer(path.length, { ms: 700 });
  const W = 520;
  const rowH = 24;
  const H = path.length * rowH + 30;
  const x = (c: number) => 16 + (c / max) * (W - 32);
  const y = (k: number) => 28 + k * rowH;
  const sofar = path.slice(1, p.i + 1).reduce((s, c, k) => s + Math.abs(c - path[k]!), 0);
  const ticks = [0, ...[...new Set([...queue, head])].sort((a, b) => a - b), max];
  const jump = algo === "cscan" ? path.indexOf(0) : -1;
  return (
    <div ref={ref}>
      <div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${DISK_NAME[algo]} head path: ${path.join(" → ")}, total ${total} cylinders`}>
          <line x1={x(0)} x2={x(max)} y1={14} y2={14} stroke="var(--ds-border-strong)" strokeWidth={2} />
          {ticks.map((c) => (
            <g key={c}>
              <line x1={x(c)} x2={x(c)} y1={10} y2={18} stroke="var(--ds-border-strong)" strokeWidth={2} />
              <line x1={x(c)} x2={x(c)} y1={20} y2={H - 4} stroke="var(--ds-border)" strokeDasharray="2 4" />
              {(c === 0 || c === max || c === head) && (
                <text x={x(c)} y={8} fontSize={10} fontWeight={800} textAnchor="middle" fill="currentColor" className="text-secondary-fg">
                  {c}
                </text>
              )}
            </g>
          ))}
          {path.slice(1).map((c, k) => (
            <line
              key={k}
              x1={x(path[k]!)}
              y1={y(k)}
              x2={x(c)}
              y2={y(k + 1)}
              stroke={k + 1 === jump ? "var(--ds-border-strong)" : "var(--ds-accent)"}
              strokeWidth={3}
              strokeDasharray={k + 1 === jump ? "6 5" : undefined}
              strokeLinecap="round"
              className="transition-opacity duration-300"
              opacity={k < p.i ? 1 : 0}
            />
          ))}
          {path.map((c, k) => (
            <g key={k} className="transition-opacity duration-300" opacity={k <= p.i ? 1 : 0}>
              <circle cx={x(c)} cy={y(k)} r={k === p.i ? 7 : 5} fill={k === 0 ? "var(--ds-hue-orange)" : "var(--ds-accent)"} stroke="var(--ds-bg-elevated)" strokeWidth={2} />
              <text x={x(c) + (c > max * 0.8 ? -10 : 10)} y={y(k) + 4} fontSize={12} fontWeight={800} textAnchor={c > max * 0.8 ? "end" : "start"} fill="currentColor">
                {c}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <Controls p={p}>
        {p.i === 0 ? (
          <>
            <strong className="font-extrabold">Start:</strong> the head is at cylinder {head}.
          </>
        ) : (
          <>
            <strong className="font-extrabold tabular-nums">
              {path[p.i - 1]} → {path[p.i]}
            </strong>{" "}
            ({Math.abs(path[p.i]! - path[p.i - 1]!)} cylinders): {p.i === jump ? "the jump back to the start (C-SCAN serves nothing on the way back)" : DISK_WHY[algo]}.
          </>
        )}
        <span className="mt-1 block font-extrabold text-primary tabular-nums">
          Head movement so far: {sofar}
          {p.i === path.length - 1 ? ` · total = ${total} cylinders${algo === "cscan" ? ` (${total - max} if the return jump is not counted)` : ""}` : ""}
        </span>
      </Controls>
    </div>
  );
}

/* ================================================================== Banker's algorithm */

export function Bankers() {
  const alloc = [
    [0, 1, 0],
    [2, 0, 0],
    [3, 0, 2],
    [2, 1, 1],
    [0, 0, 2],
  ];
  const max = [
    [7, 5, 3],
    [3, 2, 2],
    [9, 0, 2],
    [2, 2, 2],
    [4, 3, 3],
  ];
  const avail = [3, 3, 2];
  const { need, steps, seq } = bankers(alloc, max, avail);
  const [p, ref] = usePlayer(steps.length + 1, { ms: 1300 });
  const s = p.i > 0 ? steps[p.i - 1]! : null;
  const doneSoFar = steps.slice(0, p.i).filter((x) => x.ok).map((x) => x.p);
  const v = (a: number[]) => a.join(" ");
  const work = s ? (s.ok ? s.after : s.work) : avail;
  return (
    <Fig title="Banker's safety algorithm · 5 processes, resources A B C" hint="Need = Max − Allocation. A process can finish if Need ≤ Work; when it finishes it releases its allocation, so Work = Work + Allocation.">
      <div ref={ref}>
        <MiniTable
          head={["", "Allocation", "Max", "Need", "Done"]}
          rows={alloc.map((a, i) => [`P${i}`, v(a), v(max[i]!), v(need[i]!), doneSoFar.includes(i) ? `✓ ${doneSoFar.indexOf(i) + 1}` : ""])}
          hi={s?.p}
        />
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="rounded-lg bg-muted px-2.5 py-1.5 tabular-nums">Available = {v(avail)}</span>
          <span className="rounded-lg bg-primary px-2.5 py-1.5 tabular-nums text-primary-foreground">Work = {v(work)}</span>
          <span className="rounded-lg border-2 border-(--ds-accent) px-2.5 py-1 text-primary">Safe sequence: ⟨{doneSoFar.map((x) => `P${x}`).join(", ") || " "}⟩</span>
        </div>
        <Controls p={p}>
          {!s ? (
            <>
              <strong className="font-extrabold">Start:</strong> Work = Available = ({v(avail)}). Check each unfinished process in turn.
            </>
          ) : s.ok ? (
            <>
              <strong className="font-extrabold">
                P{s.p}: Need ({v(s.need)}) ≤ Work ({v(s.work)}) ✓
              </strong>{" "}
              It can finish and releases ({v(alloc[s.p]!)}), so Work = {v(s.after)}.
            </>
          ) : (
            <>
              <strong className="font-extrabold">
                P{s.p}: Need ({v(s.need)}) ≤ Work ({v(s.work)})? ✗
              </strong>{" "}
              Not enough, skip for now and come back later.
            </>
          )}
          {p.i === steps.length && <span className="mt-1 block font-extrabold text-primary">All finish, so the system is in a SAFE state: ⟨{seq.map((x) => `P${x}`).join(", ")}⟩</span>}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== First / best / worst fit */

const FIT_NAME: Record<FitAlgo, string> = { first: "First fit", best: "Best fit", worst: "Worst fit" };
const FIT_WHY: Record<FitAlgo, string> = { first: "the first hole big enough", best: "the smallest hole big enough", worst: "the largest hole" };

export function Fit({ blocks = [100, 500, 200, 300, 600], procs = [212, 417, 112, 426] }: { blocks?: number[]; procs?: number[] }) {
  const [algo, setAlgo] = useState<FitAlgo>("first");
  return (
    <Fig title={`Memory holes ${blocks.map((b) => `${b}K`).join(", ")} · processes ${procs.map((x) => `${x}K`).join(", ")}`} hint="Coloured = given to a process. Grey stripes = hole left over (free).">
      <Seg label="Strategy" value={algo} onChange={setAlgo} options={(["first", "best", "worst"] as const).map((a) => ({ v: a, l: FIT_NAME[a] }))} />
      <FitBars key={algo} blocks={blocks} procs={procs} algo={algo} />
    </Fig>
  );
}

function FitBars({ blocks, procs, algo }: { blocks: number[]; procs: number[]; algo: FitAlgo }) {
  const steps = fit(blocks, procs, algo);
  const [p, ref] = usePlayer(steps.length + 1, { ms: 1200 });
  const done = steps.slice(0, p.i);
  const cur = p.i > 0 ? steps[p.i - 1]! : null;
  const big = Math.max(...blocks);
  return (
    <div ref={ref}>
      <div className="flex flex-col gap-1.5">
        {blocks.map((b, k) => {
          const parts = done.filter((s) => s.block === k);
          return (
            <div key={k} className="flex items-center gap-2">
              <span className="w-12 shrink-0 text-right text-xs font-extrabold tabular-nums">{b}K</span>
              <div className={cn("flex h-8 overflow-hidden rounded-md border-2 transition-colors duration-300", cur?.block === k ? "border-(--ds-accent)" : "border-border")} style={{ width: `${(b / big) * 100}%` }}>
                {parts.map((s) => (
                  <div key={s.proc} className="grid animate-pop place-items-center text-[10px] font-extrabold text-white" style={{ width: `${(procs[s.proc]! / b) * 100}%`, background: pc(s.proc) }}>
                    P{s.proc + 1}
                  </div>
                ))}
                <div className="flex-1 bg-[repeating-linear-gradient(45deg,var(--ds-bg-muted)_0_5px,transparent_5px_10px)]" />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 flex flex-wrap gap-1.5 text-xs font-extrabold">
        {procs.map((x, k) => {
          const s = done.find((d) => d.proc === k);
          return (
            <span key={k} className={cn("rounded-md px-2 py-1", s ? (s.block == null ? "bg-danger-subtle text-danger" : "text-white") : "bg-muted text-secondary-fg")} style={s && s.block != null ? { background: pc(k) } : undefined}>
              P{k + 1} {x}K{s ? (s.block == null ? " · must wait" : ` → ${blocks[s.block]}K`) : ""}
            </span>
          );
        })}
      </p>
      <Controls p={p}>
        {!cur ? (
          <>
            <strong className="font-extrabold">{FIT_NAME[algo]}:</strong> put each process in {FIT_WHY[algo]}.
          </>
        ) : cur.block == null ? (
          <>
            <strong className="font-extrabold">
              P{cur.proc + 1} ({procs[cur.proc]}K):
            </strong>{" "}
            no single hole is big enough, so it must wait, even though the total free memory ({cur.free.reduce((a, b) => a + b, 0)}K) is more than enough. That is <strong className="font-extrabold">external fragmentation</strong>.
          </>
        ) : (
          <>
            <strong className="font-extrabold">
              P{cur.proc + 1} ({procs[cur.proc]}K) → {blocks[cur.block]}K block:
            </strong>{" "}
            {FIT_WHY[algo]}. {cur.free[cur.block]}K is left over as a hole.
          </>
        )}
      </Controls>
    </div>
  );
}
