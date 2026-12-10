"use client";

// Design & Analysis of Algorithms visuals, part 2: DP tables, greedy, graphs, backtracking,
// branch & bound, TSP, Strassen and complexity classes. Numbers come from ./daa-algo.
import { Fragment, useId, useState, type ReactElement } from "react";
import { cn } from "@/lib/utils";
import { AX, Note, Stat, T } from "./dc-kit";
import { assignCost, bellmanFord, bfs, dfs, dijkstra, EX, floyd, fractionalKnapsack, huffman, INF, jobSequence, knapsack01, kruskal, lcs, mcm, nQueens, permutations, prim, show, tspApprox, type Edge } from "./daa-algo";
import { Controls, Fig, MiniTable, pc, Seg, usePlayer } from "./kit";

/* ============================================================ graph drawing */

type GNode = { id: string | number; x: number; y: number; low?: boolean; br?: boolean };
type GEdge = { u: string | number; v: string | number; w?: number | string; on?: boolean; bad?: boolean };

function Graph({ nodes, edges, w, h, dir = true, fill, badge, label, uid }: { nodes: GNode[]; edges: GEdge[]; w: number; h: number; dir?: boolean; fill?: (id: GNode["id"]) => string | undefined; badge?: (id: GNode["id"]) => string | undefined; label: string; uid: string }) {
  const at = new Map(nodes.map((n) => [n.id, n]));
  const R = 15;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={label}>
      <defs>
        {["n", "on", "bad"].map((k) => (
          <marker key={k} id={`${uid}-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={k === "on" ? "var(--ds-accent)" : k === "bad" ? "var(--ds-hue-red)" : AX} />
          </marker>
        ))}
      </defs>
      {edges.map((e, k) => {
        const a = at.get(e.u)!;
        const b = at.get(e.v)!;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const L = Math.hypot(dx, dy);
        const ux = dx / L;
        const uy = dy / L;
        const col = e.bad ? "var(--ds-hue-red)" : e.on ? "var(--ds-accent)" : AX;
        const mx = (a.x + b.x) / 2 - uy * 10;
        const my = (a.y + b.y) / 2 + ux * 10;
        return (
          <g key={k}>
            <line x1={a.x + ux * R} y1={a.y + uy * R} x2={b.x - ux * (R + 2)} y2={b.y - uy * (R + 2)} stroke={col} strokeWidth={e.on || e.bad ? 3 : 1.6} markerEnd={dir ? `url(#${uid}-${e.bad ? "bad" : e.on ? "on" : "n"})` : undefined} style={{ transition: "stroke 300ms" }} />
            {e.w !== undefined && (
              <text x={mx} y={my + 3} textAnchor="middle" {...T} fontSize={11} fill={col}>
                {e.w}
              </text>
            )}
          </g>
        );
      })}
      {nodes.map((n) => {
        const f = fill?.(n.id);
        const b = badge?.(n.id);
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={R} fill={f ?? "var(--ds-bg-elevated)"} stroke={f ? f : AX} strokeWidth={2} style={{ transition: "fill 300ms" }} />
            <text x={n.x} y={n.y + 4} textAnchor="middle" {...T} fontSize={12} fill={f ? "white" : "currentColor"}>
              {n.id}
            </text>
            {b !== undefined && (
              <text x={n.br ? n.x + R + 3 : n.x} y={n.low ? n.y + R + 14 : n.br ? n.y + R + 4 : n.y - R - 5} textAnchor={n.br ? "start" : "middle"} {...T} fontSize={11} fill="var(--ds-hue-orange)">
                {b}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ============================================================ shortest paths */

const DIJ_POS: GNode[] = [
  { id: 1, x: 40, y: 110 },
  { id: 2, x: 150, y: 40 },
  { id: 3, x: 150, y: 180, low: true },
  { id: 4, x: 290, y: 40 },
  { id: 5, x: 290, y: 180, low: true },
  { id: 6, x: 400, y: 110 },
];

export function DijkstraPlayer() {
  const { frames } = dijkstra(6, EX.dij, 1);
  const all = [{ u: 0, d: [INF, 0, INF, INF, INF, INF, INF], S: [] as number[] }, ...frames];
  const [p, ref] = usePlayer(all.length, { ms: 1500, start: "start" });
  const f = all[p.i]!;
  const tree = (e: Edge) => f.S.includes(e[0]) && f.d[e[0]]! + e[2] === f.d[e[1]] && f.S.includes(e[1]);
  return (
    <Fig title="Dijkstra's algorithm from source 1" hint="Greedy: always take the unfinished vertex with the SMALLEST distance into S, then relax its outgoing edges: if d[u] + w(u, v) < d[v], set d[v] = d[u] + w(u, v). Works only with non-negative weights.">
      <div ref={ref}>
        <Graph uid="dij" label="Directed weighted graph" w={440} h={222} nodes={DIJ_POS} edges={EX.dij.map((e) => ({ u: e[0], v: e[1], w: e[2], on: tree(e) }))} fill={(id) => (id === f.u ? "var(--ds-hue-orange)" : f.S.includes(id as number) ? "var(--ds-hue-green)" : undefined)} badge={(id) => show(f.d[id as number]!)} />
        <MiniTable head={["Taken into S", "d[2]", "d[3]", "d[4]", "d[5]", "d[6]"]} rows={all.slice(1, p.i + 1).map((x) => [x.u, ...x.d.slice(2).map(show)])} hi={p.i - 1} />
        <Controls p={p}>{p.i === 0 ? "Initialise: d[1] = 0, every other d = ∞, S = { }." : `Take vertex ${f.u} (smallest d = ${f.d[f.u]}) into S = {${f.S.join(", ")}} and relax its edges.${p.i === all.length - 1 ? " Final: d = 0, 2, 3, 8, 6, 9 for vertices 1–6." : ""}`}</Controls>
      </div>
    </Fig>
  );
}

const BF_POS: GNode[] = [
  { id: 1, x: 40, y: 120 },
  { id: 2, x: 150, y: 40 },
  { id: 3, x: 150, y: 120, br: true },
  { id: 4, x: 150, y: 200, low: true },
  { id: 5, x: 290, y: 40 },
  { id: 6, x: 290, y: 200 },
  { id: 7, x: 400, y: 120 },
];

const BFP_POS: GNode[] = [
  { id: 1, x: 40, y: 125 },
  { id: 2, x: 170, y: 40 },
  { id: 3, x: 170, y: 210, low: true },
  { id: 4, x: 360, y: 40 },
  { id: 5, x: 360, y: 210, low: true },
];

const BF_SETS = {
  p: { n: 5, edges: EX.bfP, pos: BFP_POS, h: 245, title: "Bellman-Ford on the PYQ graph, source s = 1" },
  c: { n: 7, edges: EX.bf, pos: BF_POS, h: 240, title: "Bellman-Ford from source 1 (negative edges allowed)" },
};

export function BellmanPlayer() {
  const [m, setM] = useState<"p" | "c">("p");
  const G = BF_SETS[m];
  return (
    <Fig title={G.title} hint="Relax EVERY edge, in a fixed order, |V| − 1 times: if d[u] + w(u, v) < d[v] then d[v] = d[u] + w(u, v). Stop early when a round changes nothing. A further change after |V| − 1 rounds means a negative-weight cycle.">
      <Seg value={m} onChange={setM} label="Graph" options={[{ v: "p", l: "PYQ graph (5 vertices)" }, { v: "c", l: "Class graph (7 vertices)" }]} />
      <BfRun key={m} {...G} />
    </Fig>
  );
}

function BfRun({ n, edges, pos, h }: { n: number; edges: Edge[]; pos: GNode[]; h: number }) {
  const { rounds, log } = bellmanFord(n, edges, 1);
  const init = [INF, 0, ...Array(n - 1).fill(INF)];
  const all = [init, ...rounds];
  const [p, ref] = usePlayer(all.length, { ms: 2600, start: "start" });
  const d = all[p.i]!;
  const steps = p.i > 0 ? log[p.i - 1]! : [];
  const order = edges.map((e) => `(${e[0]},${e[1]})`).join(", ");
  const last = p.i === all.length - 1;
  return (
    <div ref={ref}>
      <Graph uid={`bf${n}`} label="Weighted directed graph with negative edges" w={440} h={h} nodes={pos} edges={edges.map((e) => ({ u: e[0], v: e[1], w: e[2], bad: e[2] < 0, on: steps.some((x) => x.changed && x.x === e[0] && x.y === e[1]) }))} badge={(id) => show(d[id as number]!)} fill={(id) => (id === 1 ? "var(--ds-hue-green)" : undefined)} />
      <p className="mb-2 font-mono text-xs font-bold text-secondary-fg">Edge order: {order}</p>
      <MiniTable head={["Round", ...Array.from({ length: n }, (_, k) => `d[${k + 1}]`)]} rows={all.slice(0, p.i + 1).map((r, k) => [k === 0 ? "init" : k, ...r.slice(1).map(show)])} hi={p.i} />
      {p.i > 0 && (
        <ul className="mt-2 grid gap-1 font-mono text-xs font-bold sm:grid-cols-2">
          {steps.map((x, k) => (
            <li key={k} className={cn("rounded-md px-2 py-1", x.changed ? "bg-accent-subtle text-fg" : "bg-subtle text-secondary-fg")}>
              ({x.x},{x.y}): {x.dx === INF ? `d[${x.x}] = ∞, skip` : `d[${x.y}] = min(${show(x.old)}, ${x.dx} + (${x.w})) = ${x.nw}`}
              {x.changed ? " ✓" : ""}
            </li>
          ))}
        </ul>
      )}
      <Controls p={p}>{p.i === 0 ? "Initialise: d[s] = d[1] = 0, every other d = ∞." : last && steps.every((x) => !x.changed) ? `Round ${p.i}: no edge relaxes, so stop. Final distances: ${d.slice(1).map((v, k) => `d[${k + 1}] = ${show(v)}`).join(", ")}.` : `Round ${p.i}: relax all ${edges.length} edges in order; ${steps.filter((x) => x.changed).length} of them improve a distance (✓).`}</Controls>
    </div>
  );
}

/** Why Dijkstra fails with a negative edge and Bellman-Ford does not. */
export function DijVsBf() {
  const [m, setM] = useState<"d" | "b">("d");
  const nodes: GNode[] = [
    { id: "S", x: 50, y: 90 },
    { id: "A", x: 210, y: 30 },
    { id: "B", x: 210, y: 150, low: true },
  ];
  const d = m === "d" ? { S: "0", A: "2 ✗", B: "5" } : { S: "0", A: "1 ✓", B: "5" };
  return (
    <Fig title="Dijkstra vs Bellman-Ford on a negative edge" hint="Dijkstra fixes A as soon as it is taken (d = 2) and never revisits it, so the cheaper path S → B → A (5 − 4 = 1) is missed. Bellman-Ford relaxes every edge V − 1 times, so it finds 1.">
      <Seg value={m} onChange={setM} label="Algorithm" options={[{ v: "d", l: "Dijkstra (greedy)" }, { v: "b", l: "Bellman-Ford (DP)" }]} />
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_1fr]">
        <Graph uid={`dvb${m}`} label="S to A 2, S to B 5, B to A minus 4" w={260} h={192} nodes={nodes} edges={[{ u: "S", v: "A", w: 2, on: m === "d" }, { u: "S", v: "B", w: 5, on: m === "b" }, { u: "B", v: "A", w: -4, bad: true, on: m === "b" }]} badge={(id) => d[id as "S"]} fill={(id) => (id === "A" ? (m === "d" ? "var(--ds-hue-red)" : "var(--ds-hue-green)") : undefined)} />
        <ol className="flex flex-col gap-1 text-sm font-bold">
          {(m === "d"
            ? ["Take S (0): d[A] = 2, d[B] = 5.", "Take A (2): A is FINAL now.", "Take B (5): 5 − 4 = 1 < 2, but A is already final → ignored.", "Result d[A] = 2: WRONG."]
            : ["Round 1: S→A gives 2, S→B gives 5, B→A gives 5 − 4 = 1.", "Round 2: no change → stop.", "Result d[A] = 1: CORRECT.", "Also detects negative cycles."]
          ).map((x, k) => (
            <li key={k} className="rounded-md bg-subtle px-2 py-1">
              {k + 1}. {x}
            </li>
          ))}
        </ol>
      </div>
    </Fig>
  );
}

export function FloydPlayer() {
  const As = floyd(EX.floyd);
  const [p, ref] = usePlayer(As.length, { ms: 1800, start: "start" });
  const A = As[p.i]!;
  const prev = As[Math.max(0, p.i - 1)]!;
  const k = p.i - 1;
  const changes: string[] = [];
  if (p.i > 0)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        if (A[i]![j] !== prev[i]![j]) changes.push(`A${"⁰¹²³⁴"[p.i]}[${i + 1},${j + 1}] = min(${show(prev[i]![j]!)}, ${prev[i]![k]} + ${prev[k]![j]}) = ${A[i]![j]}`);
  return (
    <Fig title="Floyd-Warshall: all-pairs shortest paths" hint="Aᵏ[i, j] = min(Aᵏ⁻¹[i, j], Aᵏ⁻¹[i, k] + Aᵏ⁻¹[k, j]): allow vertex k as an intermediate stop. Row k and column k stay the same in Aᵏ. Three nested loops → O(n³) time, O(n²) space.">
      <div ref={ref} className="grid items-start gap-3 sm:grid-cols-[auto_1fr]">
        <Graph uid="fw" label="Four-vertex directed graph" w={200} h={190} nodes={[{ id: 1, x: 100, y: 25 }, { id: 2, x: 175, y: 95 }, { id: 3, x: 100, y: 165 }, { id: 4, x: 25, y: 95 }]} edges={[{ u: 1, v: 2, w: 8 }, { u: 1, v: 4, w: 1 }, { u: 2, v: 3, w: 1 }, { u: 3, v: 1, w: 4 }, { u: 4, v: 2, w: 2 }, { u: 4, v: 3, w: 9 }]} fill={(id) => (id === p.i ? "var(--ds-hue-orange)" : undefined)} />
        <div>
          <p className="mb-1 font-mono text-sm font-extrabold">A{"⁰¹²³⁴"[p.i]} {p.i > 0 && <span className="text-secondary-fg">(via vertex {p.i})</span>}</p>
          <div className="grid w-fit grid-cols-5 gap-0.5 font-mono text-sm font-extrabold tabular-nums">
            <span />
            {[1, 2, 3, 4].map((j) => (
              <span key={j} className="grid h-8 w-10 place-items-center text-secondary-fg">
                {j}
              </span>
            ))}
            {A.map((row, i) => (
              <Fragment key={i}>
                <span className="grid h-8 w-8 place-items-center text-secondary-fg">{i + 1}</span>
                {row.map((v, j) => (
                  <span key={j} className={cn("grid h-8 w-10 place-items-center rounded-md border-2 transition-colors duration-300", v !== prev[i]![j] && p.i > 0 ? "border-(--ds-hue-orange) bg-(--ds-hue-orange) text-white" : p.i > 0 && (i === k || j === k) ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
                    {show(v)}
                  </span>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <Controls p={p}>{p.i === 0 ? "A⁰ = the weight matrix (∞ where there is no edge)." : changes.length ? changes.join("; ") : `No entry improves through vertex ${p.i}.`}</Controls>
    </Fig>
  );
}

/* ============================================================ BFS / DFS */

const TREE_POS: GNode[] = [
  { id: "A", x: 220, y: 30 },
  { id: "B", x: 120, y: 100 },
  { id: "C", x: 320, y: 100 },
  { id: "D", x: 60, y: 175 },
  { id: "E", x: 170, y: 175 },
  { id: "F", x: 270, y: 175 },
  { id: "G", x: 380, y: 175 },
];

export function Traversal({ start = "bfs" }: { start?: "bfs" | "dfs" }) {
  const [m, setM] = useState(start);
  return (
    <Fig title="Graph traversal: BFS (queue) vs DFS (stack)" hint="BFS visits level by level using a QUEUE (FIFO) and finds shortest paths in unweighted graphs. DFS goes as deep as possible first using a STACK / recursion (LIFO); used for path finding and cycle detection. Both O(V + E) with an adjacency list, O(V²) with a matrix; space O(V).">
      <Seg value={m} onChange={setM} label="Traversal" options={[{ v: "bfs", l: "BFS" }, { v: "dfs", l: "DFS" }]} />
      <TravRun key={m} m={m} />
    </Fig>
  );
}

function TravRun({ m }: { m: "bfs" | "dfs" }) {
  const frames = m === "bfs" ? bfs(EX.tree, "A") : dfs(EX.tree, "A");
  const [p, ref] = usePlayer(frames.length, { ms: 1200, start: "start" });
  const f = frames[p.i]!;
  const edges = Object.entries(EX.tree).flatMap(([u, vs]) => vs.map((v) => ({ u, v, on: f.order.includes(u) && f.order.includes(v) })));
  return (
    <div ref={ref}>
      <Graph uid={`tr${m}`} label="Graph A to G" w={440} h={200} dir={false} nodes={TREE_POS} edges={edges} fill={(id) => (id === f.v ? "var(--ds-hue-orange)" : f.order.includes(id as string) ? "var(--ds-hue-green)" : undefined)} badge={(id) => (f.order.includes(id as string) ? String(f.order.indexOf(id as string) + 1) : undefined)} />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">{m === "bfs" ? "Queue (front →)" : "Stack (top →)"}</span>
        {(m === "bfs" ? f.ds : [...f.ds].reverse()).map((x) => (
          <span key={x} className="rounded-md border-2 border-(--ds-accent) bg-accent-subtle px-2 font-mono text-sm font-extrabold text-primary">
            {x}
          </span>
        ))}
        {!f.ds.length && <span className="text-xs font-bold text-secondary-fg">empty</span>}
      </div>
      <Controls p={p}>
        Visit <strong>{f.v}</strong>. Order so far: <span className="font-mono font-extrabold">{f.order.join(", ")}</span>
      </Controls>
    </div>
  );
}

/* ============================================================ DP tables */

export function McmPlayer({ start = "p" }: { start?: "p" | "q" | "a" | "b" }) {
  const [m, setM] = useState<"p" | "q" | "a" | "b">(start);
  return (
    <Fig title="Matrix chain multiplication (DP)" hint="m[i, j] = min over i ≤ k < j of { m[i, k] + m[k+1, j] + pᵢ₋₁·pₖ·pⱼ }, with m[i, i] = 0. Fill diagonal by diagonal (chain length 2, 3, 4); s[i, j] records the best k, which gives the brackets. O(n³) time, O(n²) space.">
      <Seg value={m} onChange={setM} label="Example" options={[{ v: "p", l: "PYQ: 5×4, 4×6, 6×2, 2×7" }, { v: "q", l: "BCA PYQ: ⟨4, 5, 3, 2⟩" }, { v: "a", l: "30×1, 1×40, 40×10, 10×25" }, { v: "b", l: "⟨15, 10, 25, 5, 10⟩" }]} />
      <McmRun key={m} p={m === "p" ? EX.mcmP : m === "q" ? EX.mcmBca : m === "a" ? EX.mcmA : EX.mcmB} />
    </Fig>
  );
}

function McmRun({ p: dims }: { p: number[] }) {
  const r = mcm(dims);
  const [p, ref] = usePlayer(r.fills.length + 1, { ms: 2000, start: "start" });
  const filled = r.fills.slice(0, p.i);
  const cur = r.fills[p.i - 1];
  const has = (i: number, j: number) => i === j || filled.some((f) => f.i === i && f.j === j);
  const n = dims.length - 1;
  const idx = Array.from({ length: n }, (_, k) => k + 1);
  const grid = (t: number[][], isS: boolean) => (
    <div className="grid w-fit gap-0.5 font-mono text-xs font-extrabold tabular-nums" style={{ gridTemplateColumns: `2.25rem repeat(${n}, 3rem)` }}>
      <span className="grid h-7 w-9 place-items-center text-secondary-fg">{isS ? "s" : "m"}</span>
      {idx.map((j) => (
        <span key={j} className="grid h-7 w-12 place-items-center text-secondary-fg">
          {j}
        </span>
      ))}
      {idx.map((i) => (
        <Fragment key={i}>
          <span className="grid h-7 w-9 place-items-center text-secondary-fg">{i}</span>
          {idx.map((j) => (
            <span key={j} className={cn("grid h-7 w-12 place-items-center rounded-md border-2", j < i ? "border-transparent" : cur && cur.i === i && cur.j === j ? "border-(--ds-hue-orange) bg-(--ds-hue-orange) text-white" : has(i, j) ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
              {j < i ? "" : has(i, j) ? (isS ? (i === j ? "–" : t[i]![j]) : t[i]![j]) : ""}
            </span>
          ))}
        </Fragment>
      ))}
    </div>
  );
  const P = dims.map((x, k) => `p${"₀₁₂₃₄"[k]} = ${x}`).join(", ");
  return (
    <div ref={ref}>
      <p className="mb-2 font-mono text-xs font-bold text-secondary-fg">{P}</p>
      <div className="flex flex-wrap gap-4">
        {grid(r.m, false)}
        {grid(r.s, true)}
      </div>
      <Controls p={p}>
        {cur ? (
          <>
            m[{cur.i}, {cur.j}] = min of{" "}
            {cur.tries.map((t) => `k=${t.k}: m[${cur.i},${t.k}] + m[${t.k + 1},${cur.j}] + ${dims[cur.i - 1]}·${dims[t.k]}·${dims[cur.j]} = ${t.cost}`).join(";  ")} → <strong>{r.m[cur.i]![cur.j]}</strong>
            {p.i === r.fills.length && (
              <>
                . Minimum = <strong>{r.best}</strong> scalar multiplications, order <strong className="font-mono">{r.order}</strong>.
              </>
            )}
          </>
        ) : (
          "Diagonal m[i, i] = 0: a single matrix needs no multiplication."
        )}
      </Controls>
    </div>
  );
}

export function LcsPlayer({ start = "p" }: { start?: "p" | "q" | "c" }) {
  const [m, setM] = useState<"p" | "q" | "c">(start);
  const [X, Y] = m === "p" ? [EX.lcsPX, EX.lcsPY] : m === "q" ? [EX.lcsBX, EX.lcsBY] : [EX.lcsX, EX.lcsY];
  return (
    <Fig title={`Longest common subsequence: X = ${X}, Y = ${Y}`} hint="c[i, j] = 0 if i = 0 or j = 0; c[i−1, j−1] + 1 (↖) if xᵢ = yⱼ; else max(c[i−1, j] (↑), c[i, j−1] (←)). Trace back from c[m, n] following the arrows; every ↖ is a letter of the LCS. Time O(mn).">
      <Seg value={m} onChange={setM} label="Example" options={[{ v: "p", l: "PYQ: phillipines / phillips" }, { v: "q", l: "BCA PYQ: polynomial / nominal" }, { v: "c", l: "ABCBDAB / BDCABA" }]} />
      <LcsRun key={m} X={X} Y={Y} />
    </Fig>
  );
}

function LcsRun({ X, Y }: { X: string; Y: string }) {
  const r = lcs(X, Y);
  const [p, ref] = usePlayer(X.length + 2, { ms: 1300, start: "start" });
  const rowsShown = Math.min(p.i, X.length);
  const trace = p.i === X.length + 1;
  const onPath = (i: number, j: number) => trace && r.path.some(([a, b]) => a === i && b === j);
  return (
    <div ref={ref}>
      <div className="overflow-x-auto">
        <div className="grid w-fit gap-0.5 font-mono text-xs font-extrabold tabular-nums" style={{ gridTemplateColumns: `repeat(${Y.length + 2}, 2.25rem)` }}>
          <span />
          <span className="grid h-8 place-items-center text-secondary-fg">yⱼ</span>
          {Y.split("").map((ch, j) => (
            <span key={j} className="grid h-8 place-items-center text-(--ds-hue-blue)">
              {ch}
            </span>
          ))}
          {Array.from({ length: X.length + 1 }, (_, i) => (
            <Fragment key={i}>
              <span className="grid h-8 place-items-center text-(--ds-hue-blue)">{i === 0 ? "xᵢ" : X[i - 1]}</span>
              {Array.from({ length: Y.length + 1 }, (_, j) => {
                const vis = i <= rowsShown;
                return (
                  <span key={j} className={cn("grid h-8 place-items-center rounded-md border-2 transition-colors duration-300", onPath(i, j) ? (r.b[i]![j] === "↖" ? "border-success bg-success text-white" : "border-success bg-success-subtle") : i === rowsShown && !trace && i > 0 ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
                    {vis ? (
                      <>
                        <span className="text-[9px] opacity-70">{r.b[i]![j]}</span>
                        {r.c[i]![j]}
                      </>
                    ) : (
                      ""
                    )}
                  </span>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
      <Controls p={p}>{p.i === 0 ? "Row 0 and column 0 are 0: the LCS with an empty sequence is empty." : trace ? `Trace back from c[${X.length}, ${Y.length}] = ${r.len}: the ↖ cells spell the LCS = ${r.seq} (length ${r.len}).` : `Row ${p.i} (x = ${X[p.i - 1]}): where it matches yⱼ take diagonal + 1 (↖), otherwise copy the larger of up (↑) and left (←).`}</Controls>
    </div>
  );
}

const KS_SETS = {
  bca: {
    v: EX.ksBV,
    w: EX.ksBW,
    W: 10,
    name: (i: number) => EX.ksBNames[i - 1]!,
    title: "0/1 knapsack (DP): W = 10, items A–G, v = (10, 5, 15, 7, 6, 18, 3), w = (2, 3, 5, 7, 1, 4, 1)",
  },
  cls: {
    v: EX.ksV,
    w: EX.ksW,
    W: EX.ksCap,
    name: (i: number) => `item ${i}`,
    title: "0/1 knapsack (DP): W = 10, v = (10, 40, 30, 50), w = (5, 4, 6, 3)",
  },
};

export function KnapsackPlayer({ start = "bca" }: { start?: keyof typeof KS_SETS }) {
  const [m, setM] = useState<keyof typeof KS_SETS>(start);
  return (
    <Fig title={KS_SETS[m].title} hint="V[i, w] = V[i−1, w] if wᵢ > w; else max(V[i−1, w], vᵢ + V[i−1, w − wᵢ]). Trace back: if V[i, k] ≠ V[i−1, k], item i is in the bag, k = k − wᵢ. O(nW) time and space.">
      <Seg value={m} onChange={setM} label="Example" options={[{ v: "bca", l: "BCA PYQ: items A–G, W = 10" }, { v: "cls", l: "Class: 4 items, W = 10" }]} />
      <KsRun key={m} set={KS_SETS[m]} />
    </Fig>
  );
}

function KsRun({ set }: { set: (typeof KS_SETS)[keyof typeof KS_SETS] }) {
  const { v: vs, w: ws, W, name } = set;
  const n = vs.length;
  const { V, best, take } = knapsack01(vs, ws, W);
  const [p, ref] = usePlayer(n + 2, { ms: 1600, start: "start" });
  const trace = p.i === n + 1;
  const path: { i: number; k: number; took: boolean }[] = [];
  {
    let k = W;
    for (let i = n; i > 0; i--) {
      const took = V[i]![k] !== V[i - 1]![k];
      path.push({ i, k, took });
      if (took) k -= ws[i - 1]!;
    }
  }
  const row = Math.min(p.i, n);
  const note = (i: number) => {
    if (i === 0) return "Row 0: no items → value 0 for every capacity w.";
    const vi = vs[i - 1]!;
    const wi = ws[i - 1]!;
    const gains: string[] = [];
    for (let c = wi; c <= W; c++) if (V[i]![c]! > V[i - 1]![c]!) gains.push(`w = ${c}: max(${V[i - 1]![c]}, ${vi} + V[${i - 1}, ${c - wi}] = ${vi + V[i - 1]![c - wi]!}) = ${V[i]![c]}`);
    return `${name(i)} (v ${vi}, w ${wi}): cells with w < ${wi} copy the row above. ${gains.length ? `Taking it helps at ${gains.slice(0, 3).join("; ")}${gains.length > 3 ? "; …" : ""}.` : "Taking it never beats the row above."}`;
  };
  return (
    <div ref={ref}>
      <div className="overflow-x-auto">
        <div className="grid w-fit gap-0.5 font-mono text-xs font-extrabold tabular-nums" style={{ gridTemplateColumns: `4.5rem repeat(${W + 1}, 2rem)` }}>
          <span className="grid h-7 place-items-center text-secondary-fg">i \ w</span>
          {Array.from({ length: W + 1 }, (_, w) => (
            <span key={w} className="grid h-7 place-items-center text-secondary-fg">
              {w}
            </span>
          ))}
          {V.map((r, i) => (
            <Fragment key={i}>
              <span className="grid h-7 place-items-center whitespace-nowrap text-[10px] text-secondary-fg">{i === 0 ? "0" : `${i} ${name(i).replace("item ", "")} (${vs[i - 1]},${ws[i - 1]})`}</span>
              {r.map((v, w) => {
                const on = trace && path.some((x) => x.i === i && x.k === w);
                return (
                  <span key={w} className={cn("grid h-7 place-items-center rounded-md border-2 transition-colors duration-300", on ? "border-success bg-success text-white" : i === row && !trace ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
                    {i <= row ? v : ""}
                  </span>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
      <Controls p={p}>
        {trace
          ? `Trace back from V[${n}, ${W}] = ${best}: ${path.map((x) => `V[${x.i},${x.k}] ${x.took ? "≠" : "="} V[${x.i - 1},${x.k}] → ${x.took ? `take ${name(x.i)}` : `skip ${name(x.i)}`}`).join("; ")}. Bag = {${take.map(name).join(", ")}}, weight ${take.reduce((s, i) => s + ws[i - 1]!, 0)}, profit ${best}.`
          : note(p.i)}
      </Controls>
    </div>
  );
}

export function FracKnapsack() {
  const r = fractionalKnapsack(EX.fracW, EX.fracV, EX.fracCap);
  const [p, ref] = usePlayer(r.steps.length + 1, { ms: 1700, start: "start" });
  const taken = r.steps.slice(0, p.i);
  return (
    <Fig title="Fractional knapsack (greedy): W = 60" hint="Greedy choice: take items in DECREASING order of profit/weight; when the next item does not fit, take the fraction that fills the bag. Sorting dominates: O(n log n).">
      <div ref={ref}>
        <MiniTable head={["Item", "Weight", "Profit", "p = v/w", "Taken"]} rows={r.items.map((x) => [`I${x.i}`, x.w, x.v, x.r, (() => { const s = taken.find((t) => t.i === x.i); return s ? (s.frac === 1 ? "all" : `${Math.round(s.frac * 40)}/40`) : "–"; })()])} />
        <div className="mt-3 flex h-9 w-full overflow-hidden rounded-lg border-2 border-border">
          {taken.map((t, k) => (
            <span key={t.i} className="grid place-items-center text-[11px] font-extrabold text-white transition-all duration-500" style={{ width: `${((EX.fracW[t.i - 1]! * t.frac) / EX.fracCap) * 100}%`, background: pc(k) }}>
              I{t.i}
              {t.frac < 1 ? ` (${Math.round(t.frac * 40)}/40)` : ""}
            </span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Stat label="Profit" value={taken.at(-1)?.profit ?? 0} tone="accent" />
          <Stat label="Capacity left" value={taken.at(-1)?.cap ?? 60} />
        </div>
        <Controls p={p}>{p.i === 0 ? "Profit per unit weight: I1 = 6, I3 = 5, I5 = 4, I4 = 3, I2 = 2. Sort in descending order." : (() => { const s = r.steps[p.i - 1]!; return s.frac === 1 ? `Add I${s.i} completely: profit = ${s.profit}, capacity left = ${s.cap}.` : `I${s.i} (weight 40) does not fit in 35: take 35/40 of it = 35/40 × 160 = 140. Profit = 130 + 140 = 270, capacity 0.`; })()}</Controls>
      </div>
    </Fig>
  );
}

/** Which technique for knapsack: greedy works for fractional, DP is needed for 0/1. */
export function KnapChoice() {
  const [m, setM] = useState<"frac" | "greedy01" | "dp01">("frac");
  const items = [
    { l: "I1", v: 60, w: 10 },
    { l: "I2", v: 100, w: 20 },
    { l: "I3", v: 120, w: 30 },
  ];
  const fill = { frac: [[0, 1], [1, 1], [2, 2 / 3]], greedy01: [[0, 1], [1, 1]], dp01: [[1, 1], [2, 1]] }[m] as [number, number][];
  const profit = fill.reduce((s, [i, f]) => s + items[i]!.v * f, 0);
  const used = fill.reduce((s, [i, f]) => s + items[i]!.w * f, 0);
  return (
    <Fig title="Knapsack: W = 50, items (v, w) = (60, 10), (100, 20), (120, 30)" hint="v/w = 6, 5, 4. Greedy by v/w is OPTIMAL for the fractional knapsack, but for 0/1 knapsack the same greedy choice gives 160 while the best is 220, so 0/1 knapsack needs dynamic programming.">
      <Seg value={m} onChange={setM} label="Problem" options={[{ v: "frac", l: "Fractional → Greedy" }, { v: "greedy01", l: "0/1 with greedy" }, { v: "dp01", l: "0/1 with DP" }]} />
      <div className="flex h-10 w-full overflow-hidden rounded-lg border-2 border-border">
        {fill.map(([i, f]) => (
          <span key={i} className="grid place-items-center text-xs font-extrabold text-white transition-all duration-500" style={{ width: `${((items[i]!.w * f) / 50) * 100}%`, background: pc(i) }}>
            {items[i]!.l}
            {f < 1 ? " (⅔)" : ""}
          </span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Stat label="Weight used" value={`${used} / 50`} />
        <Stat label="Profit" value={profit} tone={m === "greedy01" ? "bad" : "good"} />
        <Stat label="Optimal?" value={m === "greedy01" ? "No ✗" : "Yes ✓"} tone={m === "greedy01" ? "bad" : "good"} />
      </div>
      <Note>{m === "frac" ? "Take I1, I2 whole and 20/30 of I3: 60 + 100 + 80 = 240. Items can be broken, so greedy is optimal." : m === "greedy01" ? "Greedy takes I1, I2 (best ratios) → 160, then I3 (30) does not fit in the 20 left. Items cannot be broken, so the greedy choice is wrong." : "DP tries both choices (take / leave) for every item and capacity: best is I2 + I3 = 220."}</Note>
    </Fig>
  );
}

/* ============================================================ greedy: Huffman, job sequencing */

export function HuffmanTree() {
  const [m, setM] = useState<"p" | "c">("p");
  const sym = m === "p" ? EX.huffP : EX.huff;
  return (
    <Fig title={`Huffman coding: ${sym.map((x) => `${x.s} ${x.f}`).join(", ")}`} hint="Greedy: repeatedly join the two LEAST-frequent nodes into a new node whose frequency is their sum (|C| − 1 merges with a min-priority queue → O(n log n)). Left edge = 0, right edge = 1. Frequent characters get short codes and no code is a prefix of another.">
      <Seg value={m} onChange={setM} label="Example" options={[{ v: "p", l: "PYQ: A 24, B 12, C 10, D 8, E 8" }, { v: "c", l: "A 25, B 15, C 10, D 5, E 20, F 13" }]} />
      <HuffRun key={m} sym={sym} />
    </Fig>
  );
}

function HuffRun({ sym }: { sym: { s: string; f: number }[] }) {
  const H = huffman(sym);
  const nLeaves = sym.length;
  const pos = new Map<number, { x: number; d: number }>();
  let leaf = 0;
  const place = (id: number, d: number): number => {
    const n = H.nodes[id]!;
    if (n.left === undefined) {
      pos.set(id, { x: leaf++, d });
      return pos.get(id)!.x;
    }
    const x = (place(n.left, d + 1) + place(n.right!, d + 1)) / 2;
    pos.set(id, { x, d });
    return x;
  };
  place(H.root, 0);
  const [p, ref] = usePlayer(H.merges.length + 2, { ms: 1700, start: "start" });
  const made = (id: number) => id < nLeaves || H.merges.findIndex((m) => m.z === id) < p.i;
  const pool = p.i === 0 ? [...Array(nLeaves).keys()].sort((a, b) => H.nodes[a]!.f - H.nodes[b]!.f) : H.merges[Math.min(p.i, H.merges.length) - 1]!.pool;
  const final = p.i === H.merges.length + 1;
  const W = 500;
  const sx = (x: number) => 30 + (x / (nLeaves - 1)) * (W - 60);
  const sy = (d: number) => 24 + d * 52;
  const depth = Math.max(...[...pos.values()].map((v) => v.d));
  const fixedLen = Math.ceil(Math.log2(nLeaves));
  const sorted = [...sym].sort((a, b) => a.f - b.f).map((x) => `${x.s} ${x.f}`).join(", ");
  return (
    <div ref={ref}>
        <div className="mb-2 flex flex-wrap gap-1">
          {pool.map((id, k) => (
            <span key={id} className="rounded-lg px-2 py-0.5 font-mono text-xs font-extrabold text-white" style={{ background: pc(k) }}>
              {H.nodes[id]!.label} {H.nodes[id]!.f}
            </span>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${sy(depth) + 44}`} className="w-full" role="img" aria-label="Huffman tree">
          {H.nodes.map((n) =>
            n.left === undefined || !made(n.id)
              ? null
              : [n.left, n.right!].map((c, b) => (
                  <g key={`${n.id}-${c}`}>
                    <line x1={sx(pos.get(n.id)!.x)} y1={sy(pos.get(n.id)!.d)} x2={sx(pos.get(c)!.x)} y2={sy(pos.get(c)!.d)} stroke={AX} strokeWidth={2} />
                    <text x={(sx(pos.get(n.id)!.x) + sx(pos.get(c)!.x)) / 2 + (b ? 9 : -9)} y={(sy(pos.get(n.id)!.d) + sy(pos.get(c)!.d)) / 2} textAnchor="middle" {...T} fontSize={12} fill={b ? "var(--ds-hue-orange)" : "var(--ds-hue-blue)"}>
                      {b}
                    </text>
                  </g>
                )),
          )}
          {H.nodes.map((n) => {
            if (!made(n.id)) return null;
            const leafN = n.left === undefined;
            const P = pos.get(n.id)!;
            return (
              <g key={n.id}>
                <rect x={sx(P.x) - (leafN ? 20 : 24)} y={sy(P.d) - 13} width={leafN ? 40 : 48} height={26} rx={6} fill={leafN ? "var(--ds-accent)" : "var(--ds-bg-muted)"} stroke={AX} strokeWidth={leafN ? 0 : 1.5} />
                <text x={sx(P.x)} y={sy(P.d) + 4} textAnchor="middle" {...T} fontSize={10} fill={leafN ? "white" : "currentColor"}>
                  {leafN ? `${n.label} ${n.f}` : n.f}
                </text>
                {leafN && final && (
                  <text x={sx(P.x)} y={sy(P.d) + 30} textAnchor="middle" {...T} fontSize={12} fill="var(--ds-accent)">
                    {H.codes[n.label]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <Controls p={p}>{p.i === 0 ? `Sort by frequency: ${sorted}.` : final ? `Codes: ${Object.entries(H.codes).map(([k, v]) => `${k} = ${v}`).join(", ")}. Encoded length = Σ f × code length = ${H.bits} bits (fixed ${fixedLen}-bit code: ${H.total} × ${fixedLen} = ${H.total * fixedLen} bits).` : (() => { const m = H.merges[p.i - 1]!; return `Join the two smallest, ${H.nodes[m.l]!.label} ${H.nodes[m.l]!.f} + ${H.nodes[m.r]!.label} ${H.nodes[m.r]!.f} = ${H.nodes[m.z]!.f}.`; })()}</Controls>
        {final && (
          <div className="mt-2">
            <MiniTable head={["Char", "Freq", "Code", "Bits", "f × bits"]} rows={sym.map((x) => [x.s, x.f, H.codes[x.s]!, H.codes[x.s]!.length, x.f * H.codes[x.s]!.length])} foot={["Total", H.total, "", "", H.bits]} />
          </div>
        )}
    </div>
  );
}

export function JobSeqPlayer() {
  const r = jobSequence(EX.jobs);
  const [p, ref] = usePlayer(r.steps.length + 1, { ms: 1500, start: "start" });
  const s = r.steps[p.i - 1];
  const slots = s ? s.slots : Array(r.dmax).fill(null);
  return (
    <Fig title="Job sequencing with deadlines (greedy), dmax = 5" hint="Sort jobs by profit (descending). Put each job in the LATEST free slot on or before its deadline; if none is free, reject it. One machine, 1 unit of time per job. O(n²) time, O(n) space.">
      <div ref={ref}>
        <MiniTable head={["Job", ...r.order.map((j) => j.id)]} rows={[["Deadline", ...r.order.map((j) => j.d)], ["Profit", ...r.order.map((j) => j.p)], ["Status", ...r.order.map((j) => { const k = r.steps.findIndex((x) => x.id === j.id); return k >= p.i ? "–" : r.steps[k]!.at ? `slot ${r.steps[k]!.at}` : "✗"; })]]} />
        <div className="mt-3 flex items-end gap-1">
          {slots.map((x, k) => (
            <div key={k} className="flex flex-1 flex-col items-center gap-0.5">
              <span className={cn("grid h-10 w-full place-items-center rounded-md border-2 font-mono text-sm font-extrabold transition-colors", x ? (s && s.id === x ? "border-(--ds-hue-orange) bg-(--ds-hue-orange) text-white" : "border-success bg-success-subtle text-success") : "border-border")}>{x ?? ""}</span>
              <span className="text-[10px] font-bold text-secondary-fg">
                {k}–{k + 1}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Stat label="Total profit" value={s?.profit ?? 0} tone="accent" />
          <Stat label="Jobs done" value={slots.filter(Boolean).length} />
        </div>
        <Controls p={p}>{!s ? "Order by profit: J4 300, J1 200, J3 190, J2 180, J5 120, J6 100." : s.at ? `${s.id} (deadline ${EX.jobs.find((j) => j.id === s.id)!.d}): latest free slot is ${s.at - 1}–${s.at} → place it. Profit = ${s.profit}.` : `${s.id} (deadline 2): slots 0–1 and 1–2 are taken → reject.`}</Controls>
      </div>
    </Fig>
  );
}

/* ============================================================ backtracking & branch and bound */

export function NQueens() {
  const frames = nQueens(4);
  const [p, ref] = usePlayer(frames.length, { ms: 750, start: "start" });
  const f = frames[p.i]!;
  return (
    <Fig title="4-queens by backtracking" hint="Place one queen per row, trying columns left to right. If a square is attacked (same column or diagonal), try the next column; if no column works, BACKTRACK to the previous queen and move it. N = 2 and 3 have no solution; N = 4 has two: (2, 4, 1, 3) and its mirror (3, 1, 4, 2). Worst case O(N!).">
      <div ref={ref} className="flex flex-wrap items-start gap-4">
        <div className="grid grid-cols-4 overflow-hidden rounded-lg border-2 border-border">
          {Array.from({ length: 16 }, (_, k) => {
            const r = Math.floor(k / 4);
            const c = k % 4;
            const q = f.q[r] === c;
            const tryHere = f.row === r && f.col === c;
            return (
              <span key={k} className={cn("grid size-12 place-items-center text-lg font-extrabold transition-colors", (r + c) % 2 ? "bg-muted" : "bg-elevated", tryHere && !f.ok && (f.back ? "bg-(--ds-hue-orange)/40" : "bg-danger-subtle"))}>
                {q ? <span className="grid size-9 place-items-center rounded-full bg-primary text-sm text-primary-foreground">Q{r + 1}</span> : tryHere && !f.ok ? (f.back ? "↩" : "✗") : ""}
              </span>
            );
          })}
        </div>
        <div className="min-w-40 flex-1">
          <Stat label="Queens placed" value={f.q.filter((x) => x !== null).length} tone="accent" />
          <p className="mt-2 font-mono text-sm font-extrabold">({f.q.map((x) => (x === null ? "–" : x + 1)).join(", ")})</p>
        </div>
      </div>
      <Controls p={p}>{f.note}</Controls>
    </Fig>
  );
}

export function JobAssign() {
  const C = EX.assign;
  const W = ["A", "B", "C", "D"];
  const node = (fixed: number[]) => ({ fixed, cost: assignCost(C, fixed).cost, label: fixed.map((j, w) => `${W[w]}→J${j + 1}`).at(-1)! });
  const L1 = [0, 1, 2, 3].map((j) => node([j]));
  const L2 = [0, 2, 3].map((j) => node([1, j]));
  const L3 = [node([1, 0, 2]), node([1, 0, 3])];
  const [p, ref] = usePlayer(4, { ms: 1900, start: "start" });
  const best = [1, 0, 2, 3];
  return (
    <Fig title="Job assignment by least-cost branch and bound" hint="Each node fixes one more worker's job; its cost = cost so far + the cheapest way to finish (each later worker takes its cheapest free job). Always EXPAND the live node with the LEAST cost; stop when a complete assignment is cheaper than every other live node.">
      <div ref={ref}>
        <div className="mb-3 overflow-x-auto">
          <div className="grid w-fit grid-cols-5 gap-0.5 font-mono text-xs font-extrabold tabular-nums">
            <span />
            {["J1", "J2", "J3", "J4"].map((j) => (
              <span key={j} className="grid h-7 w-10 place-items-center text-secondary-fg">
                {j}
              </span>
            ))}
            {C.map((r, w) => (
              <Fragment key={w}>
                <span className="grid h-7 w-8 place-items-center text-secondary-fg">{W[w]}</span>
                {r.map((v, j) => (
                  <span key={j} className={cn("grid h-7 w-10 place-items-center rounded-md border-2", p.i === 3 && best[w] === j ? "border-success bg-success text-white" : "border-border")}>
                    {v}
                  </span>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <BbRow items={L1} live={1} />
          {p.i >= 1 && <BbRow items={L2} live={0} />}
          {p.i >= 2 && <BbRow items={L3} live={0} />}
        </div>
        <Controls p={p}>{["Level 1, worker A: costs 24, 14, 20, 22 → expand the least, A→J2 (14).", "Level 2 under A→J2, worker B: B→J1 13, B→J3 14, B→J4 17 → expand the least, B→J1 (13).", "Level 3: C→J3, D→J4 = 13; C→J4, D→J3 = 25. A complete assignment of 13 is found.", "13 is less than every other live node (14, 17, 20, 22, 24), so they are pruned. Optimal: A→J2, B→J1, C→J3, D→J4 = 2 + 6 + 1 + 4 = 13."][p.i]}</Controls>
      </div>
    </Fig>
  );
}

function BbRow({ items, live }: { items: { label: string; cost: number }[]; live: number }) {
  return (
    <div className="flex flex-wrap justify-center gap-1.5">
      {items.map((x, k) => (
        <div key={x.label + k} className={cn("min-w-20 rounded-lg border-2 px-2 py-1 text-center", k === live ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
          <p className="font-mono text-xs font-extrabold">{x.label}</p>
          <p className="text-lg font-extrabold tabular-nums">{x.cost}</p>
        </div>
      ))}
    </div>
  );
}

/** Same state-space tree, explored by backtracking (DFS) and by branch & bound (least cost). */
export function BtVsBb() {
  const [m, setM] = useState<"bt" | "bb">("bt");
  type N = { id: string; x: number; y: number; c: string; bt?: number; bb?: number; dead?: "bt" | "bb" | "both" };
  const nodes: N[] = [
    { id: "r", x: 220, y: 24, c: "root", bt: 1, bb: 1 },
    { id: "a", x: 90, y: 90, c: "5", bt: 2, bb: 2 },
    { id: "b", x: 220, y: 90, c: "3", bt: 5, bb: 3 },
    { id: "c", x: 350, y: 90, c: "7", bt: 8, bb: 4, dead: "bb" },
    { id: "a1", x: 50, y: 160, c: "✗", bt: 3, dead: "both" },
    { id: "a2", x: 130, y: 160, c: "9", bt: 4 },
    { id: "b1", x: 180, y: 160, c: "4", bt: 6, bb: 5 },
    { id: "b2", x: 260, y: 160, c: "6", bt: 7, bb: 6 },
  ];
  const edges = [["r", "a"], ["r", "b"], ["r", "c"], ["a", "a1"], ["a", "a2"], ["b", "b1"], ["b", "b2"]];
  const at = (id: string) => nodes.find((n) => n.id === id)!;
  const ord = (n: N) => (m === "bt" ? n.bt : n.bb);
  return (
    <Fig title="State-space tree: backtracking vs branch & bound" hint="Numbers on nodes are costs/bounds; badges show the order nodes are generated. Backtracking explores depth-first and backs up only at infeasible nodes (✗). Branch & bound generates all children, computes a bound for each and expands the cheapest; any node whose bound ≥ best answer so far is pruned (the 5 and 7 nodes here).">
      <Seg value={m} onChange={setM} label="Technique" options={[{ v: "bt", l: "Backtracking (DFS)" }, { v: "bb", l: "Branch & bound (least cost)" }]} />
      <svg viewBox="0 0 440 190" className="w-full" role="img" aria-label="State space tree">
        {edges.map(([u, v]) => (
          <line key={v} x1={at(u!).x} y1={at(u!).y} x2={at(v!).x} y2={at(v!).y} stroke={AX} strokeWidth={1.5} opacity={ord(at(v!)) ? 1 : 0.25} />
        ))}
        {nodes.map((n) => {
          const o = ord(n);
          const dead = n.dead === "both" || n.dead === m || (m === "bb" && n.id === "a");
          return (
            <g key={n.id} opacity={o || (m === "bb" && n.id === "a") ? 1 : 0.25}>
              <circle cx={n.x} cy={n.y} r={16} fill={dead ? "var(--ds-hue-red)" : n.id === "b1" ? "var(--ds-hue-green)" : "var(--ds-bg-elevated)"} stroke={AX} strokeWidth={2} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" {...T} fontSize={10} fill={dead || n.id === "b1" ? "white" : "currentColor"}>
                {n.c}
              </text>
              {o && (
                <g>
                  <circle cx={n.x + 16} cy={n.y - 14} r={8} fill="var(--ds-accent)" />
                  <text x={n.x + 16} y={n.y - 11} textAnchor="middle" {...T} fontSize={9} fill="white">
                    {o}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <Note>{m === "bt" ? "DFS order 1 → 8: go deep, hit the infeasible ✗ node, back up and try the next branch. Every feasible leaf is reached (all 8 nodes generated)." : "Generate the three children with bounds 5, 3, 7 → expand the cheapest (3) → leaf 4 is the best answer so far → the nodes with bounds 5 and 7 cannot beat 4, so they are pruned without being expanded."}</Note>
    </Fig>
  );
}

/* ============================================================ TSP, Strassen, P/NP */

const CITY: GNode[] = [
  { id: "A", x: 60, y: 40 },
  { id: "B", x: 260, y: 40 },
  { id: "C", x: 60, y: 170 },
  { id: "D", x: 260, y: 170 },
];

export function TspBrute() {
  const names = ["A", "B", "C", "D"];
  const tours = permutations([1, 2, 3]).map((pm) => {
    const r = [0, ...pm, 0];
    return { r, c: r.slice(1).reduce((s, x, k) => s + EX.tsp[r[k]!]![x]!, 0) };
  });
  const best = Math.min(...tours.map((t) => t.c));
  const [p, ref] = usePlayer(tours.length + 1, { ms: 1300, start: "start" });
  const t = tours[Math.min(p.i, tours.length - 1)]!;
  const bestT = tours.find((x) => x.c === best)!;
  const show_ = p.i === tours.length ? bestT : t;
  const pairs: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  const inTour = (a: number, b: number) => show_.r.some((x, k) => k > 0 && ((show_.r[k - 1] === a && x === b) || (show_.r[k - 1] === b && x === a)));
  return (
    <Fig title="Travelling salesman by brute force: try every tour" hint="Fix the start city; the other n − 1 cities can be ordered in (n − 1)! ways. Brute force checks them all, so it is guaranteed to find the optimum, but (n − 1)! explodes: 9! = 362,880 tours for 10 cities and 19! ≈ 1.2 × 10¹⁷ for 20.">
      <div ref={ref} className="grid items-start gap-3 sm:grid-cols-[1fr_1fr]">
        <Graph uid="tsp" label="Four cities" w={320} h={210} dir={false} nodes={CITY} edges={pairs.map(([a, b]) => ({ u: names[a]!, v: names[b]!, w: EX.tsp[a]![b], on: inTour(a, b) }))} fill={(id) => (id === "A" ? "var(--ds-hue-orange)" : undefined)} />
        <MiniTable head={["Tour", "Cost"]} rows={tours.map((x) => [x.r.map((k) => names[k]).join("→"), x.c === best ? `${x.c} ✓` : x.c])} hi={p.i === tours.length ? tours.indexOf(bestT) : p.i} />
      </div>
      <Controls p={p}>{p.i === tours.length ? `Minimum = ${best}: A→B→D→C→A (its reverse costs the same).` : `Tour ${p.i + 1} of 3! = 6: ${t.r.map((k) => names[k]).join(" → ")} = ${t.r.slice(1).map((x, k) => EX.tsp[t.r[k]!]![x]).join(" + ")} = ${t.c}.`}</Controls>
    </Fig>
  );
}

export function Strassen() {
  const [m, setM] = useState<"trad" | "str">("str");
  const trad = ["C₁₁ = A₁₁B₁₁ + A₁₂B₂₁", "C₁₂ = A₁₁B₁₂ + A₁₂B₂₂", "C₂₁ = A₂₁B₁₁ + A₂₂B₂₁", "C₂₂ = A₂₁B₁₂ + A₂₂B₂₂"];
  const M = ["M₁ = (A₁₁ + A₂₂)(B₁₁ + B₂₂)", "M₂ = (A₂₁ + A₂₂)B₁₁", "M₃ = A₁₁(B₁₂ − B₂₂)", "M₄ = A₂₂(B₂₁ − B₁₁)", "M₅ = (A₁₁ + A₁₂)B₂₂", "M₆ = (A₂₁ − A₁₁)(B₁₁ + B₁₂)", "M₇ = (A₁₂ − A₂₂)(B₂₁ + B₂₂)"];
  const Cs = ["C₁₁ = M₁ + M₄ − M₅ + M₇", "C₁₂ = M₃ + M₅", "C₂₁ = M₂ + M₄", "C₂₂ = M₁ − M₂ + M₃ + M₆"];
  return (
    <Fig title="Matrix multiplication: divide & conquer vs Strassen" hint="Split each n×n matrix (n a power of 2) into four n/2 × n/2 blocks. Plain D&C needs 8 block multiplications: T(n) = 8T(n/2) + Θ(n²) = Θ(n³). Strassen needs only 7 (with 18 additions/subtractions): T(n) = 7T(n/2) + Θ(n²) = Θ(n^log₂7) ≈ Θ(n^2.81).">
      <Seg value={m} onChange={setM} label="Method" options={[{ v: "trad", l: "Plain D&C: 8 products" }, { v: "str", l: "Strassen: 7 products" }]} />
      <div className="grid gap-2 sm:grid-cols-2">
        {(m === "trad" ? [trad] : [M, Cs]).map((col, k) => (
          <ol key={k} className="flex flex-col gap-1">
            {col.map((x, j) => (
              <li key={x} className="rounded-md px-2 py-1 font-mono text-xs font-extrabold text-white" style={{ background: pc(k * 4 + j) }}>
                {x}
              </li>
            ))}
          </ol>
        ))}
      </div>
      <div className="mt-3">
        <MiniTable head={["n", "n³ (plain)", "n^2.81 (Strassen)"]} rows={[64, 256, 1024].map((n) => [n, Math.round(n ** 3).toLocaleString("en-IN"), Math.round(n ** Math.log2(7)).toLocaleString("en-IN")])} />
      </div>
    </Fig>
  );
}

export function PnpVenn() {
  const [m, setM] = useState<"p" | "np" | "npc" | "nph">("p");
  const info = {
    p: { t: "P", d: "Decision problems SOLVABLE in polynomial time by a deterministic algorithm. Eg: sorting, searching, shortest path (Dijkstra), MST." },
    np: { t: "NP", d: "Non-deterministic Polynomial: a proposed solution can be VERIFIED in polynomial time (may not be solvable in polynomial time). P ⊆ NP. Eg: Sudoku, subset-sum, Hamiltonian cycle." },
    npc: { t: "NP-complete", d: "In NP AND NP-hard: the hardest problems in NP. If any one is solved in polynomial time, then P = NP. Eg: SAT, 0/1 knapsack (decision), TSP (decision), graph colouring." },
    nph: { t: "NP-hard", d: "At least as hard as the hardest problem in NP; need not be in NP (need not even be a decision problem). Eg: TSP optimisation, halting problem." },
  }[m];
  const on = (k: string) => (m === k ? 0.85 : 0.18);
  const id = `pnp${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <Fig title="Complexity classes: P ⊆ NP, NP-complete = NP ∩ NP-hard" hint="Whether P = NP is the most famous open question in computer science; it is believed that P ≠ NP (the picture shows that case).">
      <Seg value={m} onChange={setM} label="Class" options={[{ v: "p", l: "P" }, { v: "np", l: "NP" }, { v: "npc", l: "NP-complete" }, { v: "nph", l: "NP-hard" }]} />
      <svg viewBox="0 0 420 230" className="w-full" role="img" aria-label="Venn diagram of P, NP, NP-complete and NP-hard">
        <defs>
          <clipPath id={`${id}-e`}>
            <ellipse cx={160} cy={115} rx={140} ry={95} />
          </clipPath>
          <mask id={`${id}-ne`}>
            <rect width={420} height={230} fill="white" />
            <ellipse cx={160} cy={115} rx={140} ry={95} fill="black" />
          </mask>
          <mask id={`${id}-nr`}>
            <rect width={420} height={230} fill="white" />
            <rect x={220} y={10} width={190} height={210} rx={18} fill="black" />
          </mask>
        </defs>
        <rect x={220} y={10} width={190} height={210} rx={18} fill="var(--ds-hue-red)" opacity={on("nph")} mask={`url(#${id}-ne)`} />
        <ellipse cx={160} cy={115} rx={140} ry={95} fill="var(--ds-hue-blue)" opacity={on("np")} mask={`url(#${id}-nr)`} />
        <rect x={220} y={10} width={190} height={210} rx={18} fill="var(--ds-hue-purple)" opacity={m !== "p" ? 0.85 : 0.18} clipPath={`url(#${id}-e)`} />
        <ellipse cx={160} cy={115} rx={140} ry={95} fill="none" stroke={AX} strokeWidth={2} />
        <rect x={220} y={10} width={190} height={210} rx={18} fill="none" stroke={AX} strokeWidth={2} strokeDasharray="6 4" />
        <circle cx={105} cy={115} r={50} fill="var(--ds-hue-green)" opacity={m === "p" || m === "np" ? 0.85 : 0.25} stroke={AX} strokeWidth={2} />
        <text x={105} y={120} textAnchor="middle" {...T} fontSize={15}>
          P
        </text>
        <text x={185} y={58} textAnchor="middle" {...T} fontSize={14}>
          NP
        </text>
        <text x={260} y={110} textAnchor="middle" {...T} fontSize={10}>
          NP-
        </text>
        <text x={260} y={124} textAnchor="middle" {...T} fontSize={10}>
          complete
        </text>
        <text x={360} y={120} textAnchor="middle" {...T} fontSize={13}>
          NP-hard
        </text>
      </svg>
      <Note>
        <strong>{info.t}:</strong> {info.d}
      </Note>
    </Fig>
  );
}

/** MST-based 2-approximation for metric TSP. */
const TA_POS = [
  { x: 210, y: 28 },
  { x: 390, y: 105 },
  { x: 30, y: 105 },
  { x: 320, y: 225 },
  { x: 100, y: 225 },
];
export function TspApprox() {
  const W = EX.tspA;
  const R = tspApprox(W);
  const N = "ABCDE";
  const nm = (k: number) => N[k]!;
  const steps = [
    "Step 0: complete weighted graph on 5 cities that obeys the triangle inequality, c(u, w) ≤ c(u, v) + c(v, w).",
    ...R.mst.map(([u, v, w], k) => `Step 1 (Prim's MST from A), edge ${k + 1}: cheapest edge leaving the tree is ${nm(u)}–${nm(v)} = ${w}.`),
    `Step 2: walk the MST in preorder (DFS from A): ${R.pre.map(nm).join(" → ")}. The full walk ${R.walk.map(nm).join(" ")} costs 2 × ${R.mstW} = ${R.walkW}.`,
    `Step 3: skip repeated cities (shortcuts never cost more, by the triangle inequality) → tour ${R.tour.map(nm).join(" → ")} = ${R.cost}.`,
    `Check: optimum tour ${R.opt.map(nm).join(" → ")} = ${R.optCost}. Approx ${R.cost} ≤ 2 × MST = ${2 * R.mstW} ≤ 2 × OPT = ${2 * R.optCost}.`,
  ];
  const [p, ref] = usePlayer(steps.length, { ms: 2200, start: "start" });
  const nM = Math.max(0, Math.min(R.mst.length, p.i));
  const tourOn = p.i >= R.mst.length + 2;
  const optOn = p.i === steps.length - 1;
  const inE = (t: number[], a: number, b: number) => t.some((x, k) => k > 0 && ((t[k - 1] === a && x === b) || (t[k - 1] === b && x === a)));
  const lines: ReactElement[] = [];
  for (let a = 0; a < 5; a++)
    for (let b = a + 1; b < 5; b++) {
      const mst = R.mst.slice(0, nM).some(([u, v]) => (u === a && v === b) || (u === b && v === a));
      const tour = tourOn && inE(R.tour, a, b);
      const opt = optOn && inE(R.opt, a, b);
      const P = TA_POS[a]!;
      const Q = TA_POS[b]!;
      const col = tour ? "var(--ds-accent)" : mst ? "var(--ds-hue-green)" : AX;
      lines.push(
        <g key={`${a}${b}`}>
          {opt && <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke="var(--ds-hue-blue)" strokeWidth={9} opacity={0.35} />}
          <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke={col} strokeWidth={tour || mst ? 3.5 : 1.2} strokeDasharray={tour && !inE(R.walk, a, b) ? "7 4" : undefined} opacity={tour || mst ? 1 : 0.5} />
          <text x={(P.x + Q.x) / 2 + (P.y === Q.y ? 0 : 8)} y={(P.y + Q.y) / 2 + (P.y === Q.y ? -7 : 4)} textAnchor="middle" {...T} fontSize={12} fill={tour ? "var(--ds-accent)" : mst ? "var(--ds-hue-green)" : "currentColor"} opacity={tour || mst ? 1 : 0.6}>
            {W[a]![b]}
          </text>
        </g>,
      );
    }
  return (
    <Fig title="Approximation algorithm for TSP (MST + preorder walk)" hint="APPROX-TSP-TOUR(G, c): 1) pick a root r; 2) build a minimum spanning tree T with Prim's algorithm; 3) list the vertices in preorder of T; 4) visit them in that order and return to r. For costs that satisfy the triangle inequality the tour is at most 2 × optimal. Prim with a matrix is O(V²), the walk O(V), so O(V²) overall.">
      <div ref={ref}>
        <div className="grid items-center gap-3 sm:grid-cols-[1.3fr_1fr]">
          <svg viewBox="0 0 420 250" className="w-full" role="img" aria-label="Five cities, MST and approximate tour">
            {lines}
            {TA_POS.map((P, k) => (
              <g key={k}>
                <circle cx={P.x} cy={P.y} r={15} fill={k === 0 ? "var(--ds-hue-green)" : "var(--ds-bg-elevated)"} stroke={AX} strokeWidth={2} />
                <text x={P.x} y={P.y + 4} textAnchor="middle" {...T} fontSize={12} fill={k === 0 ? "white" : "currentColor"}>
                  {nm(k)}
                </text>
              </g>
            ))}
          </svg>
          <MiniTable head={["", ...N.split("")]} rows={W.map((r, i) => [nm(i), ...r.map((x) => (x === 0 ? "–" : x))])} />
        </div>
        <Controls p={p}>{steps[p.i]}</Controls>
        {optOn && (
          <div className="mt-2">
            <MiniTable head={["", "Tour", "Cost"]} rows={[["MST (Prim)", R.mst.map(([u, v]) => `${nm(u)}${nm(v)}`).join(", "), R.mstW], ["Approx tour", R.tour.map(nm).join(" → "), R.cost], ["Optimal tour", R.opt.map(nm).join(" → "), R.optCost]]} />
          </div>
        )}
      </div>
    </Fig>
  );
}

/* ============================================================ minimum spanning tree */

const MST_POS: GNode[] = [
  { id: "A", x: 40, y: 110 },
  { id: "B", x: 150, y: 40 },
  { id: "C", x: 150, y: 180 },
  { id: "D", x: 290, y: 40 },
  { id: "E", x: 290, y: 180 },
  { id: "F", x: 400, y: 110 },
];
const same = (e: [string, string, number], u: string | number, v: string | number) => (e[0] === u && e[1] === v) || (e[0] === v && e[1] === u);

/** Kruskal and Prim on one weighted graph, edge by edge. */
export function MstPlayer({ start = "kruskal" }: { start?: "kruskal" | "prim" }) {
  const [m, setM] = useState<"kruskal" | "prim">(start);
  return (
    <Fig title="Minimum spanning tree: Kruskal and Prim" hint="A spanning tree joins all V vertices with V − 1 edges and no cycle; the MST is the one with the least total weight. Kruskal grows a forest from the cheapest edges (skip an edge that makes a cycle); Prim grows one tree from a start vertex (always the cheapest edge leaving the tree). Both are greedy and both give 17 here.">
      <Seg value={m} onChange={setM} label="Algorithm" options={[{ v: "kruskal", l: "Kruskal" }, { v: "prim", l: "Prim (from A)" }]} />
      {m === "kruskal" ? <KruskalRun /> : <PrimRun />}
    </Fig>
  );
}

function KruskalRun() {
  const uid = useId();
  const r = kruskal(EX.mstNodes, EX.mst);
  const [p, ref] = usePlayer(r.steps.length + 1, { ms: 1500, start: "start" });
  const done = r.steps.slice(0, p.i);
  const cur = r.steps[p.i - 1];
  const taken = done.filter((s) => s.ok);
  const sum = taken.reduce((s, x) => s + x.e[2], 0);
  const edges: GEdge[] = EX.mst.map(([u, v, w]) => ({ u, v, w, on: taken.some((s) => same(s.e, u, v)), bad: !!cur && !cur.ok && same(cur.e, u, v) }));
  return (
    <div ref={ref}>
      <p className="mb-2 font-mono text-xs font-bold text-secondary-fg">Sorted edges: {r.sorted.map((e) => `${e[0]}${e[1]}(${e[2]})`).join(", ")}</p>
      <Graph uid={uid} nodes={MST_POS} edges={edges} w={440} h={220} dir={false} label="Kruskal's algorithm on a 6-vertex graph" />
      <MiniTable
        head={["Step", "Edge", "Weight", "Action", "Trees (union-find)"]}
        rows={done.map((s, k) => [k + 1, `${s.e[0]}–${s.e[1]}`, s.e[2], s.ok ? "take ✓" : "reject: cycle", s.sets.join(" ")])}
        hi={p.i - 1}
      />
      <Controls p={p}>
        {!cur
          ? "Sort all 9 edges by weight. Every vertex starts as its own tree: {A} {B} {C} {D} {E} {F}."
          : cur.ok
            ? `${cur.e[0]}–${cur.e[1]} (${cur.e[2]}) joins two different trees → take it. Edges in tree: ${taken.length}, cost so far ${sum}.${taken.length === EX.mstNodes.length - 1 ? ` That is V − 1 = 5 edges: MST cost = ${r.cost}.` : ""}`
            : `${cur.e[0]}–${cur.e[1]} (${cur.e[2]}): both ends are already in the same tree, so it would make a cycle → reject.`}
      </Controls>
    </div>
  );
}

function PrimRun() {
  const uid = useId();
  const r = prim(EX.mstNodes, EX.mst, "A");
  const [p, ref] = usePlayer(r.steps.length + 1, { ms: 1600, start: "start" });
  const done = r.steps.slice(0, p.i);
  const cur = r.steps[p.i - 1];
  const inT = new Set(["A", ...done.map((s) => s.e[1])]);
  const sum = done.reduce((s, x) => s + x.e[2], 0);
  const edges: GEdge[] = EX.mst.map(([u, v, w]) => ({ u, v, w, on: done.some((s) => same(s.e, u, v)) }));
  return (
    <div ref={ref}>
      <Graph uid={uid} nodes={MST_POS} edges={edges} w={440} h={220} dir={false} fill={(id) => (inT.has(String(id)) ? "var(--ds-accent)" : undefined)} label="Prim's algorithm on a 6-vertex graph" />
      <MiniTable head={["Step", "Edges leaving the tree", "Cheapest", "Tree"]} rows={done.map((s, k) => [k + 1, s.cands.map((c) => `${c[0]}${c[1]}(${c[2]})`).join(", "), `${s.e[0]}–${s.e[1]} (${s.e[2]})`, `{${["A", ...r.steps.slice(0, k + 1).map((x) => x.e[1])].join(", ")}}`])} hi={p.i - 1} />
      <Controls p={p}>
        {!cur ? "Start the tree at A. Only edges with one end in the tree and one end outside are candidates." : `Cheapest edge leaving the tree: ${cur.e[0]}–${cur.e[1]} (${cur.e[2]}) → add ${cur.e[1]}. Cost so far ${sum}.${p.i === r.steps.length ? ` All 6 vertices joined: MST cost = ${r.cost}.` : ""}`}
      </Controls>
    </div>
  );
}

/* ============================================================ principle of optimality */

const OPT_POS: GNode[] = [
  { id: "S", x: 40, y: 100 },
  { id: "A", x: 160, y: 40 },
  { id: "X", x: 220, y: 175, low: true },
  { id: "B", x: 290, y: 40 },
  { id: "T", x: 400, y: 100 },
];
const OPT_E: [string, string, number][] = [
  ["S", "A", 2],
  ["A", "B", 3],
  ["B", "T", 2],
  ["A", "X", 4],
  ["X", "T", 4],
  ["S", "X", 7],
];

export function Optimality() {
  const uid = useId();
  const [m, setM] = useState<"whole" | "sub">("whole");
  const path = m === "whole" ? ["S", "A", "B", "T"] : ["A", "B", "T"];
  const on = (u: string, v: string) => path.some((x, k) => k > 0 && ((path[k - 1] === u && x === v) || (path[k - 1] === v && x === u)));
  return (
    <Fig title="Principle of optimality on a shortest path" hint="The shortest path S → T is S–A–B–T = 7. Its part A → T (A–B–T = 5) must itself be the shortest A → T path (the other route A–X–T costs 8): if some A → T route were cheaper than 5, swapping it in would give an S → T path shorter than 7, which is impossible. Optimal solution = optimal sub-solutions, so DP may build answers from them.">
      <Seg value={m} onChange={setM} label="Show" options={[{ v: "whole", l: "Optimal S → T" }, { v: "sub", l: "Its sub-path A → T" }]} />
      <Graph uid={uid} nodes={OPT_POS} edges={OPT_E.map(([u, v, w]) => ({ u, v, w, on: on(u, v) }))} w={440} h={215} dir={false} fill={(id) => (path.includes(String(id)) ? "var(--ds-accent)" : undefined)} label="Shortest path showing the principle of optimality" />
      <Note>
        {m === "whole" ? (
          <>
            S → T: S–A–B–T = 2 + 3 + 2 = <strong>7</strong>; S–X–T = 11; S–A–X–T = 10. The best is 7.
          </>
        ) : (
          <>
            A → T inside it: A–B–T = 3 + 2 = <strong>5</strong> versus A–X–T = 8. The piece of the optimal path is itself optimal.
          </>
        )}
      </Note>
    </Fig>
  );
}
