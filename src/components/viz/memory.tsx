"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Box, Controls, Fig, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

const hatch = "bg-[repeating-linear-gradient(45deg,var(--ds-danger-subtle)_0_5px,transparent_5px_10px)]";

/* ------------------------------------------------------------ Memory hierarchy */
export function Hierarchy() {
  const lv = [
    ["Registers", "< 1 ns", "bytes"],
    ["Cache (L1–L3)", "1–10 ns", "KB–MB"],
    ["Main memory (RAM)", "~100 ns", "GB"],
    ["SSD", "~0.1 ms", "100s of GB"],
    ["Hard disk", "~10 ms", "TB"],
    ["Optical disk / tape", "seconds", "TB+ (archive)"],
  ];
  return (
    <Fig title="Memory hierarchy" hint="Top: fastest, costliest per bit, smallest, volatile. Bottom: slowest, cheapest, largest, non-volatile. Each level caches the one below it.">
      <div className="flex items-stretch gap-2">
        <div className="flex w-6 flex-col items-center justify-between text-[9px] font-extrabold uppercase text-secondary-fg [writing-mode:vertical-rl]">
          <span className="rotate-180">↑ faster · costlier</span>
        </div>
        <div className="flex flex-1 flex-col items-center gap-1">
          {lv.map(([n, t, s], k) => (
            <div
              key={n}
              className="flex animate-rise flex-col items-center rounded-md px-2 py-1 text-center text-white"
              style={{ width: `${46 + k * 10.8}%`, background: pc(k), animationDelay: `${k * 80}ms`, animationFillMode: "backwards" }}
            >
              <span className="text-xs font-extrabold leading-tight">{n}</span>
              <span className="text-[10px] font-bold leading-tight opacity-90">
                {t} · {s}
              </span>
            </div>
          ))}
        </div>
        <div className="flex w-6 flex-col items-center justify-between text-[9px] font-extrabold uppercase text-secondary-fg [writing-mode:vertical-rl]">
          <span>bigger · cheaper ↓</span>
        </div>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Cache hit / miss */
const HIT = [
  { on: [0], t: "CPU asks for the word at address X." },
  { on: [1], t: "Cache checks its tags: X is there. Cache HIT." },
  { on: [0, 1], t: "Word returned in ~1–2 ns. Main memory was never touched." },
];
const MISS = [
  { on: [0], t: "CPU asks for the word at address Y." },
  { on: [1], t: "Cache checks: Y is not there. Cache MISS (miss penalty begins)." },
  { on: [2], t: "The whole block containing Y is fetched from main memory (~100 ns)." },
  { on: [1, 2], t: "The block is copied into the cache, replacing an old block (e.g. LRU)." },
  { on: [0, 1], t: "Word given to the CPU. Next access to Y or its neighbours will hit (locality)." },
];

export function Cache() {
  const [mode, setMode] = useState<"hit" | "miss">("hit");
  return (
    <Fig title="Cache hit vs cache miss" hint="Hit ratio h = hits ÷ total accesses. Effective access time = h × Tcache + (1 − h) × (Tcache + Tmemory).">
      <Seg
        label="Case"
        value={mode}
        onChange={setMode}
        options={[
          { v: "hit", l: "Cache hit" },
          { v: "miss", l: "Cache miss" },
        ]}
      />
      <CacheFlow key={mode} steps={mode === "hit" ? HIT : MISS} miss={mode === "miss"} />
    </Fig>
  );
}

function CacheFlow({ steps, miss }: { steps: { on: number[]; t: string }[]; miss: boolean }) {
  const [p, ref] = usePlayer(steps.length, { ms: 1400, start: "start" });
  const s = steps[p.i]!;
  const names = ["CPU", "Cache", "Main memory"];
  return (
    <div ref={ref}>
      <div className="flex items-center gap-1.5">
        {names.map((n, k) => (
          <div key={n} className="flex flex-1 items-center gap-1.5">
            <Box className="flex-1" on={s.on.includes(k)} color={k === 1 ? (miss && p.i === 1 ? "var(--ds-danger)" : !miss && p.i >= 1 ? "var(--ds-success)" : undefined) : undefined}>
              {n}
            </Box>
            {k < 2 && <ArrowRight className={cn("size-4 shrink-0", k === 1 && !miss ? "text-border" : "text-primary")} />}
          </div>
        ))}
      </div>
      <Controls p={p}>{s.t}</Controls>
    </div>
  );
}

/* ------------------------------------------------------------ Fixed vs variable partitioning */
export function Partition() {
  const [compact, setCompact] = useState(false);
  const fixed = [
    { p: "P1", use: 5 },
    { p: "P2", use: 7 },
    { p: "P3", use: 2 },
    { p: "", use: 0 },
  ];
  const varParts: [string, number][] = compact
    ? [
        ["P1", 6],
        ["P2", 8],
        ["P3", 5],
        ["", 9],
      ]
    : [
        ["P1", 6],
        ["", 3],
        ["P2", 8],
        ["", 4],
        ["P3", 5],
        ["", 2],
      ];
  return (
    <Fig title="Internal vs external fragmentation" hint="Internal: wasted space INSIDE an allocated partition. External: enough free memory in total, but split into holes too small to use. Compaction fixes external fragmentation.">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-xs font-extrabold">Fixed partitions (8 MB each)</p>
          <div className="flex flex-col gap-1">
            <div className="rounded-md bg-muted px-2 py-1 text-center text-[10px] font-extrabold">OS</div>
            {fixed.map((f, k) => (
              <div key={k} className="flex h-9 overflow-hidden rounded-md border-2 border-border">
                {f.use > 0 && (
                  <div className="grid place-items-center text-[10px] font-extrabold text-white" style={{ width: `${(f.use / 8) * 100}%`, background: pc(k) }}>
                    {f.p} {f.use}M
                  </div>
                )}
                <div className={cn("grid flex-1 place-items-center text-[10px] font-extrabold", f.use ? `${hatch} text-danger` : "text-secondary-fg")}>{f.use ? `${8 - f.use}M wasted` : "free 8M"}</div>
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-secondary-fg">
            P3 needs 2 MB but gets a whole 8 MB partition: <strong className="font-extrabold text-danger">6 MB internal fragmentation</strong>.
          </p>
        </div>
        <div>
          <p className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
            Variable partitions
            <button type="button" onClick={() => setCompact((c) => !c)} className="print-hide rounded-md bg-accent-subtle px-2 py-0.5 text-[10px] font-extrabold uppercase text-primary">
              {compact ? "Undo" : "Compact"}
            </button>
          </p>
          <div className="flex flex-col gap-1">
            <div className="rounded-md bg-muted px-2 py-1 text-center text-[10px] font-extrabold">OS</div>
            {varParts.map(([n, s], k) => (
              <div
                key={`${compact}-${k}`}
                className={cn("grid animate-pop place-items-center rounded-md text-[10px] font-extrabold", n ? "text-white" : "border-2 border-dashed border-danger text-danger")}
                style={{ height: `${s * 6 + 6}px`, background: n ? pc(Number(n[1]) - 1) : undefined }}
              >
                {n ? `${n} ${s}M` : `hole ${s}M`}
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-secondary-fg">
            {compact ? (
              <>After compaction the holes merge into one 9 MB block: P4 (7 MB) now fits.</>
            ) : (
              <>
                Free = 3 + 4 + 2 = 9 MB, yet P4 (7 MB) cannot fit in any hole: <strong className="font-extrabold text-danger">external fragmentation</strong>.
              </>
            )}
          </p>
        </div>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Paging address translation (with optional TLB) */
const PAGE = 4;
const PT = [5, 6, 1, 2];
const TLB: [number, number][] = [
  [1, 6],
  [3, 2],
];
const letter = (i: number) => String.fromCharCode(97 + i);

export function Paging({ tlb = false }: { tlb?: boolean }) {
  const [addr, setAddr] = useState(13);
  return (
    <Fig
      title={tlb ? "Address translation with a TLB" : "Paging: logical → physical address"}
      hint={tlb ? "TLB = small fast cache of page-table entries. Hit: frame found in one step. Miss: read the page table in memory (an extra memory access), then add the entry to the TLB." : "Page size = 4 bytes. p = address ÷ 4 (page number), d = address mod 4 (offset). Physical address = f × 4 + d."}
    >
      <div className="print-hide mb-3 flex flex-wrap items-center gap-1">
        <span className="mr-1 text-xs font-extrabold text-secondary-fg">Pick a logical address:</span>
        {Array.from({ length: 16 }, (_, k) => (
          <button key={k} type="button" onClick={() => setAddr(k)} className={cn("size-7 rounded-md text-xs font-extrabold tabular-nums", k === addr ? "bg-primary text-primary-foreground" : "bg-muted text-secondary-fg hover:bg-border")}>
            {k}
          </button>
        ))}
      </div>
      <Translate key={addr} addr={addr} tlb={tlb} />
    </Fig>
  );
}

function Translate({ addr, tlb }: { addr: number; tlb: boolean }) {
  const pg = Math.floor(addr / PAGE);
  const d = addr % PAGE;
  const f = PT[pg]!;
  const phys = f * PAGE + d;
  const hit = TLB.some(([p]) => p === pg);
  type St = { t: string; lm?: boolean; tl?: boolean; pt?: boolean; pm?: boolean };
  const steps: St[] = [
    { t: `Logical address ${addr} = page ${pg}, offset ${d}  (${addr} ÷ 4 = ${pg} remainder ${d}).`, lm: true },
    ...(tlb
      ? hit
        ? [{ t: `Look up page ${pg} in the TLB: HIT. Frame ${f} found immediately (no page-table access).`, tl: true }]
        : [
            { t: `Look up page ${pg} in the TLB: MISS (only pages ${TLB.map(([p]) => p).join(" and ")} are cached).`, tl: true },
            { t: `Read the page table in memory: entry ${pg} → frame ${f}. This entry is now added to the TLB.`, pt: true },
          ]
      : [{ t: `Look up entry ${pg} in the page table → frame ${f}.`, pt: true }]),
    { t: `Physical address = frame × page size + offset = ${f} × 4 + ${d} = ${phys}.`, pm: true },
    { t: `Memory[${phys}] holds '${letter(addr)}', the same byte as logical address ${addr}. ✓`, pm: true },
  ];
  const [p, ref] = usePlayer(steps.length, { ms: 1500, start: "start" });
  const s = steps[p.i]!;
  const hl = "ring-2 ring-(--ds-accent) bg-accent-subtle";
  return (
    <div ref={ref}>
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2 font-mono text-sm font-extrabold">
        <span className={cn("flex overflow-hidden rounded-md border-2 border-border", s.lm && hl)}>
          <span className="px-2 py-1" style={{ background: pc(pg), color: "#fff" }}>
            p={pg}
          </span>
          <span className="px-2 py-1">d={d}</span>
        </span>
        <ArrowRight className="size-4 text-primary" />
        <span className={cn("flex overflow-hidden rounded-md border-2 border-border transition-opacity duration-300", p.i < steps.length - 2 && "opacity-30", s.pm && hl)}>
          <span className="bg-primary px-2 py-1 text-primary-foreground">f={f}</span>
          <span className="px-2 py-1">d={d}</span>
        </span>
        <span className={cn("text-primary transition-opacity duration-300", p.i < steps.length - 2 && "opacity-0")}>= {phys}</span>
      </div>
      <div className={cn("grid gap-3", tlb ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3")}>
        <div>
          <p className="mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">Logical memory</p>
          <div className="flex flex-col gap-0.5">
            {Array.from({ length: 4 }, (_, k) => (
              <div key={k} className="flex items-center gap-1">
                <span className="w-6 text-[9px] font-extrabold text-secondary-fg">pg {k}</span>
                <div className="grid flex-1 grid-cols-4 gap-px">
                  {Array.from({ length: 4 }, (_, j) => {
                    const i = k * 4 + j;
                    return (
                      <span key={j} className={cn("grid h-5 place-items-center rounded-sm font-mono text-[10px] font-extrabold text-white", i === addr && s.lm && "ring-2 ring-foreground")} style={{ background: pc(k), opacity: k === pg ? 1 : 0.45 }}>
                        {letter(i)}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        {tlb && (
          <div>
            <p className="mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">TLB</p>
            <div className={cn("flex flex-col gap-0.5 rounded-md p-0.5", s.tl && (hit ? "ring-2 ring-success" : "ring-2 ring-danger"))}>
              <div className="grid grid-cols-2 text-center text-[9px] font-extrabold uppercase text-secondary-fg">
                <span>page</span>
                <span>frame</span>
              </div>
              {TLB.map(([tp, tf]) => (
                <div key={tp} className={cn("grid grid-cols-2 rounded-sm text-center font-mono text-[11px] font-extrabold", s.tl && tp === pg ? "bg-success text-white" : "bg-muted")}>
                  <span>{tp}</span>
                  <span>{tf}</span>
                </div>
              ))}
              <p className={cn("text-center text-[10px] font-extrabold", s.tl ? (hit ? "text-success" : "text-danger") : "text-transparent")}>{hit ? "HIT" : "MISS"}</p>
            </div>
          </div>
        )}
        <div>
          <p className="mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">Page table</p>
          <div className={cn("flex flex-col gap-0.5 rounded-md p-0.5", s.pt && "ring-2 ring-(--ds-accent)")}>
            <div className="grid grid-cols-2 text-center text-[9px] font-extrabold uppercase text-secondary-fg">
              <span>page</span>
              <span>frame</span>
            </div>
            {PT.map((fr, k) => (
              <div key={k} className={cn("grid grid-cols-2 rounded-sm text-center font-mono text-[11px] font-extrabold", k === pg && (s.pt || (!tlb && p.i > 1)) ? "bg-primary text-primary-foreground" : "bg-muted")}>
                <span className="opacity-70">{k}</span>
                <span>{fr}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={cn(tlb && "col-span-2 sm:col-span-1")}>
          <p className="mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">Physical memory</p>
          <div className="flex flex-col gap-0.5">
            {Array.from({ length: 8 }, (_, fr) => {
              const owner = PT.indexOf(fr);
              return (
                <div key={fr} className="flex items-center gap-1">
                  <span className="w-5 text-[9px] font-extrabold text-secondary-fg">f{fr}</span>
                  <div className="grid flex-1 grid-cols-4 gap-px">
                    {Array.from({ length: 4 }, (_, j) => {
                      const here = fr * 4 + j === phys && s.pm;
                      return (
                        <span key={j} className={cn("grid h-3.5 place-items-center rounded-sm font-mono text-[9px] font-extrabold", owner >= 0 ? "text-white" : "bg-muted", here && "scale-125 ring-2 ring-foreground")} style={owner >= 0 ? { background: pc(owner), opacity: owner === pg ? 1 : 0.45 } : undefined}>
                          {owner >= 0 ? letter(owner * 4 + j) : ""}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Controls p={p}>{s.t}</Controls>
    </div>
  );
}

/* ------------------------------------------------------------ Paging vs segmentation */
export function SegVsPage() {
  const segs: [string, number][] = [
    ["main()", 5],
    ["stack", 3],
    ["symbol table", 4],
    ["sqrt()", 2],
  ];
  return (
    <Fig title="Paging vs segmentation" hint="Pages are equal, invisible to the programmer (physical view). Segments are unequal, meaningful units (logical view) found through a segment table of base + limit.">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-xs font-extrabold">Paging: equal fixed-size pages</p>
          <div className="grid grid-cols-6 gap-1">
            {Array.from({ length: 12 }, (_, k) => (
              <span key={k} className="grid h-8 place-items-center rounded-md text-[10px] font-extrabold text-white" style={{ background: pc(k % 4) }}>
                P{k}
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-secondary-fg">Address = (page no., offset). Last page may be part-empty: internal fragmentation.</p>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-extrabold">Segmentation: variable-size logical units</p>
          <div className="flex items-end gap-1">
            {segs.map(([n, s], k) => (
              <div key={n} className="grid flex-1 place-items-center rounded-md px-1 text-center text-[10px] font-extrabold text-white" style={{ height: `${s * 18}px`, background: pc(k) }}>
                {n}
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-secondary-fg">Address = (segment no., offset); offset must be &lt; limit. Holes between segments: external fragmentation.</p>
        </div>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Thrashing curve */
export function Thrashing() {
  return (
    <Fig title="Thrashing: CPU utilisation vs degree of multiprogramming" hint="Up to a point, more processes = better CPU use. Past it, processes don't have enough frames, page faults explode and the CPU sits idle waiting for the disk.">
      <svg viewBox="0 0 420 220" className="mx-auto w-full max-w-md" role="img" aria-label="CPU utilisation rises with multiprogramming then falls sharply into thrashing">
        <rect x={268} y={14} width={140} height={170} fill="var(--ds-danger-subtle)" rx={6} />
        <text x={338} y={34} fontSize={12} fontWeight={800} textAnchor="middle" fill="var(--ds-danger)">
          thrashing
        </text>
        <line x1={40} y1={184} x2={410} y2={184} stroke="currentColor" strokeWidth={2} />
        <line x1={40} y1={184} x2={40} y2={10} stroke="currentColor" strokeWidth={2} />
        <text x={225} y={208} fontSize={11} fontWeight={800} textAnchor="middle" fill="currentColor">
          degree of multiprogramming →
        </text>
        <text x={16} y={100} fontSize={11} fontWeight={800} textAnchor="middle" fill="currentColor" transform="rotate(-90 16 100)">
          CPU utilisation →
        </text>
        <path d="M 40 178 C 120 120, 190 40, 260 40 C 300 40, 320 120, 400 170" fill="none" stroke="var(--ds-accent)" strokeWidth={4} strokeLinecap="round" pathLength={1} className="draw-in" />
        <circle cx={260} cy={40} r={5} fill="var(--ds-accent)" />
        <text x={250} y={30} fontSize={11} fontWeight={800} textAnchor="end" fill="currentColor">
          best point
        </text>
      </svg>
    </Fig>
  );
}
