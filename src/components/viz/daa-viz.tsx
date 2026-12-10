"use client";

// Design & Analysis of Algorithms visuals, part 1: arrays, sorting, searching, loops, growth rates,
// asymptotic notations, recurrences and the master theorem. Numbers come from ./daa-algo.
import { useState } from "react";
import { cn } from "@/lib/utils";
import { AX, GRID, Note, Stat, T } from "./dc-kit";
import {
  binaryFrames,
  bubbleFrames,
  EX,
  fibTree,
  halvingInner,
  insertionFrames,
  master,
  mergeRows,
  mergeTwoFrames,
  quickFrames,
  selectionFrames,
  type SortFrame,
} from "./daa-algo";
import { Controls, Fig, MiniTable, pc, Seg, usePlayer } from "./kit";

/* ============================================================ shared pieces */

type Tone = "cur" | "swap" | "done" | "dim" | "pivot" | "found" | undefined;
const toneCls: Record<NonNullable<Tone>, string> = {
  cur: "border-(--ds-accent) bg-accent-subtle text-primary",
  swap: "border-(--ds-hue-orange) bg-(--ds-hue-orange) text-white",
  done: "border-success bg-success-subtle text-success",
  dim: "border-border text-secondary-fg opacity-40",
  pivot: "border-(--ds-hue-purple) bg-(--ds-hue-purple) text-white",
  found: "border-success bg-success text-white",
};

/** A row of array cells with their indices underneath. */
export function Cells({ a, tone, idx = true, label, small, className }: { a: (number | string)[]; tone?: (i: number) => Tone; idx?: boolean; label?: string; small?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-end gap-1.5", className)}>
      {label && <span className="mb-5 min-w-12 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">{label}</span>}
      <div className="flex flex-wrap gap-1">
        {a.map((x, i) => {
          const t = tone?.(i);
          return (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <span className={cn("grid place-items-center rounded-md border-2 font-mono font-extrabold tabular-nums transition-all duration-300", small ? "h-7 min-w-7 px-1 text-xs" : "h-9 min-w-9 px-1.5 text-sm", t ? toneCls[t] : "border-border bg-elevated")}>{x}</span>
              {idx && <span className="text-[10px] font-bold tabular-nums text-secondary-fg">{i}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Lines of working that appear one by one: a derivation written the way it goes in the answer script. */
export function Derive({ title, lines, hint }: { title: string; lines: { l: string; why?: string }[]; hint?: React.ReactNode }) {
  const [p, ref] = usePlayer(lines.length, { ms: 1300, start: "start" });
  return (
    <Fig title={title} hint={hint}>
      <div ref={ref}>
        <ol className="flex flex-col gap-1">
          {lines.map((x, k) => (
            <li key={k} className={cn("flex flex-wrap items-baseline gap-x-3 rounded-lg px-2 py-1 transition-all duration-300", k > p.i && "opacity-0", k === p.i && "bg-accent-subtle")}>
              <span className="font-mono text-[15px] font-extrabold">{x.l}</span>
              {x.why && <span className="text-xs font-bold text-secondary-fg">{x.why}</span>}
            </li>
          ))}
        </ol>
        <Controls p={p} />
      </div>
    </Fig>
  );
}

/* ============================================================ sorting */

const SORTS = {
  bubble: { f: bubbleFrames, name: "Bubble sort" },
  selection: { f: selectionFrames, name: "Selection sort" },
  insertion: { f: insertionFrames, name: "Insertion sort" },
  quick: { f: quickFrames, name: "Quick sort" },
} as const;
type SortId = keyof typeof SORTS;

function tonesOf(fr: SortFrame) {
  return (i: number): Tone => {
    if (fr.pivot === i) return "pivot";
    if (fr.hi.includes(i)) return fr.swap ? "swap" : "cur";
    if (fr.done.includes(i)) return "done";
    if (fr.range && (i < fr.range[0] || i > fr.range[1])) return "dim";
    return undefined;
  };
}

/** Step player for a comparison sort on a class example. */
export function SortPlayer({ algo, input, title, hint, ms = 900 }: { algo: SortId; input: number[]; title?: string; hint?: React.ReactNode; ms?: number }) {
  const frames = SORTS[algo].f(input);
  const [p, ref] = usePlayer(frames.length, { ms, start: "start" });
  const fr = frames[p.i]!;
  return (
    <Fig title={title ?? `${SORTS[algo].name}: ${input.join(", ")}`} hint={hint}>
      <div ref={ref}>
        <Cells a={fr.a} tone={tonesOf(fr)} />
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat label={algo === "insertion" ? "Element i" : algo === "quick" ? "Part" : "Pass"} value={algo === "quick" ? (fr.range ? `${fr.range[0]}–${fr.range[1]}` : "–") : (fr.pass ?? "–")} />
          <Stat label="Comparisons" value={fr.comps} />
          <Stat label="Swaps" value={fr.swaps} tone="accent" />
        </div>
        <Controls p={p}>{fr.note}</Controls>
        <p className="mt-2 flex flex-wrap gap-3 text-[11px] font-bold text-secondary-fg">
          <Key c="bg-accent-subtle border-(--ds-accent)">compared</Key>
          <Key c="bg-(--ds-hue-orange) border-(--ds-hue-orange)">swapped</Key>
          {algo === "quick" && <Key c="bg-(--ds-hue-purple) border-(--ds-hue-purple)">pivot</Key>}
          <Key c="bg-success-subtle border-success">final place</Key>
        </p>
      </div>
    </Fig>
  );
}

function Key({ c, children }: { c: string; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1">
      <span className={cn("size-3 rounded border-2", c)} />
      {children}
    </span>
  );
}

/** Selection vs insertion sort on the same class array. */
export function SelIns() {
  const [m, setM] = useState<"selection" | "insertion">("selection");
  return (
    <div>
      <Seg value={m} onChange={setM} label="Algorithm" options={[{ v: "selection", l: "Selection sort" }, { v: "insertion", l: "Insertion sort" }]} />
      <SortPlayer
        key={m}
        algo={m}
        input={EX.selIns}
        ms={800}
        hint={m === "selection" ? "Selection sort places the SMALLEST remaining element in its correct position on every pass: (n−1) + (n−2) + … + 1 = n(n−1)/2 comparisons → O(n²) time, O(1) space." : "Insertion sort takes the next element and INSERTS it into its correct place in the sorted left part, like arranging playing cards. Worst case O(n²), best case (already sorted) O(n), O(1) space."}
      />
    </div>
  );
}

/** Quick sort on the class example, or the worst case (reverse-sorted input). */
export function QuickPlayer({ start = "normal" }: { start?: "normal" | "worst" }) {
  const [m, setM] = useState(start);
  return (
    <div>
      <Seg value={m} onChange={setM} label="Input" options={[{ v: "normal", l: "Class example" }, { v: "worst", l: "Worst case: reverse sorted" }]} />
      <SortPlayer
        key={m}
        algo="quick"
        input={m === "normal" ? EX.quick : EX.quickWorst}
        ms={m === "normal" ? 1300 : 900}
        title={m === "normal" ? "Quick sort (pivot = first element): 22, 67, 43, 58, 7, 19, 61, 10, 70" : "Worst case: 90, 80, 70, 60, 50, 40, 30, 20"}
        hint={m === "normal" ? "Each partition puts the pivot in its final place with smaller elements on the left and larger on the right; then each side is sorted recursively. Balanced splits: T(n) = 2T(n/2) + n = O(n log n)." : "Reverse-sorted (or sorted) input with first-element pivot: every partition is LOPSIDED (n − 1 elements on one side, 0 on the other), so T(n) = T(n − 1) + n = O(n²)."}
      />
    </div>
  );
}

/** Merge-sort tree: split rows top-down, then merge rows bottom-up. */
export function MergeTree({ space }: { space?: boolean }) {
  const rows = mergeRows(EX.merge);
  const [p, ref] = usePlayer(rows.length, { ms: 1200, start: "start" });
  const splits = rows.filter((r) => r.kind === "split").length;
  return (
    <Fig
      title="Merge sort: 60, 25, 14, 3, 49, 79, 20, 38, 57"
      hint={space ? "The merge step copies elements into a temporary array b[] of the same size as the part being merged. At the top level that is n elements, so the auxiliary space is O(n) (plus O(log n) for the recursion stack): O(n) + O(log n) = O(n)." : "DIVIDE at mid = ⌊(lb + ub)/2⌋ until single elements remain (log₂n levels), then MERGE sorted halves back. Each level does O(n) work → T(n) = 2T(n/2) + n = O(n log n) in every case."}
    >
      <div ref={ref} className="flex flex-col gap-1.5">
        {rows.map((r, k) => (
          <div key={k} className={cn("flex flex-wrap items-center justify-center gap-1.5 transition-opacity duration-300", k > p.i && "opacity-0")}>
            <span className={cn("w-12 shrink-0 text-right text-[10px] font-extrabold uppercase", r.kind === "split" ? "text-(--ds-hue-blue)" : "text-success")}>{r.kind === "split" ? (k === 0 ? "input" : "divide") : "merge"}</span>
            {r.parts.map((part, j) => (
              <span key={j} className={cn("flex rounded-md border-2", r.kind === "merge" ? "border-success" : "border-(--ds-hue-blue)", k === p.i && "bg-accent-subtle")}>
                {part.map((x, t) => (
                  <span key={t} className="grid h-7 min-w-7 place-items-center border-r border-border px-1 font-mono text-xs font-extrabold tabular-nums last:border-r-0">
                    {x}
                  </span>
                ))}
              </span>
            ))}
          </div>
        ))}
        <Controls p={p}>{p.i === 0 ? "Unsorted input, lb = 0, ub = 8, mid = ⌊(0 + 8)/2⌋ = 4." : p.i < splits ? `Divide level ${p.i}: split every part at its middle.` : p.i === rows.length - 1 ? "Last merge gives the sorted array: 3, 14, 20, 25, 38, 49, 57, 60, 79." : `Merge level: combine sorted neighbours by comparing their front elements into the temp array b[].`}</Controls>
        {space && (
          <div className="mt-2 grid grid-cols-3 gap-2">
            <Stat label="Temp array b[]" value="n cells" tone="accent" sub="largest merge" />
            <Stat label="Recursion stack" value="log₂n" sub="frames deep" />
            <Stat label="Auxiliary space" value="O(n)" tone="good" />
          </div>
        )}
      </div>
    </Fig>
  );
}

/** Merging two sorted arrays of sizes m and n. */
export function MergeTwo() {
  const A = [3, 14, 25, 60];
  const B = [20, 38, 49, 57, 79];
  const frames = mergeTwoFrames(A, B);
  const [p, ref] = usePlayer(frames.length, { ms: 1000, start: "start" });
  const f = frames[p.i]!;
  return (
    <Fig title="Merging A (m = 4) and B (n = 5) into C (m + n = 9)" hint="Each comparison writes ONE element to the output, and every element is written exactly once, so the loop runs m + n times: time Θ(m + n), extra space Θ(m + n) for the output array.">
      <div ref={ref} className="flex flex-col gap-2">
        <Cells label="A" a={A} tone={(i) => (i < f.i ? "dim" : i === f.i ? "cur" : undefined)} />
        <Cells label="B" a={B} tone={(i) => (i < f.j ? "dim" : i === f.j ? "cur" : undefined)} />
        <Cells label="C" a={[...f.out, ...Array(A.length + B.length - f.out.length).fill("")]} tone={(i) => (i < f.out.length ? (i === f.out.length - 1 ? "found" : "done") : undefined)} />
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Written" value={`${f.out.length} / 9`} />
          <Stat label="Comparisons" value={f.comps} sub="≤ m + n − 1 = 8" />
          <Stat label="Time" value="Θ(m + n)" tone="good" />
        </div>
        <Controls p={p}>{f.note}</Controls>
      </div>
    </Fig>
  );
}

/** Radix sort, one pass per digit place. */
export function RadixSort() {
  const passes = [EX.radix];
  for (const place of [1, 10, 100]) {
    const prev = passes.at(-1)!;
    const next = [...prev].sort((x, y) => Math.floor(x / place) % 10 - (Math.floor(y / place) % 10));
    passes.push(next);
  }
  const names = ["Input", "Pass 1: by units digit", "Pass 2: by tens digit", "Pass 3: by hundreds digit"];
  const [p, ref] = usePlayer(passes.length, { ms: 1700, start: "start" });
  return (
    <Fig title="Radix sort: 231, 69, 8, 740, 599, 801" hint="Sort by the units digit, then tens, then hundreds, keeping the previous order for equal digits (a stable pass). d passes of O(n + 10) each → O(d·n) ≈ O(n) linear time for numbers with a fixed number of digits.">
      <div ref={ref} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {passes.map((ps, k) => (
          <div key={k} className={cn("rounded-lg border-2 p-2 transition-all duration-300", k > p.i && "opacity-0", k === p.i ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-wide text-secondary-fg">{names[k]}</p>
            {ps.map((x) => {
              const s = String(x).padStart(3, "0");
              return (
                <p key={x} className="font-mono text-sm font-extrabold tabular-nums">
                  {s.split("").map((ch, d) => (
                    <span key={d} className={k > 0 && d === 3 - k ? "text-(--ds-hue-orange) underline" : undefined}>
                      {ch}
                    </span>
                  ))}
                </p>
              );
            })}
          </div>
        ))}
      </div>
      <Controls p={p}>{p.i === 0 ? "Write every number with 3 digits (8 → 008, 69 → 069)." : `${names[p.i]}: ${passes[p.i]!.join(", ")}`}</Controls>
    </Fig>
  );
}

/** Bucket sort for numbers in [0, 1). */
export function BucketSort() {
  const xs = EX.bucket;
  const buckets = Array.from({ length: 10 }, (_, b) => xs.filter((x) => Math.floor(x * 10) === b));
  const [p, ref] = usePlayer(3, { ms: 1800, start: "start" });
  const sorted = [...xs].sort((a, b) => a - b);
  return (
    <Fig title="Bucket sort: 0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68" hint="Bucket index = ⌊10 × x⌋. Scatter into n buckets, sort each small bucket (insertion sort), then concatenate. Average O(n) when values are spread evenly; needs O(n) extra space for the buckets.">
      <div ref={ref}>
        <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          {buckets.map((b, k) => {
            const show = p.i >= 1 ? [...b].sort((x, y) => x - y) : b;
            return (
              <div key={k} className={cn("flex min-h-24 flex-col items-center gap-1 rounded-lg border-2 p-1", b.length ? "border-(--ds-accent)" : "border-border")}>
                <span className="text-[10px] font-extrabold text-secondary-fg">B[{k}]</span>
                {show.map((x) => (
                  <span key={x} className={cn("rounded px-1 font-mono text-[11px] font-extrabold tabular-nums", p.i >= 1 ? "bg-success-subtle text-success" : "bg-accent-subtle text-primary")}>
                    {x}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
        <div className={cn("mt-3 transition-opacity duration-300", p.i < 2 && "opacity-0")}>
          <Cells a={sorted} small idx={false} tone={() => "done"} />
        </div>
        <Controls p={p}>{["Scatter: put each x in bucket ⌊10x⌋ (0.78 × 10 = 7.8 → B[7]).", "Sort each bucket on its own: B[1] = {0.12, 0.17}, B[2] = {0.21, 0.23, 0.26}, B[7] = {0.72, 0.78}.", "Merge (concatenate) buckets 0 → 9: the sorted list."][p.i]}</Controls>
      </div>
    </Fig>
  );
}

/* ============================================================ searching */

export function BinarySearch({ deduce }: { deduce?: boolean }) {
  const [x, setX] = useState<"30" | "70" | "35">("30");
  const a = EX.bin;
  const frames = binaryFrames(a, Number(x));
  return (
    <Fig
      title="Binary search on a sorted array (n = 9)"
      hint={deduce ? "Each comparison halves the part still to search: n → n/2 → n/4 → … → 1. After k steps n/2ᵏ = 1, so k = log₂n. T(n) = T(n/2) + c = O(log n); best case O(1) (found at the first mid)." : "The array MUST be sorted. Compare x with the middle element: equal → found; greater → search right half; smaller → search left half."}
    >
      <Seg value={x} onChange={setX} label="Search for" options={[{ v: "30", l: "x = 30" }, { v: "70", l: "x = 70" }, { v: "35", l: "x = 35 (absent)" }]} />
      <BinRun key={x} a={a} frames={frames} />
      {deduce && (
        <div className="mt-3">
          <MiniTable head={["Step k", "0", "1", "2", "3", "…", "k"]} rows={[["Size left", "n", "n/2", "n/4", "n/8", "…", "n/2ᵏ = 1 → k = log₂n"]]} />
        </div>
      )}
    </Fig>
  );
}

function BinRun({ a, frames }: { a: number[]; frames: ReturnType<typeof binaryFrames> }) {
  const [p, ref] = usePlayer(frames.length, { ms: 1500, start: "start" });
  const f = frames[p.i]!;
  return (
    <div ref={ref}>
      <Cells a={a} tone={(i) => (f.mid === i ? (f.res === "eq" ? "found" : "pivot") : i < f.lb || i > f.ub ? "dim" : "cur")} />
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Stat label="lb" value={f.lb} />
        <Stat label="ub" value={f.ub} />
        <Stat label="mid" value={f.mid ?? "–"} tone="accent" />
      </div>
      <Controls p={p}>{f.note}</Controls>
    </div>
  );
}

export function LinearSearch() {
  const a = [10, 20, 30, 40, 50, 60];
  const [x, setX] = useState<"10" | "40" | "60" | "100">("10");
  const n = Number(x);
  const hit = a.indexOf(n);
  const steps = hit === -1 ? a.length : hit + 1;
  const label = { "10": "Best case: x is the first element → 1 comparison → O(1)", "40": "Average case: x somewhere in the middle → about n/2 comparisons → O(n)", "60": "Worst case: x is the last element → n comparisons → O(n)", "100": "Worst case: x is not present → all n comparisons → O(n)" }[x];
  return (
    <Fig title="Linear search: best, average and worst case" hint="The same algorithm takes different time on different inputs of the same size n. Best case gives a lower bound (Ω), worst case an upper bound (O); worst case is what we usually quote.">
      <Seg value={x} onChange={setX} label="Search for" options={[{ v: "10", l: "x = 10" }, { v: "40", l: "x = 40" }, { v: "60", l: "x = 60" }, { v: "100", l: "x = 100" }]} />
      <Cells a={a} tone={(i) => (i === hit ? "found" : i < steps ? "cur" : undefined)} />
      <div className="mt-2 grid grid-cols-2 gap-2">
        <Stat label="Comparisons" value={steps} tone="accent" />
        <Stat label="Result" value={hit === -1 ? "not found" : `index ${hit}`} tone={hit === -1 ? "bad" : "good"} />
      </div>
      <Note>{label}</Note>
    </Fig>
  );
}

/* ============================================================ loops & growth */

type LoopMode = "linear" | "while" | "log" | "nested" | "halving";
export function Loops({ start = "linear" }: { start?: LoopMode }) {
  const [m, setM] = useState<LoopMode>(start);
  const n = m === "nested" ? 8 : m === "halving" || m === "while" ? 16 : 32;
  const code = {
    linear: "for (i = 0; i < n; i++)\n    x = a + b;",
    while: "i = 1;\nwhile (i <= n) {\n    x = x + 1;\n    i = i + 1;\n}",
    log: "for (i = 1; i < n; i = i * 2)\n    x = a + b;",
    nested: "for (i = 0; i < n; i++)\n  for (j = 0; j < n; j++)\n    x = a + b;",
    halving: "for (i = n; i > 0; i /= 2)\n  for (j = 0; j < i; j++)\n    count += 1;",
  }[m];
  const H = halvingInner(n);
  const iVals = m === "linear" ? Array.from({ length: n }, (_, k) => k) : m === "while" ? Array.from({ length: n }, (_, k) => k + 1) : m === "log" ? Array.from({ length: Math.log2(n) }, (_, k) => 2 ** k) : [];
  return (
    <Fig title="How loops decide the time complexity" hint="i++ / i-- → linear O(n). i *= 2 or i /= 2 → logarithmic O(log n). A loop inside a loop multiplies: O(n²). But when the inner loop shrinks by half each time, the total is a geometric series n + n/2 + … ≈ 2n = O(n).">
      <Seg value={m} onChange={setM} label="Loop" options={[{ v: "linear", l: "i++" }, { v: "while", l: "while (i <= n)" }, { v: "log", l: "i = i × 2" }, { v: "nested", l: "Nested" }, { v: "halving", l: "i /= 2, j < i" }]} />
      <pre className="mb-3 overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-xs font-bold">{code}</pre>
      {(m === "linear" || m === "while" || m === "log") && (
        <>
          <div className="flex flex-wrap gap-1">
            {iVals.map((v) => (
              <span key={v} className="rounded-md border-2 border-(--ds-accent) bg-accent-subtle px-1.5 font-mono text-xs font-extrabold text-primary">
                {v}
              </span>
            ))}
          </div>
          <Note>
            {m === "while" ? (
              <>
                n = {n}: i takes the values 1 … {n}, so the body (2 statements) runs <strong>{n}</strong> times and the test i ≤ n runs {n + 1} times (the last one fails). Steps = 1 + (n + 1) + 2n = 3n + 2 → <strong>O(n)</strong>.
              </>
            ) : (
              <>
                n = {n}: the body runs <strong>{iVals.length}</strong> times {m === "linear" ? "= n → O(n)" : `= log₂${n} = ${Math.log2(n)} → O(log n)`}.
              </>
            )}
          </Note>
        </>
      )}
      {m === "nested" && (
        <>
          <div className="grid w-fit grid-cols-8 gap-0.5">
            {Array.from({ length: n * n }, (_, k) => (
              <span key={k} className="size-4 rounded-sm" style={{ background: pc(Math.floor(k / n)), opacity: 0.75 }} />
            ))}
          </div>
          <Note>n = {n}: for each of the n outer passes the inner loop runs n times → n × n = {n * n} → O(n²). k nested loops → O(nᵏ).</Note>
        </>
      )}
      {m === "halving" && (
        <>
          <div className="flex flex-col gap-1">
            {H.outer.map((i, k) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-12 shrink-0 text-right font-mono text-xs font-extrabold">i = {i}</span>
                <span className="h-5 rounded-md transition-all" style={{ width: `${(i / n) * 100}%`, background: pc(k) }} />
                <span className="text-xs font-extrabold tabular-nums text-secondary-fg">{i}</span>
              </div>
            ))}
          </div>
          <Note>
            n = 16: inner loop runs 16 + 8 + 4 + 2 + 1 = <strong>{H.total}</strong> = 2n − 1 times. In general n(1 + ½ + ¼ + …) &lt; 2n → <strong>O(n)</strong>, not O(n log n).
          </Note>
        </>
      )}
    </Fig>
  );
}

type Fn = { k: string; f: (n: number) => number; big?: (n: number) => string };
const FNS: Fn[] = [
  { k: "1", f: () => 1 },
  { k: "log log n", f: (n) => Math.log2(Math.log2(n)) },
  { k: "log n", f: (n) => Math.log2(n) },
  { k: "log² n", f: (n) => Math.log2(n) ** 2 },
  { k: "n / log n", f: (n) => n / Math.log2(n) },
  { k: "n", f: (n) => n },
  { k: "n log n", f: (n) => n * Math.log2(n) },
  { k: "n^(3/2)", f: (n) => n ** 1.5 },
  { k: "n²", f: (n) => n * n },
  { k: "n³", f: (n) => n ** 3 },
  { k: "2ⁿ", f: (n) => 2 ** n, big: (n) => `2^${n}` },
];
const pretty = (v: number) => (v >= 1e9 ? v.toExponential(1).replace("e+", " × 10^") : v >= 100 ? Math.round(v).toLocaleString("en-IN") : String(Math.round(v * 100) / 100));

/** Growth-rate chart (log scale) and values at a chosen n. */
export function Growth({ set = "all" }: { set?: "q" | "bca" | "all" }) {
  const [n, setN] = useState<"16" | "1024" | "65536">(set === "all" ? "16" : set === "bca" ? "1024" : "65536");
  const keys = set === "q" ? ["log log n", "log n", "n / log n", "n log n"] : set === "bca" ? ["log² n", "n log n", "n^(3/2)", "2ⁿ"] : ["1", "log n", "n", "n log n", "n²", "n³", "2ⁿ"];
  const fns = FNS.filter((x) => keys.includes(x.k));
  const W = 520;
  const H = 230;
  const x0 = 40;
  const y0 = 12;
  const x1 = W - 70;
  const y1 = H - 24;
  const [nMin, nMax] = set === "q" ? [4, 256] : set === "bca" ? [2, 256] : [2, 24];
  const yMax = set === "q" ? 3.5 : set === "bca" ? 5 : 6;
  const sx = (v: number) => x0 + ((v - nMin) / (nMax - nMin)) * (x1 - x0);
  const sy = (v: number) => y1 - (Math.max(-0.4, Math.min(yMax, Math.log10(Math.max(v, 0.4)))) / yMax) * (y1 - y0);
  const N = Number(n);
  const rows = fns.map((x) => ({ k: x.k, v: x.k === "2ⁿ" && N > 60 ? Infinity : x.f(N) })).sort((a, b) => a.v - b.v);
  return (
    <Fig title={set === "q" ? "1.c: log(log n) < log n < n/log n < n log n" : set === "bca" ? "log²n < n log n < n^(3/2) < 2ⁿ (for large n)" : "Order of growth: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ)"} hint="Lower curve = fewer steps = more efficient for large n. The vertical axis is logarithmic (each grid line is ×10), otherwise the fast-growing curves would hide the slow ones.">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Growth of complexity functions">
        {Array.from({ length: yMax + 1 }, (_, k) => (
          <g key={k} className="text-secondary-fg">
            <line x1={x0} x2={x1} y1={sy(10 ** k)} y2={sy(10 ** k)} stroke={GRID} strokeDasharray="3 4" />
            <text x={x0 - 4} y={sy(10 ** k) + 3} textAnchor="end" {...T} fontSize={9}>
              {k === 0 ? "1" : `10${"⁰¹²³⁴⁵⁶"[k]}`}
            </text>
          </g>
        ))}
        <line x1={x0} x2={x1} y1={y1} y2={y1} stroke={AX} strokeWidth={2} />
        <line x1={x0} x2={x0} y1={y0} y2={y1} stroke={AX} strokeWidth={2} />
        <text x={x1} y={H - 6} textAnchor="end" {...T} className="text-secondary-fg">
          n →
        </text>
        {fns.map((fn, k) => {
          let d = "";
          for (let t = 0; t <= 120; t++) {
            const v = nMin + ((nMax - nMin) * t) / 120;
            d += `${t ? "L" : "M"}${sx(v).toFixed(1)} ${sy(fn.f(v)).toFixed(1)}`;
          }
          const yEnd = sy(fn.f(nMax));
          return (
            <g key={fn.k}>
              <path d={d} fill="none" stroke={pc(k)} strokeWidth={2.5} />
              <text x={x1 + 4} y={Math.max(y0 + 6, yEnd + 3)} {...T} fill={pc(k)} fontSize={10}>
                {fn.k}
              </text>
            </g>
          );
        })}
      </svg>
      <Seg className="mt-2" value={n} onChange={setN} label="Value of n" options={[{ v: "16", l: "n = 16" }, { v: "1024", l: "n = 1024" }, { v: "65536", l: "n = 65536 (2¹⁶)" }]} />
      <MiniTable head={["Rank", "Function", `Steps at n = ${N.toLocaleString("en-IN")}`]} rows={rows.map((r, k) => [k + 1, r.k, r.v === Infinity ? `2^${N} (astronomical)` : pretty(r.v)])} hi={0} />
    </Fig>
  );
}

/* ============================================================ asymptotic notations */

export function Notations() {
  const [m, setM] = useState<"O" | "Ω" | "Θ">("O");
  const W = 460;
  const H = 210;
  const sx = (t: number) => 34 + (t / 10) * (W - 80);
  const sy = (v: number) => H - 24 - (Math.min(12, Math.max(0, v)) / 12) * (H - 40);
  const f = m === "Ω" ? (t: number) => 0.9 * t - 1.2 + 0.3 * Math.sin(2 * t) : (t: number) => 0.8 * t + 1.6 + 0.3 * Math.sin(2 * t);
  const fT = (t: number) => 0.9 * t + 1.0 + 0.3 * Math.sin(2 * t);
  const F = m === "Θ" ? fT : f;
  const hi = (t: number) => 1.2 * t;
  const lo = (t: number) => 0.5 * t;
  const ok = (t: number) => (m === "O" ? F(t) <= hi(t) : m === "Ω" ? F(t) >= lo(t) : F(t) <= hi(t) && F(t) >= lo(t));
  let n0 = 0;
  for (let t = 10; t >= 0; t -= 0.01)
    if (!ok(t)) {
      n0 = t + 0.01;
      break;
    }
  const path = (fn: (t: number) => number) => {
    let d = "";
    for (let k = 0; k <= 200; k++) {
      const t = (10 * k) / 200;
      d += `${k ? "L" : "M"}${sx(t).toFixed(1)} ${sy(fn(t)).toFixed(1)}`;
    }
    return d;
  };
  const info = {
    O: { t: "Big-O: upper bound (worst case)", d: "f(n) = O(g(n)) if there exist c > 0 and n₀ such that 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀. f grows no faster than g. Eg: 3n + 2 = O(n) with c = 4, n₀ = 2." },
    Ω: { t: "Big-Omega: lower bound (best case)", d: "f(n) = Ω(g(n)) if there exist c > 0 and n₀ such that 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀. f grows at least as fast as g. Eg: 3n + 2 = Ω(n) with c = 3." },
    Θ: { t: "Big-Theta: tight bound (average / exact order)", d: "f(n) = Θ(g(n)) if there exist c₁, c₂ > 0 and n₀ such that c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀. f is sandwiched between two multiples of g. Eg: 3n + 2 = Θ(n)." },
  }[m];
  return (
    <Fig title="Asymptotic notations: O, Ω and Θ" hint="Only the behaviour for LARGE n (to the right of n₀) matters: constants and lower-order terms are ignored. Little-o and little-ω are the strict versions (f grows strictly slower / faster than g).">
      <Seg value={m} onChange={setM} label="Notation" options={[{ v: "O", l: "Big-O (≤)" }, { v: "Ω", l: "Omega (≥)" }, { v: "Θ", l: "Theta (between)" }]} />
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={info.t}>
        <rect x={sx(n0)} y={10} width={sx(10) - sx(n0)} height={H - 34} fill="var(--ds-accent)" opacity={0.08} />
        <line x1={34} x2={W - 40} y1={H - 24} y2={H - 24} stroke={AX} strokeWidth={2} />
        <line x1={34} x2={34} y1={10} y2={H - 24} stroke={AX} strokeWidth={2} />
        <line x1={sx(n0)} x2={sx(n0)} y1={12} y2={H - 24} stroke={AX} strokeDasharray="4 4" />
        <text x={sx(n0)} y={H - 8} textAnchor="middle" {...T} className="text-secondary-fg">
          n₀
        </text>
        <text x={W - 40} y={H - 8} textAnchor="end" {...T} className="text-secondary-fg">
          n →
        </text>
        {m !== "Ω" && (
          <>
            <path d={path(hi)} fill="none" stroke="var(--ds-hue-red)" strokeWidth={2.5} strokeDasharray="6 4" />
            <text x={sx(6.6)} y={sy(hi(6.6)) - 8} textAnchor="end" {...T} fill="var(--ds-hue-red)">
              {m === "Θ" ? "c₂·g(n)" : "c·g(n)"}
            </text>
          </>
        )}
        {m !== "O" && (
          <>
            <path d={path(lo)} fill="none" stroke="var(--ds-hue-blue)" strokeWidth={2.5} strokeDasharray="6 4" />
            <text x={sx(9.2)} y={sy(lo(9.2)) + 16} {...T} fill="var(--ds-hue-blue)">
              {m === "Θ" ? "c₁·g(n)" : "c·g(n)"}
            </text>
          </>
        )}
        <path d={path(F)} fill="none" stroke="var(--ds-accent)" strokeWidth={3} />
        <text x={sx(9.6)} y={sy(F(9.6)) + (m === "Ω" ? -8 : 20)} textAnchor="end" {...T} fill="var(--ds-accent)" fontSize={12}>
          f(n)
        </text>
      </svg>
      <Note>
        <strong>{info.t}.</strong> {info.d}
      </Note>
    </Fig>
  );
}

/* ============================================================ master theorem & recursion trees */

const PRESETS = [
  { id: "p1", l: "64T(n/8) + n² log n", a: 64, b: 8, k: 2, p: 1, f: "n² log n" },
  { id: "p2", l: "3T(2n/3) + n", a: 3, b: 1.5, k: 1, p: 0, f: "n" },
  { id: "m7", l: "2T(n/2) + n²", a: 2, b: 2, k: 2, p: 0, f: "n²" },
  { id: "c1", l: "2T(n/2) + n", a: 2, b: 2, k: 1, p: 0, f: "n" },
  { id: "c2", l: "4T(n/2) + n²", a: 4, b: 2, k: 2, p: 0, f: "n²" },
  { id: "c3", l: "2T(n/2) + √n", a: 2, b: 2, k: 0.5, p: 0, f: "√n" },
  { id: "c4", l: "8T(n/2) + n²", a: 8, b: 2, k: 2, p: 0, f: "n²" },
  { id: "c5", l: "T(n/2) + c", a: 1, b: 2, k: 0, p: 0, f: "c" },
] as const;
type PresetId = (typeof PRESETS)[number]["id"];

const npow = (e: number) => {
  if (Math.abs(e) < 1e-9) return "1";
  if (Math.abs(e - 0.5) < 1e-9) return "√n";
  if (Math.abs(e - 1) < 1e-9) return "n";
  if (Math.abs(e - Math.round(e)) < 1e-9) return `n${"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.round(e)]}`;
  return `n^${e.toFixed(2)}`;
};

export function MasterCalc({ only }: { only?: PresetId[] }) {
  const list = only ? PRESETS.filter((x) => only.includes(x.id)) : PRESETS;
  const [id, setId] = useState<PresetId>(list[0]!.id);
  const P = PRESETS.find((x) => x.id === id)!;
  const r = master(P);
  const nb = npow(r.e);
  const bStr = P.b === 1.5 ? "3/2" : String(P.b);
  const logStr = P.b === 1.5 ? `log₁.₅3 = ln3 / ln1.5 = 1.0986 / 0.4055 ≈ ${r.e.toFixed(2)}` : `log${"₀₁₂₃₄₅₆₇₈₉"[P.b]}${P.a} = ${Math.round(r.e * 100) / 100}`;
  const ratio = P.a / P.b ** P.k;
  const answer = r.kase === 1 ? `Θ(${nb})` : r.kase === 2 ? `Θ(${nb === "1" ? "" : nb + " "}log n)` : r.kase === "2x" ? `Θ(${nb} log${"²³⁴"[P.p - 1]} n)` : `Θ(${P.f})`;
  const lines: string[] = [
    `T(n) = ${P.l}  →  a = ${P.a}, b = ${bStr}, f(n) = ${P.f}`,
    `n^(log_b a) = n^(${logStr}) = ${nb}`,
    r.kase === 1
      ? `f(n) = ${P.f} is polynomially SMALLER than ${nb} (f = O(n^(${r.e.toFixed(2)} − ε)), ε = ${(r.e - P.k).toFixed(2)} > 0)`
      : r.kase === 2
        ? `f(n) = ${P.f} = Θ(${nb}): they grow at the SAME rate`
        : r.kase === "2x"
          ? `f(n) = ${P.f} = ${nb} · log n: bigger than ${nb} only by a log factor (not by any n^ε), so Case 3 does NOT apply`
          : `f(n) = ${P.f} is polynomially LARGER than ${nb} (f = Ω(n^(${Math.round(r.e * 100) / 100} + ε)), ε = ${(P.k - r.e).toFixed(2)} > 0)`,
    r.kase === 1
      ? "Case 1: the leaves dominate"
      : r.kase === 2
        ? "Case 2: every level costs the same → multiply by log n levels"
        : r.kase === "2x"
          ? `Extended Case 2: f(n) = Θ(n^(log_b a) logᵏ n) with k = ${P.p} → T(n) = Θ(n^(log_b a) logᵏ⁺¹ n)`
          : `Case 3, regularity: a·f(n/b) = ${P.a}·${P.f === "n²" ? `(n/${bStr})²` : `f(n/${bStr})`} = ${ratio === 0.5 ? "½" : ratio.toFixed(2)}·f(n) ≤ c·f(n) with c = ${ratio === 0.5 ? "½" : ratio.toFixed(2)} < 1 ✓`,
    `∴ T(n) = ${answer}`,
  ];
  return (
    <Fig title="Master theorem: T(n) = aT(n/b) + f(n), compare f(n) with n^(log_b a)" hint="Case 1: f smaller → Θ(n^(log_b a)). Case 2: equal → Θ(n^(log_b a) · log n). Case 3: f larger (and a·f(n/b) ≤ c·f(n), c < 1) → Θ(f(n)). Pick a recurrence to see each step.">
      <div role="radiogroup" aria-label="Recurrence" className="print-hide mb-3 flex flex-wrap gap-1">
        {list.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={x.id === id} onClick={() => setId(x.id)} className={cn("rounded-lg border-2 px-2 py-1 font-mono text-xs font-extrabold", x.id === id ? "border-(--ds-accent) bg-primary text-primary-foreground" : "border-border text-secondary-fg hover:bg-muted")}>
            {x.l}
          </button>
        ))}
      </div>
      <ExpLine e={r.e} k={P.k} p={P.p} />
      <ol className="mt-3 flex flex-col gap-1">
        {lines.map((l, k) => (
          <li key={k} className={cn("rounded-lg px-2 py-1 font-mono text-[13px] font-bold", k === lines.length - 1 && "bg-success-subtle text-success")}>
            <span className="mr-2 text-secondary-fg">{k + 1}.</span>
            {l}
          </li>
        ))}
      </ol>
    </Fig>
  );
}

/** Where the exponent of f(n) sits against log_b a on a number line. */
function ExpLine({ e, k, p }: { e: number; k: number; p: number }) {
  const W = 460;
  const max = Math.max(3, Math.ceil(Math.max(e, k) + 0.5));
  const sx = (v: number) => 20 + (v / max) * (W - 40);
  const kk = k + (p ? 0.06 : 0);
  return (
    <svg viewBox={`0 0 ${W} 70`} className="w-full" role="img" aria-label="Exponent comparison">
      <line x1={20} x2={W - 20} y1={36} y2={36} stroke={AX} strokeWidth={2} />
      {Array.from({ length: max + 1 }, (_, t) => (
        <g key={t} className="text-secondary-fg">
          <line x1={sx(t)} x2={sx(t)} y1={32} y2={40} stroke={AX} strokeWidth={2} />
          <text x={sx(t)} y={51} textAnchor="middle" {...T} fontSize={8}>
            {t}
          </text>
        </g>
      ))}
      <circle cx={sx(e)} cy={36} r={7} fill="var(--ds-hue-blue)" />
      <text x={sx(e)} y={18} textAnchor="middle" {...T} fill="var(--ds-hue-blue)">
        log_b a = {Math.round(e * 100) / 100}
      </text>
      <circle cx={sx(kk)} cy={36} r={5} fill="var(--ds-hue-orange)" />
      <text x={sx(kk)} y={65} textAnchor="middle" {...T} fill="var(--ds-hue-orange)" fontSize={9}>
        exponent of f(n) = {k}
        {p ? " (+ log)" : ""}
      </text>
    </svg>
  );
}

/** Recursion tree for T(n) = aT(n/2) + n^k, level by level. */
export function RecTree({ k = 2, a = 2 }: { k?: 1 | 2; a?: 2 | 4 }) {
  const levels = 4;
  const [p, ref] = usePlayer(levels + 2, { ms: 1400, start: "start" });
  const four = a === 4;
  const lab = (i: number) => (i === 0 ? (k === 2 ? "n²" : "n") : k === 2 ? `(n/${2 ** i})²` : `n/${2 ** i}`);
  const cost = (i: number) =>
    four ? (i === 0 ? "n" : `${4 ** i}·(n/${2 ** i}) = ${2 ** i}n`) : k === 2 ? (i === 0 ? "n²" : `${2 ** i}·(n/${2 ** i})² = n²/${2 ** i}`) : i === 0 ? "n" : `${2 ** i}·(n/${2 ** i}) = n`;
  const f = k === 2 ? "n²" : "n";
  const hint = four
    ? "Each node splits into 4 children of half the size, so level i has 4ⁱ nodes of size n/2ⁱ and costs 2ⁱ·n: the costs DOUBLE (n, 2n, 4n, …). The leaves dominate: depth log₂n, 4^(log₂n) = n² leaves → T(n) = Θ(n²)."
    : k === 2
      ? "Level costs n², n²/2, n²/4, … form a decreasing geometric series (r = ½), so the ROOT dominates: total < n²·1/(1 − ½) = 2n² → T(n) = Θ(n²)."
      : "Every level costs exactly n and there are log₂n levels (n/2ᵏ = 1 → k = log₂n), so T(n) = n·log₂n = Θ(n log n).";
  const total = four
    ? "T(n) = n(1 + 2 + 4 + … + 2^(log₂n)) = n(2n − 1) = 2n² − n = Θ(n²)"
    : k === 2
      ? "T(n) = n²(1 + ½ + ¼ + …) = n²·[1/(1 − ½)] = 2n² = Θ(n²)"
      : "T(n) = n + n + … (log₂n times) = n log₂n = Θ(n log n)";
  return (
    <Fig title={`Recursion tree: T(n) = ${a}T(n/2) + ${f}`} hint={hint}>
      <div ref={ref}>
        <div className="flex flex-col gap-2">
          {Array.from({ length: levels }, (_, i) => (
            <div key={i} className={cn("flex items-center gap-2 transition-opacity duration-300", i > p.i && "opacity-0")}>
              <div className="flex flex-1 flex-wrap items-center justify-center gap-1">
                {Array.from({ length: Math.min(a ** i, 8) }, (_, j) => (
                  <span key={j} className="rounded-md border-2 border-(--ds-accent) bg-accent-subtle px-1.5 py-0.5 font-mono text-[11px] font-extrabold text-primary">
                    {lab(i)}
                  </span>
                ))}
                {a ** i > 8 && <span className="font-mono text-[11px] font-extrabold text-secondary-fg">… {a ** i} nodes</span>}
              </div>
              <span className="w-40 shrink-0 rounded-md bg-muted px-2 py-0.5 text-right font-mono text-[11px] font-extrabold">{cost(i)}</span>
            </div>
          ))}
          <p className={cn("text-center font-mono text-xs font-extrabold text-secondary-fg transition-opacity", p.i < levels && "opacity-0")}>
            ⋮ &nbsp; leaves T(1) at depth k = log₂n (n/2ᵏ = 1){four ? "; number of leaves 4^(log₂n) = n^(log₂4) = n²" : ""}
          </p>
          <p className={cn("rounded-lg bg-success-subtle px-3 py-2 text-center font-mono text-sm font-extrabold text-success transition-opacity", p.i < levels + 1 && "opacity-0")}>{total}</p>
        </div>
        <Controls p={p}>{p.i < levels ? `Level ${p.i}: ${a ** p.i} node(s), level cost ${cost(p.i)}.` : p.i === levels ? "Keep halving until the size is 1: that happens after k = log₂n levels." : "Add the level costs."}</Controls>
      </div>
    </Fig>
  );
}

/* ============================================================ recursion & space */

export function CallStack() {
  const ev = [
    { s: [3], out: "", d: "main calls A(3): push A(3). 3 > 0, so A(3) first calls A(2)." },
    { s: [3, 2], out: "", d: "Push A(2) → it calls A(1)." },
    { s: [3, 2, 1], out: "", d: "Push A(1) → it calls A(0)." },
    { s: [3, 2, 1, 0], out: "", d: "Push A(0): n = 0 fails the test, so it returns at once. 4 frames are on the stack = n + 1." },
    { s: [3, 2, 1], out: "1", d: "Pop A(0). A(1) resumes and prints 1, then returns." },
    { s: [3, 2], out: "1 2", d: "Pop A(1). A(2) prints 2." },
    { s: [3], out: "1 2 3", d: "Pop A(2). A(3) prints 3." },
    { s: [], out: "1 2 3", d: "Stack empty. Calls execute in REVERSE order of the call stack (LIFO). Max depth n + 1 → S(n) = O(n)." },
  ];
  const [p, ref] = usePlayer(ev.length, { ms: 1400, start: "start" });
  const e = ev[p.i]!;
  return (
    <Fig title="Head recursion A(n): if (n > 0) { A(n − 1); print n; }   n = 3" hint="Each pending call keeps a stack frame (k bytes) until it returns. For A(n) the deepest point holds n + 1 frames → (n + 1)·k bytes → S(n) = O(n), even though there are no arrays.">
      <div ref={ref} className="flex items-end gap-6">
        <div className="flex w-28 flex-col-reverse gap-1 rounded-b-lg border-2 border-t-0 border-border p-1.5" style={{ minHeight: 150 }}>
          {e.s.map((n, k) => (
            <span key={n} className={cn("rounded-md py-1 text-center font-mono text-xs font-extrabold text-white transition-all")} style={{ background: pc(k) }}>
              A({n})
            </span>
          ))}
        </div>
        <div className="flex-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">Output</p>
          <p className="font-mono text-2xl font-extrabold">{e.out || "–"}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Stat label="Frames now" value={e.s.length} />
            <Stat label="Max frames" value="n + 1 = 4" tone="accent" />
          </div>
        </div>
      </div>
      <Controls p={p}>{e.d}</Controls>
    </Fig>
  );
}

export function SpaceCount() {
  const [m, setM] = useState<"a" | "b" | "c">("a");
  const s = {
    a: { code: "void add() {\n  int a = 2, b = 3, c;\n  c = a + b;\n  printf(\"%d\", c);\n}", vars: ["a", "b", "c"], calc: "3 variables × 4 bytes = 12 bytes, fixed whatever the input", r: "S(n) = O(1)" },
    b: { code: "void add(int a[], int n) {\n  int i, sum = 0;\n  for (i = 0; i < n; i++)\n    sum = sum + a[i];\n}", vars: ["i", "sum"], calc: "The input array a[] is not extra. Extra: i and sum = 2 × 4 = 8 bytes", r: "S(n) = O(1)" },
    c: { code: "void fun(int a[], int n) {\n  int b[n], i;\n  for (i = 0; i < n; i++)\n    b[i] = a[i];\n}", vars: ["b[0]", "b[1]", "…", "b[n−1]", "i"], calc: "n cells for b[] + 1 for i = (n + 1) × 4 bytes = 4(n + 1)", r: "S(n) = O(n)" },
  }[m];
  return (
    <Fig title="Space complexity: count the EXTRA memory" hint="Space complexity S(n) = extra memory an algorithm needs (variables, arrays, call stack) as a function of the input size n. The fixed part (code, constants) is ignored.">
      <Seg value={m} onChange={setM} label="Example" options={[{ v: "a", l: "Variables only" }, { v: "b", l: "Loop over array" }, { v: "c", l: "Copy into new array" }]} />
      <div className="grid gap-3 sm:grid-cols-2">
        <pre className="overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-xs font-bold">{s.code}</pre>
        <div>
          <div className="flex flex-wrap gap-1">
            {s.vars.map((v, k) => (
              <span key={k} className="rounded-md border-2 border-(--ds-accent) bg-accent-subtle px-2 py-1 font-mono text-xs font-extrabold text-primary">
                {v}
              </span>
            ))}
          </div>
          <p className="mt-2 text-sm font-bold">{s.calc}</p>
          <p className="mt-1 text-lg font-extrabold text-success">{s.r}</p>
        </div>
      </div>
    </Fig>
  );
}

/** Dynamic array doubling: the classic amortized-analysis example. */
export function Amortized() {
  const n = 16;
  const costs = Array.from({ length: n }, (_, k) => {
    const i = k + 1;
    const full = i > 1 && ((i - 1) & (i - 2)) === 0;
    return { i, c: 1 + (full ? i - 1 : 0), copy: full ? i - 1 : 0 };
  });
  const total = costs.reduce((s, x) => s + x.c, 0);
  const max = Math.max(...costs.map((x) => x.c));
  return (
    <Fig title="Amortized analysis: inserting into a doubling array" hint="Most inserts cost 1; when the array is full it doubles and copies everything (cost i). Worst case of ONE insert is O(n), but the total for n inserts is < 3n, so the AMORTIZED (average over the sequence) cost is O(1) per insert. Asymptotic analysis bounds one operation; amortized analysis bounds a whole sequence.">
      <svg viewBox="0 0 480 170" className="w-full" role="img" aria-label="Cost per insert">
        {costs.map((x, k) => {
          const h = (x.c / max) * 120;
          return (
            <g key={x.i}>
              <rect x={20 + k * 28} y={140 - h} width={20} height={h} rx={3} fill={x.copy ? "var(--ds-hue-orange)" : "var(--ds-accent)"} />
              <text x={30 + k * 28} y={136 - h} textAnchor="middle" {...T} fontSize={9}>
                {x.c}
              </text>
              <text x={30 + k * 28} y={156} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
                {x.i}
              </text>
            </g>
          );
        })}
        <line x1={16} x2={470} y1={140 - (3 / max) * 120} y2={140 - (3 / max) * 120} stroke="var(--ds-hue-green)" strokeWidth={2} strokeDasharray="6 4" />
        <text x={470} y={134 - (3 / max) * 120} textAnchor="end" {...T} fill="var(--ds-hue-green)">
          amortized ≤ 3
        </text>
      </svg>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Worst single insert" value={`${max}`} sub="O(n): copy" tone="bad" />
        <Stat label={`Total for ${n} inserts`} value={total} sub={`< 3n = ${3 * n}`} />
        <Stat label="Amortized per insert" value={(total / n).toFixed(2)} sub="O(1)" tone="good" />
      </div>
    </Fig>
  );
}

/* ============================================================ Fibonacci: D&C vs DP, time-space tradeoff */

export function FibDp({ start = "tree" }: { start?: "tree" | "table" }) {
  const [m, setM] = useState(start);
  const { nodes, leaves, calls } = fibTree(5);
  const W = 500;
  const sx = (x: number) => 24 + (x / (leaves - 1)) * (W - 48);
  const sy = (d: number) => 22 + d * 38;
  const colour = (v: number) => (v === 3 ? "var(--ds-hue-orange)" : v === 2 ? "var(--ds-hue-pink)" : v < 2 ? "var(--ds-bg-muted)" : "var(--ds-accent)");
  const F = [0, 1, 1, 2, 3, 5, 8];
  const [p, ref] = usePlayer(F.length, { ms: 800, start: "start" });
  return (
    <Fig title="Fibonacci: divide & conquer recursion vs dynamic programming" hint="fib(n) = fib(n−1) + fib(n−2). Plain recursion solves the SAME sub-problems again and again (overlapping sub-problems): fib(3) twice, fib(2) three times → O(2ⁿ) calls. DP stores each answer once in a table F[0..n] and reuses it → O(n) time, O(n) space.">
      <Seg value={m} onChange={setM} label="Method" options={[{ v: "tree", l: "Recursion tree (D&C)" }, { v: "table", l: "DP table (bottom-up)" }]} />
      {m === "tree" ? (
        <>
          <svg viewBox={`0 0 ${W} ${sy(4) + 22}`} className="w-full" role="img" aria-label="Recursion tree of fib(5)">
            {nodes.map((n, k) =>
              n.parent >= 0 ? <line key={`l${k}`} x1={sx(nodes[n.parent]!.x)} y1={sy(nodes[n.parent]!.d)} x2={sx(n.x)} y2={sy(n.d)} stroke={AX} strokeWidth={1.5} /> : null,
            )}
            {nodes.map((n, k) => (
              <g key={k}>
                <circle cx={sx(n.x)} cy={sy(n.d)} r={14} fill={colour(n.v)} stroke={AX} strokeWidth={n.v < 2 ? 1.5 : 0} />
                <text x={sx(n.x)} y={sy(n.d) + 4} textAnchor="middle" {...T} fontSize={10} fill={n.v < 2 ? "currentColor" : "white"}>
                  f{n.v}
                </text>
              </g>
            ))}
          </svg>
          <div className="mt-2 grid grid-cols-3 gap-2">
            <Stat label="Calls for fib(5)" value={calls} tone="bad" />
            <Stat label="fib(3) solved" value="2 times" />
            <Stat label="Time" value="O(2ⁿ)" tone="bad" />
          </div>
        </>
      ) : (
        <div ref={ref}>
          <Cells a={F.map((v, k) => (k <= p.i ? v : ""))} tone={(k) => (k === p.i ? "found" : k < p.i ? "done" : undefined)} />
          <Controls p={p}>{p.i < 2 ? `F[${p.i}] = ${p.i} (base case).` : `F[${p.i}] = F[${p.i - 1}] + F[${p.i - 2}] = ${F[p.i - 1]} + ${F[p.i - 2]} = ${F[p.i]}: both looked up, not recomputed.`}</Controls>
          <div className="mt-2 grid grid-cols-3 gap-2">
            <Stat label="Additions for fib(6)" value="5" tone="good" />
            <Stat label="Time" value="O(n)" tone="good" />
            <Stat label="Space (table)" value="O(n)" />
          </div>
        </div>
      )}
    </Fig>
  );
}

/** Time-space tradeoff: spend memory to save time, or the reverse. */
export function Tradeoff() {
  const [m, setM] = useState<"sort" | "fib" | "lookup">("sort");
  const n = 1000;
  const data = {
    sort: { a: { l: "Merge sort", t: Math.round(n * Math.log2(n)), s: n, tl: "n log n", sl: "n (temp array)" }, b: { l: "Bubble sort", t: (n * (n - 1)) / 2, s: 1, tl: "n²", sl: "1 (in place)" }, note: "Merge sort is much FASTER but needs an extra array of n elements; bubble sort needs no extra memory but is far SLOWER. (Class notes: merge sort TC ↓ SC ↑, bubble sort TC ↑ SC ↓.)" },
    fib: { a: { l: "fib with DP table", t: 30, s: 31, tl: "n", sl: "n (table)" }, b: { l: "fib by plain recursion", t: 2692537, s: 30, tl: "2ⁿ", sl: "n (stack only)" }, note: "fib(30): storing 31 answers in a table cuts 2,692,537 calls down to 30 additions. The table is extra memory bought to save time." },
    lookup: { a: { l: "Precomputed table", t: 1, s: n, tl: "1 per query", sl: "n stored values" }, b: { l: "Recompute each time", t: n, s: 1, tl: "n per query", sl: "1" }, note: "A lookup table (e.g. of squares, factorials or prime flags) answers each query in O(1) but keeps n values in memory; recomputing saves the memory but costs O(n) per query." },
  }[m];
  const bar = (v: number, max: number) => `${Math.max(2, (Math.log10(v + 1) / Math.log10(max + 1)) * 100)}%`;
  const tMax = Math.max(data.a.t, data.b.t);
  const sMax = Math.max(data.a.s, data.b.s);
  return (
    <Fig title="Time-space tradeoff" hint="A time-space tradeoff means reducing running time by using more memory, or saving memory at the cost of more time. Bars use a log scale.">
      <Seg value={m} onChange={setM} label="Example" options={[{ v: "sort", l: "Merge vs bubble sort" }, { v: "fib", l: "Fibonacci" }, { v: "lookup", l: "Lookup table" }]} />
      <div className="flex flex-col gap-3">
        {[data.a, data.b].map((x, k) => (
          <div key={x.l}>
            <p className="mb-1 text-sm font-extrabold" style={{ color: pc(k * 2) }}>
              {x.l}
            </p>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="w-12 shrink-0 text-secondary-fg">Time</span>
              <span className="h-4 rounded" style={{ width: bar(x.t, tMax), background: "var(--ds-hue-orange)" }} />
              <span className="shrink-0 tabular-nums">
                {x.t.toLocaleString("en-IN")} ({x.tl})
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs font-bold">
              <span className="w-12 shrink-0 text-secondary-fg">Space</span>
              <span className="h-4 rounded" style={{ width: bar(x.s, sMax), background: "var(--ds-hue-blue)" }} />
              <span className="shrink-0 tabular-nums">
                {x.s.toLocaleString("en-IN")} ({x.sl})
              </span>
            </div>
          </div>
        ))}
      </div>
      <Note>{data.note}</Note>
    </Fig>
  );
}

/** Call tree of A(n) { if (n >= 1) { A(n − 1); print n; A(n − 1); } } for n = 3 (End-sem June 2026 Q3(b)). */
type CNode = { id: number; n: number; d: number; x: number; kids: number[]; parent: number };
export function CallTreeA() {
  const N = 3;
  const nodes: CNode[] = [];
  let leaf = 0;
  const build = (n: number, d: number, parent: number): number => {
    const id = nodes.length;
    nodes.push({ id, n, d, x: 0, kids: [], parent });
    if (n >= 1) nodes[id]!.kids = [build(n - 1, d + 1, id), build(n - 1, d + 1, id)];
    nodes[id]!.x = n >= 1 ? (nodes[nodes[id]!.kids[0]!]!.x + nodes[nodes[id]!.kids[1]!]!.x) / 2 : leaf++;
    return id;
  };
  build(N, 0, -1);
  type Ev = { at: number; print?: number };
  const ev: Ev[] = [];
  const run = (id: number) => {
    const c = nodes[id]!;
    ev.push({ at: id });
    if (c.n >= 1) {
      run(c.kids[0]!);
      ev.push({ at: id, print: c.n });
      run(c.kids[1]!);
    }
  };
  run(0);
  const [p, ref] = usePlayer(ev.length + 1, { ms: 900, start: "start" });
  const done = p.i === ev.length;
  const upto = ev.slice(0, Math.min(p.i + 1, ev.length));
  const cur = done ? -1 : ev[p.i]!.at;
  const stack: number[] = [];
  for (let k = cur; k >= 0; k = nodes[k]!.parent) stack.unshift(k);
  const seen = new Set(upto.map((e) => e.at));
  const out = upto.filter((e) => e.print !== undefined).map((e) => e.print);
  const calls = new Set(upto.filter((e) => e.print === undefined).map((e) => e.at)).size;
  const W = 500;
  const sx = (x: number) => 30 + (x / (leaf - 1)) * (W - 60);
  const sy = (d: number) => 22 + d * 50;
  return (
    <Fig title="Recursion tree of A(3): A(n − 1); print n; A(n − 1)" hint="Each call with n ≥ 1 makes TWO calls on n − 1, so T(n) = 2T(n − 1) + c = O(2ⁿ): 2ⁿ⁺¹ − 1 calls in all (15 for n = 3) and 2ⁿ − 1 prints (7). Only one root-to-leaf path is on the stack at any time, so the space is the depth n + 1 = O(n).">
      <div ref={ref}>
        <svg viewBox={`0 0 ${W} ${sy(N) + 22}`} className="w-full" role="img" aria-label="Binary call tree of A(3)">
          {nodes.map((c) =>
            c.kids.map((k) => <line key={`${c.id}-${k}`} x1={sx(c.x)} y1={sy(c.d)} x2={sx(nodes[k]!.x)} y2={sy(nodes[k]!.d)} stroke={stack.includes(k) ? "var(--ds-accent)" : AX} strokeWidth={stack.includes(k) ? 3 : 1.5} opacity={seen.has(k) ? 1 : 0.35} />),
          )}
          {nodes.map((c) => {
            const on = stack.includes(c.id);
            return (
              <g key={c.id} opacity={seen.has(c.id) || done ? 1 : 0.35}>
                <rect x={sx(c.x) - 22} y={sy(c.d) - 12} width={44} height={24} rx={6} fill={c.id === cur ? "var(--ds-hue-orange)" : on ? "var(--ds-accent)" : seen.has(c.id) ? "var(--ds-bg-muted)" : "var(--ds-bg-elevated)"} stroke={AX} strokeWidth={1.5} />
                <text x={sx(c.x)} y={sy(c.d) + 4} textAnchor="middle" {...T} fontSize={11} fill={on ? "white" : "currentColor"}>
                  A({c.n})
                </text>
              </g>
            );
          })}
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Stat label="Output" value={out.join(" ") || "–"} tone="accent" />
          <Stat label="Calls so far" value={done ? 15 : calls} />
          <Stat label="Stack depth now" value={stack.length} />
          <Stat label="Max depth" value="n + 1 = 4" />
        </div>
        <Controls p={p}>{done ? "Done: output 1 2 1 3 1 2 1 (2ⁿ − 1 = 7 prints), 2ⁿ⁺¹ − 1 = 15 calls → time O(2ⁿ); deepest stack = 4 frames → space O(n)." : ev[p.i]!.print !== undefined ? `A(${ev[p.i]!.print}) prints ${ev[p.i]!.print}, then makes its second call A(${ev[p.i]!.print! - 1}).` : nodes[cur]!.n === 0 ? "A(0): n ≥ 1 is false, so it returns at once (base case)." : `Call A(${nodes[cur]!.n}): push a frame, then call A(${nodes[cur]!.n - 1}) first.`}</Controls>
      </div>
    </Fig>
  );
}
