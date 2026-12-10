// Pure DAA algorithms that drive the Design & Analysis of Algorithms visuals.
// Every worked number quoted in src/data/subjects/daa.ts is produced (and checked) by these functions.
// No imports, so `node src/components/viz/daa-algo.ts` can run the self-check at the bottom.

export const INF = Number.POSITIVE_INFINITY;
export const show = (v: number) => (v === INF ? "∞" : String(v));

/* ============================================================ sorting frames */

export type SortFrame = {
  a: number[];
  /** Indices being compared / moved. */
  hi: number[];
  swap?: boolean;
  /** Indices already in their final place. */
  done: number[];
  pass?: number;
  swaps: number;
  comps: number;
  pivot?: number;
  /** Active sub-array [lb, ub]. */
  range?: [number, number];
  note: string;
};

/** Bubble sort, as in class: pass i compares a[j] and a[j+1] for j = 0 … n−2−i. */
export function bubbleFrames(input: number[]): SortFrame[] {
  const a = [...input];
  const n = a.length;
  const done: number[] = [];
  let swaps = 0;
  let comps = 0;
  const f: SortFrame[] = [{ a: [...a], hi: [], done: [], swaps, comps, note: `Start: ${a.join(", ")} (n = ${n}, so at most n − 1 = ${n - 1} passes).` }];
  for (let i = 0; i < n - 1; i++) {
    let passSwaps = 0;
    for (let j = 0; j < n - 1 - i; j++) {
      comps++;
      const x = a[j]!;
      const y = a[j + 1]!;
      if (x > y) {
        a[j] = y;
        a[j + 1] = x;
        swaps++;
        passSwaps++;
        f.push({ a: [...a], hi: [j, j + 1], swap: true, done: [...done], pass: i + 1, swaps, comps, note: `Pass ${i + 1}: ${x} > ${y}, so swap → ${a.join(", ")}` });
      } else {
        f.push({ a: [...a], hi: [j, j + 1], done: [...done], pass: i + 1, swaps, comps, note: `Pass ${i + 1}: ${x} < ${y}, no swap.` });
      }
    }
    done.push(n - 1 - i);
    f.push({ a: [...a], hi: [], done: [...done], pass: i + 1, swaps, comps, note: `End of pass ${i + 1}: ${passSwaps} swap(s); ${a[n - 1 - i]} is now fixed at the end.${passSwaps === 0 ? " No swaps in this pass, so the array is sorted (the optimised version stops here)." : ""}` });
  }
  done.push(0);
  f.push({ a: [...a], hi: [], done: [...done], pass: n - 1, swaps, comps, note: `Sorted: ${a.join(", ")}. Passes = ${n - 1}, comparisons = ${comps}, swaps = ${swaps}.` });
  return f;
}

/** Selection sort as written in class: for each i, compare a[i] with every a[j] (j > i) and exchange if a[i] > a[j]. */
export function selectionFrames(input: number[]): SortFrame[] {
  const a = [...input];
  const n = a.length;
  const done: number[] = [];
  let swaps = 0;
  let comps = 0;
  const f: SortFrame[] = [{ a: [...a], hi: [], done: [], swaps, comps, note: `Start: ${a.join(", ")}. Pass i puts the smallest remaining element at position i.` }];
  for (let i = 0; i < n - 1; i++) {
    for (let j = i + 1; j < n; j++) {
      comps++;
      if (a[i]! > a[j]!) {
        const x = a[i]!;
        a[i] = a[j]!;
        a[j] = x;
        swaps++;
        f.push({ a: [...a], hi: [i, j], swap: true, done: [...done], pass: i + 1, swaps, comps, note: `(i, j) = (${i}, ${j}): ${x} > ${a[i]}, exchange → ${a.join(", ")}` });
      }
    }
    done.push(i);
    f.push({ a: [...a], hi: [i], done: [...done], pass: i + 1, swaps, comps, note: `Pass ${i + 1} done: the smallest remaining element, ${a[i]}, is fixed at index ${i}.` });
  }
  done.push(n - 1);
  f.push({ a: [...a], hi: [], done: [...done], swaps, comps, note: `Sorted: ${a.join(", ")}. Comparisons = n(n − 1)/2 = ${comps}.` });
  return f;
}

/** Insertion sort: take a[i] and swap it left while it is smaller than its neighbour. */
export function insertionFrames(input: number[]): SortFrame[] {
  const a = [...input];
  const n = a.length;
  let swaps = 0;
  let comps = 0;
  const f: SortFrame[] = [{ a: [...a], hi: [], done: [0], swaps, comps, note: `Start: ${a.join(", ")}. a[0] alone is a sorted part.` }];
  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      comps++;
      if (a[j]! < a[j - 1]!) {
        const x = a[j]!;
        a[j] = a[j - 1]!;
        a[j - 1] = x;
        swaps++;
        f.push({ a: [...a], hi: [j - 1, j], swap: true, done: range(0, i), pass: i, swaps, comps, note: `Insert ${x}: smaller than ${a[j]}, exchange → ${a.join(", ")}` });
        j--;
      } else break;
    }
    f.push({ a: [...a], hi: [j], done: range(0, i), pass: i, swaps, comps, note: `${a[j]} is in its correct place among the first ${i + 1} elements.` });
  }
  f.push({ a: [...a], hi: [], done: range(0, n - 1), swaps, comps, note: `Sorted: ${a.join(", ")}.` });
  return f;
}

const range = (s: number, e: number) => Array.from({ length: e - s + 1 }, (_, k) => s + k);

/** Quick sort, pivot = first element, the class's up/down partition. */
export function quickFrames(input: number[]): SortFrame[] {
  const a = [...input];
  const done: number[] = [];
  let swaps = 0;
  let comps = 0;
  const f: SortFrame[] = [{ a: [...a], hi: [], done: [], swaps, comps, note: `Start: ${a.join(", ")}. Pivot = first element of each part.` }];
  const push = (fr: Omit<SortFrame, "a" | "done" | "swaps" | "comps">) => f.push({ a: [...a], done: [...done], swaps, comps, ...fr });
  const qs = (lb: number, ub: number) => {
    if (lb > ub) return;
    if (lb === ub) {
      done.push(lb);
      return;
    }
    const pivot = a[lb]!;
    let up = lb;
    let down = ub;
    push({ hi: [lb], pivot: lb, range: [lb, ub], note: `Partition a[${lb}..${ub}] with pivot ${pivot}: up = ${lb}, down = ${ub}.` });
    while (up < down) {
      while (up < ub && a[up]! <= pivot) {
        comps++;
        up++;
      }
      if (a[up]! > pivot) comps++;
      while (a[down]! > pivot) {
        comps++;
        down--;
      }
      comps++;
      if (up < down) {
        const x = a[up]!;
        a[up] = a[down]!;
        a[down] = x;
        swaps++;
        push({ hi: [up, down], swap: true, pivot: lb, range: [lb, ub], note: `up stops at ${x} (> ${pivot}), down stops at ${a[up]} (≤ ${pivot}): swap them → ${a.join(", ")}` });
      }
    }
    const x = a[lb]!;
    a[lb] = a[down]!;
    a[down] = x;
    swaps++;
    done.push(down);
    push({ hi: [lb, down], swap: true, pivot: down, range: [lb, ub], note: `up ≥ down, so swap pivot ${pivot} with a[${down}] → ${pivot} is now in its final place (index ${down}). Left part ≤ ${pivot}, right part > ${pivot}.` });
    qs(lb, down - 1);
    qs(down + 1, ub);
  };
  qs(0, a.length - 1);
  f.push({ a: [...a], hi: [], done: range(0, a.length - 1), swaps, comps, note: `Sorted: ${a.join(", ")}. Comparisons ≈ ${comps}.` });
  return f;
}

/* ============================================================ merge sort tree */

export type MergeRow = { kind: "split" | "merge"; parts: number[][] };

/** Rows of the merge-sort tree: split levels top-down, then merge levels bottom-up (q = ⌊(lb + ub)/2⌋). */
export function mergeRows(input: number[]): MergeRow[] {
  const levels: number[][][] = [];
  const go = (lb: number, ub: number, d: number) => {
    (levels[d] ??= []).push(input.slice(lb, ub + 1));
    if (lb >= ub) {
      for (let k = d + 1; k < 8; k++) (levels[k] ??= []).push(input.slice(lb, ub + 1));
      return;
    }
    const q = Math.floor((lb + ub) / 2);
    go(lb, q, d + 1);
    go(q + 1, ub, d + 1);
  };
  go(0, input.length - 1, 0);
  const depth = levels.findIndex((l) => l.every((p) => p.length <= 1));
  const split = levels.slice(0, depth + 1).map((parts) => ({ kind: "split" as const, parts }));
  // merge rows: rebuild bottom-up with sorted parts
  const sortedAt = (lb: number, ub: number, d: number, target: number): number[][] => {
    if (d === target || lb >= ub) return [input.slice(lb, ub + 1).sort((x, y) => x - y)];
    const q = Math.floor((lb + ub) / 2);
    return [...sortedAt(lb, q, d + 1, target), ...sortedAt(q + 1, ub, d + 1, target)];
  };
  const merge: MergeRow[] = [];
  for (let d = depth - 1; d >= 0; d--) merge.push({ kind: "merge", parts: sortedAt(0, input.length - 1, 0, d) });
  return [...split, ...merge];
}

/** Merging two sorted arrays: one comparison per output element until one side runs out. */
export type MergeTwoFrame = { i: number; j: number; out: number[]; comps: number; note: string };
export function mergeTwoFrames(A: number[], B: number[]): MergeTwoFrame[] {
  let i = 0;
  let j = 0;
  let comps = 0;
  const out: number[] = [];
  const f: MergeTwoFrame[] = [{ i, j, out: [], comps, note: `A has m = ${A.length}, B has n = ${B.length}. Pointers i and j start at the front of each.` }];
  while (i < A.length && j < B.length) {
    comps++;
    if (A[i]! <= B[j]!) {
      out.push(A[i]!);
      f.push({ i: i + 1, j, out: [...out], comps, note: `Compare ${A[i]} and ${B[j]}: ${A[i]} is smaller, copy it from A (i → ${i + 1}).` });
      i++;
    } else {
      out.push(B[j]!);
      f.push({ i, j: j + 1, out: [...out], comps, note: `Compare ${A[i]} and ${B[j]}: ${B[j]} is smaller, copy it from B (j → ${j + 1}).` });
      j++;
    }
  }
  if (i < A.length || j < B.length) {
    const rest = i < A.length ? A.slice(i) : B.slice(j);
    out.push(...rest);
    f.push({ i: A.length, j: B.length, out: [...out], comps, note: `One array is empty: copy the rest (${rest.join(", ")}) with no more comparisons.` });
  }
  f.push({ i: A.length, j: B.length, out: [...out], comps, note: `Done: ${out.length} = m + n elements written, ${comps} comparisons (≤ m + n − 1). Time Θ(m + n), extra space Θ(m + n).` });
  return f;
}

/* ============================================================ searching */

export type BinFrame = { lb: number; ub: number; mid: number | null; res?: "eq" | "lt" | "gt" | "miss"; note: string };
export function binaryFrames(a: number[], x: number): BinFrame[] {
  let lb = 0;
  let ub = a.length - 1;
  const f: BinFrame[] = [{ lb, ub, mid: null, note: `Search x = ${x}: lb = 0, ub = n − 1 = ${ub}.` }];
  while (lb <= ub) {
    const mid = Math.floor((lb + ub) / 2);
    if (a[mid] === x) {
      f.push({ lb, ub, mid, res: "eq", note: `mid = ⌊(${lb} + ${ub})/2⌋ = ${mid}; a[${mid}] = ${a[mid]} = x → element found at index ${mid}.` });
      return f;
    }
    if (x > a[mid]!) {
      f.push({ lb, ub, mid, res: "gt", note: `mid = ⌊(${lb} + ${ub})/2⌋ = ${mid}; x = ${x} > a[${mid}] = ${a[mid]} → search the right half: lb = mid + 1 = ${mid + 1}.` });
      lb = mid + 1;
    } else {
      f.push({ lb, ub, mid, res: "lt", note: `mid = ⌊(${lb} + ${ub})/2⌋ = ${mid}; x = ${x} < a[${mid}] = ${a[mid]} → search the left half: ub = mid − 1 = ${mid - 1}.` });
      ub = mid - 1;
    }
  }
  f.push({ lb, ub, mid: null, res: "miss", note: `lb = ${lb} > ub = ${ub}: the range is empty → element not found.` });
  return f;
}

/* ============================================================ loops */

/** How many times the inner statement of the 1.g function runs: Σ i for i = n, n/2, n/4, … ≥ 1. */
export function halvingInner(n: number) {
  const outer: number[] = [];
  for (let i = n; i > 0; i = Math.floor(i / 2)) outer.push(i);
  return { outer, total: outer.reduce((s, x) => s + x, 0) };
}

/* ============================================================ recurrences / master theorem */

export type MasterIn = { a: number; b: number; k: number; p: number };
export type MasterOut = { e: number; kase: 1 | 2 | 3 | "2x" | "gap"; answer: string };
const near = (x: number, y: number) => Math.abs(x - y) < 1e-9;

/** Master theorem for T(n) = aT(n/b) + Θ(n^k log^p n). */
export function master({ a, b, k, p }: MasterIn): MasterOut {
  const e = Math.log(a) / Math.log(b);
  if (near(k, e)) return { e, kase: p === 0 ? 2 : "2x", answer: p === 0 ? "n^e log n" : `n^e log^${p + 1} n` };
  if (k < e) return { e, kase: 1, answer: "n^e" };
  return { e, kase: 3, answer: "f(n)" };
}

/* ============================================================ dynamic programming */

/** Matrix-chain order: m and s tables (1-indexed) plus the fill order. */
export function mcm(p: number[]) {
  const n = p.length - 1;
  const m: number[][] = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
  const s: number[][] = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
  const fills: { i: number; j: number; tries: { k: number; cost: number }[] }[] = [];
  for (let l = 2; l <= n; l++) {
    for (let i = 1; i <= n - l + 1; i++) {
      const j = i + l - 1;
      m[i]![j] = INF;
      const tries: { k: number; cost: number }[] = [];
      for (let k = i; k < j; k++) {
        const q = m[i]![k]! + m[k + 1]![j]! + p[i - 1]! * p[k]! * p[j]!;
        tries.push({ k, cost: q });
        if (q < m[i]![j]!) {
          m[i]![j] = q;
          s[i]![j] = k;
        }
      }
      fills.push({ i, j, tries });
    }
  }
  const paren = (i: number, j: number): string => (i === j ? `A${i}` : `(${paren(i, s[i]![j]!)}${paren(s[i]![j]! + 1, j)})`);
  return { n, m, s, fills, best: m[1]![n]!, order: paren(1, n) };
}

/** LCS table with arrows, filled row by row (ties go ↑, as in the class algorithm). */
export function lcs(X: string, Y: string) {
  const m = X.length;
  const n = Y.length;
  const c: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const b: string[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(""));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) {
      if (X[i - 1] === Y[j - 1]) {
        c[i]![j] = c[i - 1]![j - 1]! + 1;
        b[i]![j] = "↖";
      } else if (c[i - 1]![j]! >= c[i]![j - 1]!) {
        c[i]![j] = c[i - 1]![j]!;
        b[i]![j] = "↑";
      } else {
        c[i]![j] = c[i]![j - 1]!;
        b[i]![j] = "←";
      }
    }
  const path: [number, number][] = [];
  let i = m;
  let j = n;
  let out = "";
  while (i > 0 && j > 0) {
    path.push([i, j]);
    if (b[i]![j] === "↖") {
      out = X[i - 1] + out;
      i--;
      j--;
    } else if (b[i]![j] === "↑") i--;
    else j--;
  }
  return { c, b, len: c[m]![n]!, seq: out, path };
}

/** 0/1 knapsack table V[i][w] and the chosen items (1-indexed). */
export function knapsack01(v: number[], w: number[], W: number) {
  const n = v.length;
  const V: number[][] = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
  for (let i = 1; i <= n; i++)
    for (let c = 0; c <= W; c++) {
      V[i]![c] = V[i - 1]![c]!;
      if (w[i - 1]! <= c) V[i]![c] = Math.max(V[i]![c]!, v[i - 1]! + V[i - 1]![c - w[i - 1]!]!);
    }
  const take: number[] = [];
  let k = W;
  for (let i = n; i > 0 && k > 0; i--) {
    if (V[i]![k] !== V[i - 1]![k]) {
      take.unshift(i);
      k -= w[i - 1]!;
    }
  }
  return { V, best: V[n]![W]!, take };
}

/** Fibonacci call tree for fib(n): nodes in pre-order with depth, so repeated sub-problems can be coloured. */
export function fibTree(n: number) {
  const nodes: { v: number; d: number; x: number; parent: number }[] = [];
  let leaf = 0;
  const go = (v: number, d: number, parent: number): number => {
    const id = nodes.length;
    nodes.push({ v, d, x: 0, parent });
    if (v < 2) {
      nodes[id]!.x = leaf++;
      return nodes[id]!.x;
    }
    const l = go(v - 1, d + 1, id);
    const r = go(v - 2, d + 1, id);
    nodes[id]!.x = (l + r) / 2;
    return nodes[id]!.x;
  };
  go(n, 0, -1);
  return { nodes, leaves: leaf, calls: nodes.length };
}

/* ============================================================ greedy */

export function fractionalKnapsack(w: number[], v: number[], W: number) {
  const items = w.map((wi, i) => ({ i: i + 1, w: wi, v: v[i]!, r: v[i]! / wi })).sort((x, y) => y.r - x.r);
  let cap = W;
  let profit = 0;
  const steps: { i: number; frac: number; gain: number; profit: number; cap: number }[] = [];
  for (const it of items) {
    if (cap <= 0) break;
    const take = Math.min(cap, it.w);
    const gain = (it.v * take) / it.w;
    profit += gain;
    cap -= take;
    steps.push({ i: it.i, frac: take / it.w, gain, profit, cap });
  }
  return { items, steps, profit };
}

export type HNode = { id: number; label: string; f: number; left?: number; right?: number };
/** Huffman: repeatedly merge the two least-frequent nodes (ties: the older node first). */
export function huffman(sym: { s: string; f: number }[]) {
  const nodes: HNode[] = sym.map((x, k) => ({ id: k, label: x.s, f: x.f }));
  const pool = nodes.map((n) => n.id);
  const merges: { l: number; r: number; z: number; pool: number[] }[] = [];
  const pick = () => {
    pool.sort((x, y) => nodes[x]!.f - nodes[y]!.f || x - y);
    return pool.shift()!;
  };
  while (pool.length > 1) {
    const l = pick();
    const r = pick();
    const z = nodes.length;
    nodes.push({ id: z, label: nodes[l]!.label + nodes[r]!.label, f: nodes[l]!.f + nodes[r]!.f, left: l, right: r });
    pool.push(z);
    merges.push({ l, r, z, pool: [...pool].sort((x, y) => nodes[x]!.f - nodes[y]!.f || x - y) });
  }
  const root = pool[0]!;
  const codes: Record<string, string> = {};
  const walk = (id: number, c: string) => {
    const n = nodes[id]!;
    if (n.left === undefined) codes[n.label] = c || "0";
    else {
      walk(n.left, c + "0");
      walk(n.right!, c + "1");
    }
  };
  walk(root, "");
  const bits = sym.reduce((s, x) => s + x.f * codes[x.s]!.length, 0);
  const total = sym.reduce((s, x) => s + x.f, 0);
  return { nodes, merges, root, codes, bits, total };
}

/** Job sequencing with deadlines: jobs in profit order, each into the latest free slot ≤ its deadline. */
export function jobSequence(jobs: { id: string; d: number; p: number }[]) {
  const dmax = Math.max(...jobs.map((j) => j.d));
  const slot: (string | null)[] = Array(dmax + 1).fill(null);
  const order = [...jobs].sort((x, y) => y.p - x.p);
  let profit = 0;
  const steps: { id: string; at: number | null; profit: number; slots: (string | null)[] }[] = [];
  for (const j of order) {
    let at: number | null = null;
    for (let k = Math.min(dmax, j.d); k >= 1; k--)
      if (!slot[k]) {
        slot[k] = j.id;
        at = k;
        profit += j.p;
        break;
      }
    steps.push({ id: j.id, at, profit, slots: slot.slice(1) });
  }
  return { dmax, order, steps, profit, slots: slot.slice(1) };
}

/* ============================================================ graphs */

export type Edge = [number, number, number];

/** Dijkstra on a directed graph (vertices 1..n), one frame per vertex taken into S. */
export function dijkstra(n: number, edges: Edge[], s: number) {
  const d = Array(n + 1).fill(INF);
  d[s] = 0;
  const S: number[] = [];
  const frames: { u: number; d: number[]; S: number[] }[] = [];
  while (S.length < n) {
    let u = -1;
    for (let v = 1; v <= n; v++) if (!S.includes(v) && (u === -1 || d[v] < d[u])) u = v;
    if (d[u] === INF) break;
    S.push(u);
    for (const [x, y, w] of edges) if (x === u && d[u] + w < d[y]) d[y] = d[u] + w;
    frames.push({ u, d: [...d], S: [...S] });
  }
  return { d, frames };
}

/** Bellman-Ford: relax every edge in the given order, n − 1 rounds (stops early when nothing changes). */
export function bellmanFord(n: number, edges: Edge[], s: number) {
  const d = Array(n + 1).fill(INF);
  d[s] = 0;
  const rounds: number[][] = [];
  const log: { x: number; y: number; w: number; dx: number; old: number; nw: number; changed: boolean }[][] = [];
  for (let r = 1; r < n; r++) {
    let changed = false;
    const steps: (typeof log)[number] = [];
    for (const [x, y, w] of edges) {
      const old = d[y];
      const ok = d[x] !== INF && d[x] + w < d[y];
      if (ok) {
        d[y] = d[x] + w;
        changed = true;
      }
      steps.push({ x, y, w, dx: d[x], old, nw: d[y], changed: ok });
    }
    rounds.push([...d]);
    log.push(steps);
    if (!changed) break;
  }
  const negCycle = edges.some(([x, y, w]) => d[x] !== INF && d[x] + w < d[y]);
  return { d, rounds, log, negCycle };
}

/** MST-based 2-approximation for metric TSP: Prim's MST from city 0, preorder walk, return to 0. */
export function tspApprox(W: number[][]) {
  const n = W.length;
  const inT = [0];
  const mst: [number, number, number][] = [];
  while (inT.length < n) {
    let b: [number, number, number] | null = null;
    for (const u of inT) for (let v = 0; v < n; v++) if (!inT.includes(v) && (!b || W[u]![v]! < b[2] || (W[u]![v] === b[2] && v < b[1]))) b = [u, v, W[u]![v]!];
    mst.push(b!);
    inT.push(b![1]);
  }
  const kids: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of mst) kids[u]!.push(v);
  for (const c of kids) c.sort((a, b) => a - b);
  const pre: number[] = [];
  const walk: number[] = [];
  const go = (u: number) => {
    pre.push(u);
    walk.push(u);
    for (const c of kids[u]!) {
      go(c);
      walk.push(u);
    }
  };
  go(0);
  const tour = [...pre, 0];
  const cost = (t: number[]) => t.slice(1).reduce((s, x, k) => s + W[t[k]!]![x]!, 0);
  const all = permutations([...Array(n).keys()].slice(1)).map((p) => [0, ...p, 0]);
  const opt = all.reduce((b, t) => (cost(t) < cost(b) ? t : b));
  return { mst, mstW: mst.reduce((s, e) => s + e[2], 0), pre, walk, walkW: cost(walk), tour, cost: cost(tour), opt, optCost: cost(opt) };
}

/** Floyd-Warshall: A⁰ … Aⁿ (0-indexed matrices). */
export function floyd(W: number[][]) {
  const n = W.length;
  const As: number[][][] = [W.map((r) => [...r])];
  let A = W.map((r) => [...r]);
  for (let k = 0; k < n; k++) {
    const B = A.map((r) => [...r]);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i]![k]! + A[k]![j]! < B[i]![j]!) B[i]![j] = A[i]![k]! + A[k]![j]!;
    A = B;
    As.push(A.map((r) => [...r]));
  }
  return As;
}

/** BFS and DFS orders on an adjacency list, with the queue / stack after each visit. */
export function bfs(adj: Record<string, string[]>, s: string) {
  const seen = new Set([s]);
  const q = [s];
  const frames: { v: string; ds: string[]; order: string[] }[] = [];
  const order: string[] = [];
  while (q.length) {
    const v = q.shift()!;
    order.push(v);
    for (const w of adj[v] ?? [])
      if (!seen.has(w)) {
        seen.add(w);
        q.push(w);
      }
    frames.push({ v, ds: [...q], order: [...order] });
  }
  return frames;
}
export function dfs(adj: Record<string, string[]>, s: string) {
  const seen = new Set<string>();
  const stack: string[] = [];
  const frames: { v: string; ds: string[]; order: string[] }[] = [];
  const order: string[] = [];
  const go = (v: string) => {
    seen.add(v);
    stack.push(v);
    order.push(v);
    frames.push({ v, ds: [...stack], order: [...order] });
    for (const w of adj[v] ?? []) if (!seen.has(w)) go(w);
    stack.pop();
  };
  go(s);
  return frames;
}

/* ============================================================ backtracking / branch & bound */

export type QFrame = { q: (number | null)[]; row: number; col: number; ok: boolean; back?: boolean; note: string };
/** 4-queens: queen r goes in row r; try columns left to right, backtrack on dead ends. */
export function nQueens(n: number) {
  const q: (number | null)[] = Array(n).fill(null);
  const frames: QFrame[] = [];
  const safe = (r: number, c: number) => q.slice(0, r).every((x, i) => x !== c && Math.abs(x! - c) !== r - i);
  const go = (r: number): boolean => {
    if (r === n) return true;
    for (let c = 0; c < n; c++) {
      if (safe(r, c)) {
        q[r] = c;
        frames.push({ q: [...q], row: r, col: c, ok: true, note: `Q${r + 1} → row ${r + 1}, column ${c + 1}: safe, place it.` });
        if (go(r + 1)) return true;
        q[r] = null;
        frames.push({ q: [...q], row: r, col: c, ok: false, back: true, note: `No safe square for Q${r + 2} → backtrack: remove Q${r + 1} from column ${c + 1}.` });
      } else frames.push({ q: [...q], row: r, col: c, ok: false, note: `Q${r + 1} at row ${r + 1}, column ${c + 1}: attacked (same column or diagonal).` });
    }
    return false;
  };
  go(0);
  frames.push({ q: [...q], row: -1, col: -1, ok: true, note: `Solution: (Q1, Q2, Q3, Q4) in columns (${q.map((x) => x! + 1).join(", ")}). Its mirror image (3, 1, 4, 2) is the other solution.` });
  return frames;
}

/** Job assignment cost as in class: cost so far + each later worker takes its cheapest still-free job. */
export function assignCost(C: number[][], fixed: number[]) {
  const used = new Set(fixed);
  let cost = fixed.reduce((s, j, w) => s + C[w]![j]!, 0);
  const full = [...fixed];
  for (let w = fixed.length; w < C.length; w++) {
    let best = -1;
    for (let j = 0; j < C.length; j++) if (!used.has(j) && (best === -1 || C[w]![j]! < C[w]![best]!)) best = j;
    used.add(best);
    full.push(best);
    cost += C[w]![best]!;
  }
  return { cost, full };
}

/** Kruskal: sort edges, take each one that joins two different trees (union-find). */
export function kruskal(nodes: string[], edges: [string, string, number][]) {
  const parent = new Map(nodes.map((v) => [v, v]));
  const find = (v: string): string => (parent.get(v) === v ? v : find(parent.get(v)!));
  const sorted = [...edges].sort((a, b) => a[2] - b[2]);
  const steps: { e: [string, string, number]; ok: boolean; sets: string[] }[] = [];
  let cost = 0;
  for (const e of sorted) {
    const ru = find(e[0]);
    const rv = find(e[1]);
    const ok = ru !== rv;
    if (ok) {
      parent.set(ru, rv);
      cost += e[2];
    }
    const groups = new Map<string, string[]>();
    for (const v of nodes) groups.set(find(v), [...(groups.get(find(v)) ?? []), v]);
    steps.push({ e, ok, sets: [...groups.values()].map((g) => `{${g.join(", ")}}`) });
  }
  return { sorted, steps, cost, tree: steps.filter((s) => s.ok).map((s) => s.e) };
}

/** Prim from s: repeatedly add the cheapest edge leaving the tree (ties: the earlier vertex name). */
export function prim(nodes: string[], edges: [string, string, number][], s: string) {
  const inT = new Set([s]);
  const steps: { e: [string, string, number]; cands: [string, string, number][] }[] = [];
  let cost = 0;
  while (inT.size < nodes.length) {
    const cands = edges.filter(([u, v]) => inT.has(u) !== inT.has(v)).map(([u, v, w]) => (inT.has(u) ? [u, v, w] : [v, u, w]) as [string, string, number]);
    cands.sort((a, b) => a[2] - b[2] || a[1].localeCompare(b[1]));
    const e = cands[0]!;
    inT.add(e[1]);
    cost += e[2];
    steps.push({ e, cands });
  }
  return { steps, cost };
}

/** Brute force: every permutation of jobs (or cities) and its cost. */
export function permutations<T>(xs: T[]): T[][] {
  if (xs.length <= 1) return [xs];
  return xs.flatMap((x, i) => permutations([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
}

/* ============================================================ class examples (from the notes) */

export const EX = {
  bubble: [46, 91, 23, 2, 69],
  bubbleMid: [20, 10, 50, 40],
  selIns: [20, 16, 3, 40, 55, 1, 7],
  merge: [60, 25, 14, 3, 49, 79, 20, 38, 57],
  quick: [22, 67, 43, 58, 7, 19, 61, 10, 70],
  quickWorst: [90, 80, 70, 60, 50, 40, 30, 20],
  bin: [10, 20, 30, 40, 50, 60, 70, 80, 90],
  radix: [231, 69, 8, 740, 599, 801],
  bucket: [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68],
  // End-sem June 2026 page-2 data
  mcmP: [5, 4, 6, 2, 7],
  lcsPX: "PHILLIPINES",
  lcsPY: "PHILLIPS",
  huffP: [
    { s: "A", f: 24 },
    { s: "B", f: 12 },
    { s: "C", f: 10 },
    { s: "D", f: 8 },
    { s: "E", f: 8 },
  ],
  bfP: [
    [1, 2, 6],
    [1, 3, 5],
    [2, 4, -1],
    [3, 2, -2],
    [3, 4, 4],
    [3, 5, 3],
    [4, 5, 3],
  ] as Edge[],
  // BCA (CAP052M403) End-sem June 2026 data
  mcmBca: [4, 5, 3, 2],
  lcsBX: "POLYNOMIAL",
  lcsBY: "NOMINAL",
  ksBV: [10, 5, 15, 7, 6, 18, 3],
  ksBW: [2, 3, 5, 7, 1, 4, 1],
  ksBNames: ["A", "B", "C", "D", "E", "F", "G"],
  mstNodes: ["A", "B", "C", "D", "E", "F"],
  mst: [
    ["A", "B", 7],
    ["A", "C", 8],
    ["B", "C", 3],
    ["B", "D", 6],
    ["C", "D", 4],
    ["C", "E", 3],
    ["D", "E", 2],
    ["D", "F", 5],
    ["E", "F", 2],
  ] as [string, string, number][],
  // metric 5-city instance (A–E) for the approximation algorithm
  tspA: [
    [0, 30, 10, 30, 60],
    [30, 0, 30, 10, 30],
    [10, 30, 0, 30, 50],
    [30, 10, 30, 0, 40],
    [60, 30, 50, 40, 0],
  ],
  mcmA: [30, 1, 40, 10, 25],
  mcmB: [15, 10, 25, 5, 10],
  lcsX: "ABCBDAB",
  lcsY: "BDCABA",
  ksV: [10, 40, 30, 50],
  ksW: [5, 4, 6, 3],
  ksCap: 10,
  fracW: [5, 10, 20, 30, 40],
  fracV: [30, 20, 100, 90, 160],
  fracCap: 60,
  huff: [
    { s: "A", f: 25 },
    { s: "B", f: 15 },
    { s: "C", f: 10 },
    { s: "D", f: 5 },
    { s: "E", f: 20 },
    { s: "F", f: 13 },
  ],
  jobs: [
    { id: "J1", d: 5, p: 200 },
    { id: "J2", d: 3, p: 180 },
    { id: "J3", d: 3, p: 190 },
    { id: "J4", d: 2, p: 300 },
    { id: "J5", d: 4, p: 120 },
    { id: "J6", d: 2, p: 100 },
  ],
  dij: [
    [1, 2, 2],
    [1, 3, 4],
    [2, 3, 1],
    [2, 4, 7],
    [3, 5, 3],
    [5, 4, 2],
    [4, 6, 1],
    [5, 6, 5],
  ] as Edge[],
  bf: [
    [1, 2, 6],
    [1, 3, 5],
    [1, 4, 5],
    [2, 5, -1],
    [3, 2, -2],
    [3, 5, 1],
    [4, 3, -2],
    [4, 6, -1],
    [5, 7, 3],
    [6, 7, 3],
  ] as Edge[],
  floyd: [
    [0, 8, INF, 1],
    [INF, 0, 1, INF],
    [4, INF, 0, INF],
    [INF, 2, 9, 0],
  ],
  assign: [
    [9, 2, 7, 8],
    [6, 4, 3, 7],
    [5, 8, 1, 8],
    [7, 6, 9, 4],
  ],
  tsp: [
    [0, 10, 15, 20],
    [10, 0, 35, 25],
    [15, 35, 0, 30],
    [20, 25, 30, 0],
  ],
  tree: { A: ["B", "C"], B: ["D", "E"], C: ["F", "G"] } as Record<string, string[]>,
};

/* ============================================================ self-check: node src/components/viz/daa-algo.ts */

declare const process: { argv: string[] } | undefined;
if (typeof process !== "undefined" && process.argv[1]?.endsWith("daa-algo.ts")) {
  const log = (k: string, v: unknown) => console.log(k.padEnd(14), typeof v === "string" ? v : JSON.stringify(v));
  const bm = bubbleFrames(EX.bubbleMid).at(-1)!;
  log("bubble mid", { swaps: bm.swaps, comps: bm.comps, a: bm.a });
  log("bubble 5", bubbleFrames(EX.bubble).at(-1)!.note);
  log("selection", selectionFrames(EX.selIns).at(-1)!.note);
  log("insertion", insertionFrames(EX.selIns).at(-1)!.note);
  const qf = quickFrames(EX.quick);
  log("quick 1st part", qf.find((f) => f.note.startsWith("up ≥ down"))!.a);
  log("quick", qf.at(-1)!.note);
  log("quick worst", quickFrames(EX.quickWorst).at(-1)!.note);
  log("merge rows", mergeRows(EX.merge).map((r) => r.parts.map((p) => p.join(" ")).join(" | ")));
  log("merge two", mergeTwoFrames([3, 14, 25, 60], [20, 38, 49, 57, 79]).at(-1)!.note);
  log("bin 30", binaryFrames(EX.bin, 30).map((f) => f.note));
  log("bin 35", binaryFrames(EX.bin, 35).length);
  log("1.g n=16", halvingInner(16));
  log("1.g n=1024", halvingInner(1024).total);
  log("master 2b(i)", master({ a: 64, b: 8, k: 2, p: 1 }));
  log("master 2b(ii)", master({ a: 3, b: 1.5, k: 1, p: 0 }));
  log("master mid7", master({ a: 2, b: 2, k: 2, p: 0 }));
  for (const p of [EX.mcmP, EX.mcmA, EX.mcmB]) {
    const r = mcm(p);
    log("mcm " + p.join(","), { best: r.best, order: r.order, m: r.m.slice(1).map((x) => x.slice(1)), s: r.s.slice(1).map((x) => x.slice(1)) });
  }
  const L = lcs(EX.lcsX, EX.lcsY);
  log("lcs", { len: L.len, seq: L.seq });
  log("lcs miss", lcs("mississippi", "missing").seq);
  log("lcs mala", lcs("malayalam", "malayam").seq);
  const K = knapsack01(EX.ksV, EX.ksW, EX.ksCap);
  log("ks01", { best: K.best, take: K.take, V: K.V });
  log("ks01 W=8", knapsack01([1, 2, 5, 6], [2, 3, 4, 5], 8));
  log("frac", fractionalKnapsack(EX.fracW, EX.fracV, EX.fracCap));
  const H = huffman(EX.huff);
  log("huffman", { codes: H.codes, bits: H.bits, total: H.total });
  log("huff miss", huffman([{ s: "m", f: 1 }, { s: "i", f: 4 }, { s: "s", f: 4 }, { s: "p", f: 2 }]).codes);
  log("jobs", jobSequence(EX.jobs));
  log("jobs small", jobSequence([{ id: "J1", d: 2, p: 60 }, { id: "J2", d: 1, p: 100 }, { id: "J3", d: 3, p: 20 }, { id: "J4", d: 2, p: 40 }, { id: "J5", d: 1, p: 20 }]).profit);
  log("dijkstra", dijkstra(6, EX.dij, 1).frames.map((f) => `${f.u}: ${f.d.slice(1).map(show).join(" ")}`));
  log("bellman", bellmanFord(7, EX.bf, 1).rounds.map((r) => r.slice(1).join(" ")));
  log("floyd", floyd(EX.floyd).map((A) => A.map((r) => r.map(show).join(" ")).join(" / ")));
  log("bfs", bfs(EX.tree, "A").map((f) => f.v).join(","));
  log("dfs", dfs(EX.tree, "A").map((f) => f.v).join(","));
  log("queens", nQueens(4).at(-1)!.note + ` (${nQueens(4).length} frames)`);
  const perms = permutations([0, 1, 2, 3]).map((p) => ({ p: p.join(""), c: p.reduce((s, j, w) => s + EX.assign[w]![j]!, 0) }));
  log("assign best", perms.sort((x, y) => x.c - y.c).slice(0, 3));
  log("assign lvl1", [0, 1, 2, 3].map((j) => assignCost(EX.assign, [j]).cost));
  log("assign lvl2", [0, 2, 3].map((j) => assignCost(EX.assign, [1, j]).cost));
  log("assign lvl3", [assignCost(EX.assign, [1, 0, 2]).cost, assignCost(EX.assign, [1, 0, 3]).cost]);
  const tours = permutations([1, 2, 3]).map((p) => {
    const r = [0, ...p, 0];
    return { r: r.join(""), c: r.slice(1).reduce((s, x, k) => s + EX.tsp[r[k]!]![x]!, 0) };
  });
  log("tsp", tours);
  log("PYQ lcs", lcs(EX.lcsPX, EX.lcsPY).seq);
  const HP = huffman(EX.huffP);
  log("PYQ huffman", { codes: HP.codes, bits: HP.bits, total: HP.total });
  const BP = bellmanFord(5, EX.bfP, 1);
  log("PYQ bellman", BP.rounds.map((r) => r.slice(1).map(show).join(" ")));
  log("PYQ bf log", BP.log.map((r) => r.filter((x) => x.changed).map((x) => `d${x.y}=${x.nw}`).join(",")));
  const TA = tspApprox(EX.tspA);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) for (let k = 0; k < 5; k++) if (EX.tspA[i]![j]! > EX.tspA[i]![k]! + EX.tspA[k]![j]!) log("NOT METRIC", [i, j, k]);
  log("tsp approx", TA);
  log("BCA mcm", (() => { const r = mcm(EX.mcmBca); return { best: r.best, order: r.order, m: r.m.slice(1).map((x) => x.slice(1)), s: r.s.slice(1).map((x) => x.slice(1)) }; })());
  const LB = lcs(EX.lcsBX, EX.lcsBY);
  log("BCA lcs", { len: LB.len, seq: LB.seq });
  const KB = knapsack01(EX.ksBV, EX.ksBW, 10);
  log("BCA ks", { best: KB.best, take: KB.take.map((i) => EX.ksBNames[i - 1]), V: KB.V.map((r) => r.join(" ")) });
  const kb = permutations([0]).length && (() => { let b = 0, bs = ""; for (let m = 0; m < 128; m++) { let w = 0, v = 0, nm = ""; for (let i = 0; i < 7; i++) if (m >> i & 1) { w += EX.ksBW[i]!; v += EX.ksBV[i]!; nm += EX.ksBNames[i]; } if (w <= 10 && v > b) { b = v; bs = nm; } else if (w <= 10 && v === b) bs += "/" + nm; } return b + " " + bs; })();
  log("BCA ks brute", kb);
  const KR = kruskal(EX.mstNodes, EX.mst);
  log("kruskal", KR.steps.map((x) => `${x.e.join("")} ${x.ok ? "take" : "reject"} ${x.sets.join(" ")}`).concat(`cost ${KR.cost}`));
  const PR = prim(EX.mstNodes, EX.mst, "A");
  log("prim", PR.steps.map((x) => `${x.e.join("")} from ${x.cands.map((c) => c[0] + c[1] + c[2]).join(",")}`).concat(`cost ${PR.cost}`));
  log("fib tree 5", fibTree(5).calls);
  log("log1.5(3)", Math.log(3) / Math.log(1.5));
}
