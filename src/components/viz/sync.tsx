"use client";

import { Lock, Moon } from "lucide-react";
import { useState } from "react";
import { Controls, Fig, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------ Critical-section structure */
export function CsStructure() {
  const rows = [
    { code: "do {", c: "" },
    { code: "   entry section", c: "var(--ds-hue-orange)", note: "ask permission to enter" },
    { code: "      critical section", c: "var(--ds-hue-red)", note: "touch shared data, one process at a time" },
    { code: "   exit section", c: "var(--ds-hue-green)", note: "release, let a waiting process in" },
    { code: "      remainder section", c: "var(--ds-border-strong)", note: "everything else" },
    { code: "} while (true);", c: "" },
  ];
  return (
    <Fig title="General structure of a process with a critical section">
      <div className="rounded-lg bg-term-bg p-3 font-mono text-[13px] text-term-fg">
        {rows.map((r) => (
          <div key={r.code} className="flex items-center gap-3 whitespace-pre">
            <span className={cn(r.c && "rounded px-1 font-bold")} style={r.c ? { background: r.c, color: "#fff" } : undefined}>
              {r.code}
            </span>
            {r.note && <span className="hidden text-xs text-term-dim sm:inline">{`// ${r.note}`}</span>}
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-1.5 sm:grid-cols-3">
        {[
          ["Mutual exclusion", "only one process in its critical section at a time"],
          ["Progress", "if none is inside, the choice of who enters next cannot be postponed forever"],
          ["Bounded waiting", "a limit on how many times others can enter before a waiting process gets in"],
        ].map(([h, t], k) => (
          <div key={h} className="rounded-lg border-2 border-border p-2 text-xs">
            <p className="font-extrabold text-primary">
              {k + 1}. {h}
            </p>
            <p className="text-secondary-fg">{t}</p>
          </div>
        ))}
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Semaphore guarding a critical section */
type Where = "rem" | "queue" | "cs" | "done";
const SEM: { S: number; at: [Where, Where, Where]; t: string }[] = [
  { S: 1, at: ["rem", "rem", "rem"], t: "Semaphore S = 1 (the critical section is free). P1, P2 and P3 all want to enter." },
  { S: 0, at: ["cs", "rem", "rem"], t: "P1: wait(S) → S = 0. P1 enters the critical section." },
  { S: -1, at: ["cs", "queue", "rem"], t: "P2: wait(S) → S = −1. Negative, so P2 is blocked and put in S's waiting queue (no busy waiting)." },
  { S: -2, at: ["cs", "queue", "queue"], t: "P3: wait(S) → S = −2. P3 also blocks. |S| = number of waiting processes." },
  { S: -1, at: ["done", "cs", "queue"], t: "P1 leaves: signal(S) → S = −1. One waiter (P2) is woken up and enters." },
  { S: 0, at: ["done", "done", "cs"], t: "P2 leaves: signal(S) → S = 0. P3 is woken up and enters." },
  { S: 1, at: ["done", "done", "done"], t: "P3 leaves: signal(S) → S = 1. Free again. Mutual exclusion held the whole time." },
];

export function Semaphore() {
  const [p, ref] = usePlayer(SEM.length, { ms: 1600, start: "start" });
  const s = SEM[p.i]!;
  const zone = (w: Where, title: string, cls: string) => (
    <div className={cn("flex min-h-20 flex-col rounded-xl border-2 p-2", cls)}>
      <p className="mb-1.5 text-[10px] font-extrabold uppercase text-secondary-fg">{title}</p>
      <div className="flex flex-wrap gap-1.5">
        {s.at.map((a, k) =>
          a === w ? (
            <span key={`${k}-${p.i}`} className="grid size-9 animate-pop place-items-center rounded-full text-xs font-extrabold text-white" style={{ background: pc(k) }}>
              P{k + 1}
            </span>
          ) : null,
        )}
      </div>
    </div>
  );
  return (
    <Fig title="A semaphore guarding the critical section" hint="wait(S): S−−; if S < 0, block. signal(S): S++; if S ≤ 0, wake one waiting process.">
      <div ref={ref}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {zone("rem", "Outside", "border-border")}
          {zone("queue", "Blocked queue", "border-dashed border-border")}
          <div className="flex flex-col">{zone("cs", "Critical section (1 at a time)", "border-(--ds-accent) bg-accent-subtle")}</div>
          {zone("done", "Finished", "border-border")}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="rounded-lg bg-primary px-3 py-1.5 text-sm font-extrabold tabular-nums text-primary-foreground">S = {s.S}</span>
          <Lock className="size-4 text-primary" />
        </div>
        <Controls p={p}>{s.t}</Controls>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Race condition */
type RaceRow = { who: 1 | 2; ins: string; r1?: number; r2?: number; c: number; bad?: boolean };
const UNSAFE: RaceRow[] = [
  { who: 1, ins: "R1 = counter", r1: 5, c: 5 },
  { who: 1, ins: "R1 = R1 + 1", r1: 6, c: 5 },
  { who: 2, ins: "R2 = counter", r1: 6, r2: 5, c: 5 },
  { who: 2, ins: "R2 = R2 + 1", r1: 6, r2: 6, c: 5 },
  { who: 2, ins: "counter = R2", r1: 6, r2: 6, c: 6 },
  { who: 1, ins: "counter = R1", r1: 6, r2: 6, c: 6, bad: true },
];
const SAFE: RaceRow[] = [
  { who: 1, ins: "lock(); R1 = counter", r1: 5, c: 5 },
  { who: 1, ins: "R1 = R1 + 1", r1: 6, c: 5 },
  { who: 1, ins: "counter = R1; unlock()", r1: 6, c: 6 },
  { who: 2, ins: "lock(); R2 = counter", r1: 6, r2: 6, c: 6 },
  { who: 2, ins: "R2 = R2 + 1", r1: 6, r2: 7, c: 6 },
  { who: 2, ins: "counter = R2; unlock()", r1: 6, r2: 7, c: 7 },
];

export function Race() {
  const [mode, setMode] = useState<"unsafe" | "safe">("unsafe");
  return (
    <Fig title="counter++ run by two threads at once (counter starts at 5)" hint="counter++ is really three machine instructions: load, add, store. A context switch between them causes the race.">
      <Seg
        label="Mode"
        value={mode}
        onChange={setMode}
        options={[
          { v: "unsafe", l: "No lock (race)" },
          { v: "safe", l: "With a lock" },
        ]}
      />
      <RaceTable key={mode} rows={mode === "unsafe" ? UNSAFE : SAFE} safe={mode === "safe"} />
    </Fig>
  );
}

function RaceTable({ rows, safe }: { rows: RaceRow[]; safe: boolean }) {
  const [p, ref] = usePlayer(rows.length, { ms: 1200 });
  const last = rows[p.i]!;
  return (
    <div ref={ref}>
      <div className="overflow-x-auto rounded-lg border-2 border-border">
        <table className="w-full border-collapse text-xs tabular-nums">
          <thead className="bg-muted">
            <tr>
              <th className="px-2 py-1.5 text-left font-extrabold">Thread 1</th>
              <th className="px-2 py-1.5 text-left font-extrabold">Thread 2</th>
              <th className="px-2 py-1.5 font-extrabold">counter</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {rows.map((r, k) => (
              <tr key={k} className={cn("border-t-2 border-border transition-opacity duration-300", k > p.i && "opacity-0", k === p.i && "bg-accent-subtle")}>
                <td className="px-2 py-1" style={{ color: r.who === 1 ? pc(0) : undefined }}>
                  {r.who === 1 ? r.ins : ""}
                  {r.who === 1 && r.r1 != null && <span className="text-secondary-fg"> → R1={r.r1}</span>}
                </td>
                <td className="px-2 py-1" style={{ color: r.who === 2 ? pc(1) : undefined }}>
                  {r.who === 2 ? r.ins : ""}
                  {r.who === 2 && r.r2 != null && <span className="text-secondary-fg"> → R2={r.r2}</span>}
                </td>
                <td className={cn("px-2 py-1 text-center font-extrabold", r.bad && "text-danger")}>{r.c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Controls p={p}>
        {p.i === rows.length - 1 ? (
          safe ? (
            <span className="font-extrabold text-success">counter = 7 ✓ The lock made load–add–store atomic, so the threads ran one after the other.</span>
          ) : (
            <span className="font-extrabold text-danger">counter = 6 ✗ Two increments, but one was lost: T1 overwrote T2&apos;s update. The result depends on timing: a race condition.</span>
          )
        ) : (
          <>
            Thread {last.who}: <code className="font-mono">{last.ins}</code>
            {!safe && p.i === 2 ? " ← context switch before T1 stored its result!" : ""}
          </>
        )}
      </Controls>
    </div>
  );
}

/* ------------------------------------------------------------ Producer–consumer with semaphores */
type PCs = { buf: number[]; empty: number; full: number; sleep: "" | "P" | "C"; who: "P" | "C"; t: string };

function pcScript(N: number): PCs[] {
  const out: PCs[] = [];
  let buf: number[] = [];
  let empty = N;
  let full = 0;
  let next = 1;
  const produce = (woken = false) => {
    empty--;
    buf = [...buf, next++];
    full++;
    out.push({ buf, empty, full, sleep: "", who: "P", t: `${woken ? "Producer wakes up and continues: " : "Producer: wait(empty) → " + empty + ", wait(mutex), "}puts item ${next - 1} in the buffer, signal(mutex), signal(full) → full = ${full}.` });
  };
  const consume = (wakes = false) => {
    full--;
    const item = buf[0];
    buf = buf.slice(1);
    empty++;
    out.push({ buf, empty, full, sleep: "", who: "C", t: `Consumer: wait(full) → ${full}, wait(mutex), takes item ${item}, signal(mutex), signal(empty) → empty = ${empty}.${wakes ? " This wakes the sleeping producer." : ""}` });
  };
  out.push({ buf, empty, full, sleep: "", who: "P", t: `Start: buffer of ${N} slots. empty = ${N} (free slots), full = 0 (filled slots), mutex = 1.` });
  produce();
  produce();
  consume();
  produce();
  produce();
  produce();
  out.push({ buf, empty, full, sleep: "P", who: "P", t: "Producer: wait(empty) but empty = 0, the buffer is full, so the producer BLOCKS (sleeps)." });
  consume(true);
  produce(true);
  for (let k = 0; k < N; k++) consume();
  out.push({ buf, empty, full, sleep: "C", who: "C", t: "Consumer: wait(full) but full = 0, the buffer is empty, so the consumer BLOCKS until the producer adds an item." });
  return out;
}

export function ProducerConsumer({ N = 4 }: { N?: number }) {
  const steps = pcScript(N);
  const [p, ref] = usePlayer(steps.length, { ms: 1500, start: "start" });
  const s = steps[p.i]!;
  const actor = (who: "P" | "C", name: string) => (
    <div className={cn("flex w-20 shrink-0 flex-col items-center gap-1 rounded-xl border-2 p-2 text-center transition-colors duration-300", s.who === who && !s.sleep ? "border-(--ds-accent) bg-accent-subtle" : "border-border", s.sleep === who && "border-danger bg-danger-subtle")}>
      <span className="grid size-9 place-items-center rounded-full text-sm font-extrabold text-white" style={{ background: who === "P" ? pc(0) : pc(2) }}>
        {s.sleep === who ? <Moon className="size-4" /> : who}
      </span>
      <span className="text-[10px] font-extrabold uppercase">{name}</span>
      <span className="text-[10px] font-bold text-secondary-fg">{s.sleep === who ? "blocked" : s.who === who ? "active" : "waiting turn"}</span>
    </div>
  );
  return (
    <Fig title={`Producer–consumer · bounded buffer of ${N}`} hint="Three semaphores: mutex = 1 (one at a time in the buffer), empty = N (free slots), full = 0 (filled slots).">
      <div ref={ref}>
        <div className="flex items-center gap-2">
          {actor("P", "Producer")}
          <div className="flex flex-1 justify-center gap-1">
            {Array.from({ length: N }, (_, k) => {
              const item = s.buf[k];
              return (
                <div key={k} className="grid h-12 flex-1 place-items-center rounded-lg border-2 border-border bg-subtle">
                  {item != null && (
                    <span key={item} className="grid size-8 animate-pop place-items-center rounded-md text-xs font-extrabold text-white" style={{ background: pc(item + 2) }}>
                      {item}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {actor("C", "Consumer")}
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-1.5 text-xs font-extrabold tabular-nums">
          <span className="rounded-lg bg-muted px-2.5 py-1">mutex = 1</span>
          <span className={cn("rounded-lg px-2.5 py-1", s.empty === 0 ? "bg-danger-subtle text-danger" : "bg-muted")}>empty = {s.empty}</span>
          <span className={cn("rounded-lg px-2.5 py-1", s.full === 0 ? "bg-danger-subtle text-danger" : "bg-muted")}>full = {s.full}</span>
        </div>
        <Controls p={p}>{s.t}</Controls>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Deadlock: resource-allocation graph */
const CONDS = [
  { t: "Mutual exclusion", d: "R1 and R2 have one instance each: only one process can hold each.", on: ["r1p1", "r2p2"] },
  { t: "Hold and wait", d: "P1 holds R1 while waiting for R2 (and P2 holds R2 while waiting for R1).", on: ["r1p1", "p1r2"] },
  { t: "No pre-emption", d: "The OS cannot snatch R2 from P2; P2 must release it voluntarily.", on: ["r2p2"] },
  { t: "Circular wait", d: "P1 → R2 → P2 → R1 → P1: a cycle. All four together = deadlock.", on: ["r1p1", "p1r2", "r2p2", "p2r1"] },
];

export function Rag() {
  const [p, ref] = usePlayer(CONDS.length, { ms: 1800, start: "start" });
  const on = new Set(CONDS[p.i]!.on);
  const edge = (id: string, d: string, label: string, lx: number, ly: number) => (
    <g key={id}>
      <path d={d} fill="none" stroke={on.has(id) ? "var(--ds-danger)" : "var(--ds-border-strong)"} strokeWidth={on.has(id) ? 3.5 : 2.5} markerEnd={`url(#rag-${on.has(id) ? "on" : "off"})`} className={on.has(id) ? "flow-dash" : undefined} />
      <text x={lx} y={ly} fontSize={11} fontWeight={800} textAnchor="middle" fill="currentColor" className="text-secondary-fg">
        {label}
      </text>
    </g>
  );
  const proc = (x: number, y: number, l: string, c: string) => (
    <g>
      <circle cx={x} cy={y} r={26} fill={c} />
      <text x={x} y={y + 5} fontSize={14} fontWeight={800} textAnchor="middle" fill="#fff">
        {l}
      </text>
    </g>
  );
  const res = (x: number, y: number, l: string) => (
    <g>
      <rect x={x - 28} y={y - 24} width={56} height={48} rx={6} fill="var(--ds-bg-elevated)" stroke="currentColor" strokeWidth={2.5} />
      <circle cx={x} cy={y + 6} r={5} fill="currentColor" />
      <text x={x} y={y - 8} fontSize={12} fontWeight={800} textAnchor="middle" fill="currentColor">
        {l}
      </text>
    </g>
  );
  return (
    <Fig title="Resource-allocation graph with a deadlock" hint="Circle = process, box = resource (dot = instance). Resource → process = assigned (holds). Process → resource = request (waits for).">
      <div ref={ref}>
        <svg viewBox="0 0 420 250" className="mx-auto w-full max-w-md" role="img" aria-label="P1 holds R1 and requests R2; P2 holds R2 and requests R1: a cycle, so deadlock">
          <defs>
            {(["on", "off"] as const).map((k) => (
              <marker key={k} id={`rag-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0 L10 5 L0 10 z" fill={k === "on" ? "var(--ds-danger)" : "var(--ds-border-strong)"} />
              </marker>
            ))}
          </defs>
          {edge("r1p1", "M 100 72 L 100 168", "holds", 72, 124)}
          {edge("p1r2", "M 128 196 L 290 196", "waits for", 210, 188)}
          {edge("r2p2", "M 320 168 L 320 74", "holds", 348, 124)}
          {edge("p2r1", "M 292 48 L 130 48", "waits for", 210, 40)}
          {res(100, 48, "R1")}
          {proc(100, 196, "P1", "var(--ds-hue-blue)")}
          {res(320, 196, "R2")}
          {proc(320, 48, "P2", "var(--ds-hue-green)")}
        </svg>
        <div className="mt-1 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {CONDS.map((c, k) => (
            <button key={c.t} type="button" onClick={() => p.go(k)} className={cn("rounded-lg border-2 px-2 py-1.5 text-left text-[11px] font-extrabold transition-colors duration-300", k === p.i ? "border-danger bg-danger-subtle text-danger" : k < p.i ? "border-border text-foreground" : "border-border text-secondary-fg")}>
              {k + 1}. {c.t}
            </button>
          ))}
        </div>
        <Controls p={p}>
          <strong className="font-extrabold">{CONDS[p.i]!.t}:</strong> {CONDS[p.i]!.d}
        </Controls>
      </div>
    </Fig>
  );
}
