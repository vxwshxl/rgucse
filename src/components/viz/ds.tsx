"use client";

// Data Science visuals: worked numericals that step through (scaling, IQR, confusion matrix, RMSE, regression),
// charts that switch (correlation, EDA plots, imbalance) and diagrams (data kinds, decision trees, tests).
import { ArrowRight, Bus, Check, FileText, GraduationCap, HeartPulse, Image as ImageIcon, Landmark, Music, ShoppingCart, Sprout, Video, X } from "lucide-react";
import { useState } from "react";
import { Box, Controls, Fig, MiniTable, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ================================================================== helpers */

const r3 = (n: number) => Math.round(n * 1000) / 1000;
const f = (n: number, d = 3) => (Math.round(n * 10 ** d) / 10 ** d).toString();
const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
function median(a: number[]) {
  const s = [...a].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
}
/** Q1, Q2, Q3 by the median-of-halves method (the one taught for hand calculation). */
function quartiles(a: number[]) {
  const s = [...a].sort((x, y) => x - y);
  const h = s.length >> 1;
  const lo = s.slice(0, h);
  const hi = s.slice(s.length % 2 ? h + 1 : h);
  return { s, q1: median(lo), q2: median(s), q3: median(hi), lo, hi };
}
function pearson(x: number[], y: number[]) {
  const mx = mean(x);
  const my = mean(y);
  const sxy = sum(x.map((v, i) => (v - mx) * (y[i]! - my)));
  const sxx = sum(x.map((v) => (v - mx) ** 2));
  const syy = sum(y.map((v) => (v - my) ** 2));
  return sxy / Math.sqrt(sxx * syy);
}
function fitLine(x: number[], y: number[]) {
  const mx = mean(x);
  const my = mean(y);
  const b1 = sum(x.map((v, i) => (v - mx) * (y[i]! - my))) / sum(x.map((v) => (v - mx) ** 2));
  return { b0: my - b1 * mx, b1, mx, my };
}
/** Deterministic pseudo-random numbers, so server and client draw the same points. */
function rng(seed: number) {
  let a = seed;
  const u = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const n = () => Math.sqrt(-2 * Math.log(u() || 1e-9)) * Math.cos(2 * Math.PI * u());
  return { u, n };
}
const lin = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

const AX = "var(--ds-border-strong)";
const GRID = "var(--ds-border)";
const T = { fontSize: 10, fontWeight: 800, fill: "currentColor" } as const;

/** x/y axes with titles for a plot area. */
function Axes({ x0, y0, x1, y1, xl, yl }: { x0: number; y0: number; x1: number; y1: number; xl?: string; yl?: string }) {
  return (
    <g className="text-secondary-fg">
      <line x1={x0} y1={y1} x2={x1} y2={y1} stroke={AX} strokeWidth={2} />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth={2} />
      {xl && (
        <text x={(x0 + x1) / 2} y={y1 + 18} textAnchor="middle" {...T}>
          {xl}
        </text>
      )}
      {yl && (
        <text x={x0 - 8} y={(y0 + y1) / 2} textAnchor="middle" transform={`rotate(-90 ${x0 - 8} ${(y0 + y1) / 2})`} {...T}>
          {yl}
        </text>
      )}
    </g>
  );
}

function Stat({ label, value, tone, sub }: { label: string; value: React.ReactNode; tone?: "good" | "bad" | "accent"; sub?: string }) {
  return (
    <div className={cn("rounded-lg border-2 px-2.5 py-1.5", tone === "bad" ? "border-danger bg-danger-subtle" : tone === "good" ? "border-success bg-success-subtle" : tone === "accent" ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
      <p className="text-[10px] font-extrabold uppercase tracking-wide text-secondary-fg">{label}</p>
      <p className="text-lg font-extrabold tabular-nums leading-tight">{value}</p>
      {sub && <p className="text-[10px] font-bold text-secondary-fg">{sub}</p>}
    </div>
  );
}

/* ================================================================== Kinds of data */

export function DataKinds() {
  const kinds = [
    {
      t: "Structured",
      s: "Fixed schema · rows × columns · SQL",
      c: "var(--ds-hue-blue)",
      body: (
        <table className="w-full border-collapse text-[10px] font-bold tabular-nums">
          <thead>
            <tr className="bg-muted">
              {["Roll", "Name", "Marks"].map((h) => (
                <th key={h} className="border border-border px-1 py-0.5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["01", "Asha", "78"],
              ["02", "Bikash", "65"],
              ["03", "Chandan", "90"],
            ].map((r) => (
              <tr key={r[0]}>
                {r.map((c, j) => (
                  <td key={j} className="border border-border px-1 py-0.5 text-center">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
    {
      t: "Semi-structured",
      s: "Tags / keys · flexible · JSON, XML",
      c: "var(--ds-hue-orange)",
      body: <pre className="overflow-x-auto rounded-md bg-muted p-1.5 font-mono text-[10px] leading-snug">{`{\n  "name": "Asha",\n  "skills": ["Python", "SQL"],\n  "city": "Jorhat"\n}`}</pre>,
    },
    {
      t: "Unstructured",
      s: "No predefined format · 80–90 % of data",
      c: "var(--ds-hue-pink)",
      body: (
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-around text-secondary-fg">
            {[
              { I: ImageIcon, l: "Image" },
              { I: Video, l: "Video" },
              { I: Music, l: "Audio" },
              { I: FileText, l: "Text" },
            ].map(({ I, l }) => (
              <span key={l} className="flex flex-col items-center text-[9px] font-extrabold uppercase">
                <I className="size-5" /> {l}
              </span>
            ))}
          </div>
          <p className="rounded-md bg-muted px-1.5 py-1 text-[10px] italic">&ldquo;Loved the course, but the labs were too short…&rdquo;</p>
        </div>
      ),
    },
  ];
  return (
    <Fig title="Structured vs semi-structured vs unstructured" hint="Moving right: the schema loosens, flexibility rises, and more work (parsing, NLP, vision) is needed before analysis.">
      <div className="grid gap-2.5 sm:grid-cols-3">
        {kinds.map((k, i) => (
          <div key={k.t} className="animate-rise overflow-hidden rounded-lg border-2" style={{ borderColor: k.c, animationDelay: `${i * 100}ms`, animationFillMode: "backwards" }}>
            <div className="px-2.5 py-1.5 text-white" style={{ background: k.c }}>
              <p className="text-sm font-extrabold">{k.t}</p>
              <p className="text-[10px] font-bold opacity-90">{k.s}</p>
            </div>
            <div className="p-2">{k.body}</div>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <div className="h-2.5 rounded-full" style={{ background: "linear-gradient(90deg, var(--ds-hue-blue), var(--ds-hue-orange), var(--ds-hue-pink))" }} />
        <div className="mt-1 flex justify-between text-[10px] font-extrabold uppercase text-secondary-fg">
          <span>Rigid schema · easy to query</span>
          <span>No schema · hard to analyse</span>
        </div>
      </div>
    </Fig>
  );
}

/* ================================================================== Tools across the lifecycle */

const STAGES = ["Collect", "Store & query", "Clean & prepare", "Explore (EDA)", "Model & evaluate", "Communicate"];
const TOOLS = {
  sql: { l: "SQL", on: [0, 1], d: "**SQL** (MySQL, PostgreSQL) pulls the data out: SELECT, WHERE, JOIN, GROUP BY. E.g. last year's sales joined with customer details." },
  sheet: { l: "Spreadsheet", on: [2, 3, 5], d: "**Excel / Google Sheets**: a quick first look at small data: sort, filter, AVERAGE/COUNTIF, pivot tables, simple charts." },
  python: { l: "Python", on: [0, 2, 3, 4], d: "**Python** does the heavy lifting: **pandas** cleans, **NumPy** computes, **Matplotlib/Seaborn** plot, **scikit-learn** trains and evaluates models (in Jupyter)." },
  bi: { l: "BI platform", on: [3, 5], d: "**Power BI / Tableau** connect to the data and build interactive dashboards and KPI reports for managers." },
} as const;
type ToolId = keyof typeof TOOLS;

export function ToolsMap() {
  const [t, setT] = useState<ToolId>("python");
  const tool = TOOLS[t];
  return (
    <Fig title="Which tool at which stage" hint="A typical flow: SQL extracts → Python cleans and models → a BI dashboard shares the results; spreadsheets for quick checks along the way.">
      <Seg label="Tool" value={t} onChange={setT} options={(Object.keys(TOOLS) as ToolId[]).map((k) => ({ v: k, l: TOOLS[k].l }))} />
      <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-6">
        {STAGES.map((s, k) => (
          <li key={s}>
            <Box on={(tool.on as readonly number[]).includes(k)} className="flex h-full min-h-12 items-center justify-center">
              <span>
                <span className="block text-[10px] opacity-80">{k + 1}</span>
                {s}
              </span>
            </Box>
          </li>
        ))}
      </ol>
      <p className="mt-3 rounded-lg bg-subtle px-3 py-2 text-sm leading-snug" aria-live="polite">
        <RichLite text={tool.d} />
      </p>
    </Fig>
  );
}

/** **bold** only, for captions inside visuals. */
function RichLite({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i} className="font-extrabold">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/* ================================================================== Why scale */

export function ScaleWhy() {
  const [m, setM] = useState<"raw" | "scaled">("raw");
  const A = { age: 25, inc: 40000 };
  const B = { age: 50, inc: 42000 };
  const sa = (v: number) => (v - 20) / 40;
  const si = (v: number) => (v - 20000) / 80000;
  const a = m === "raw" ? [A.age, A.inc] : [sa(A.age), si(A.inc)];
  const b = m === "raw" ? [B.age, B.inc] : [sa(B.age), si(B.inc)];
  const dA = (b[0]! - a[0]!) ** 2;
  const dI = (b[1]! - a[1]!) ** 2;
  const dist = Math.sqrt(dA + dI);
  const pa = (dA / (dA + dI)) * 100;
  const show = (v: number, k: number) => (m === "raw" ? (k ? `₹${v.toLocaleString("en-IN")}` : String(v)) : f(v));
  return (
    <Fig title="Why scale? Distance between two people" hint="Ranges used for Min–Max: age 20–60, income ₹20,000–1,00,000. After scaling, each attribute counts by its relative difference, not by its units.">
      <Seg
        label="Data"
        value={m}
        onChange={setM}
        options={[
          { v: "raw", l: "Raw units" },
          { v: "scaled", l: "Min–Max scaled" },
        ]}
      />
      <MiniTable
        head={["Person", "Age", "Income", ""]}
        rows={[
          ["A", show(a[0]!, 0), show(a[1]!, 1), ""],
          ["B", show(b[0]!, 0), show(b[1]!, 1), ""],
        ]}
        foot={["Squared gap", f(dA, 4), f(dI, 4), `d = ${f(dist, 3)}`]}
      />
      <p className="mt-3 mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">Share of the distance</p>
      <div className="flex h-8 overflow-hidden rounded-md border-2 border-border text-[10px] font-extrabold text-white">
        <div className="grid place-items-center transition-all duration-700" style={{ width: `${Math.max(pa, 0.5)}%`, background: "var(--ds-hue-blue)" }}>
          {pa > 12 ? `Age ${f(pa, 1)}%` : ""}
        </div>
        <div className="grid flex-1 place-items-center transition-all duration-700" style={{ background: "var(--ds-hue-orange)" }}>
          {100 - pa > 12 ? `Income ${f(100 - pa, 1)}%` : ""}
        </div>
      </div>
      <p className="mt-2 text-sm leading-snug" aria-live="polite">
        {m === "raw" ? (
          <>
            A 25-year age gap is a big difference, yet income swamps it: <strong className="font-extrabold">{f(100 - pa, 2)}%</strong> of the distance comes from income only because rupees are bigger numbers than years.
          </>
        ) : (
          <>
            On a 0–1 scale the age gap (0.625 of its range) correctly matters more than the income gap (0.025 of its range). KNN, K-means and SVM now treat both fairly.
          </>
        )}
      </p>
    </Fig>
  );
}

/* ================================================================== Min–Max / z-score worked example */

export function Scaling({ values, mode, mu, sd }: { values: number[]; mode: "minmax" | "z"; mu?: number; sd?: number }) {
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const m = mu ?? mean(values);
  const s = sd ?? Math.sqrt(sum(values.map((v) => (v - m) ** 2)) / (values.length - 1));
  const out = values.map((v) => (mode === "minmax" ? (v - lo) / (hi - lo) : (v - m) / s));
  const [p, ref] = usePlayer(values.length, { ms: 1400 });
  const W = 520;
  const top = lin(0, hi + 10, 30, W - 30);
  const [b0, b1] = mode === "minmax" ? [-0.25, 1.25] : [-2, 2];
  const bot = lin(b0, b1, 30, W - 30);
  const topTicks = Array.from({ length: Math.floor((hi + 10) / 10) + 1 }, (_, k) => k * 10);
  const botTicks = mode === "minmax" ? [0, 0.25, 0.5, 0.75, 1] : [-2, -1, 0, 1, 2];
  const cur = p.i;
  const v = values[cur]!;
  return (
    <Fig
      title={mode === "minmax" ? "Min–Max scaling to [0, 1]" : `Z-score standardisation · μ = ${m}, σ = ${s}`}
      hint={mode === "minmax" ? "x′ = (x − min) / (max − min). The minimum lands on 0 and the maximum on 1; equal gaps stay equal." : "z = (x − μ) / σ. The mean lands on 0; each unit is one standard deviation."}
    >
      <div ref={ref}>
        <svg viewBox={`0 0 ${W} 150`} className="w-full" role="img" aria-label={`Original values ${values.join(", ")} mapped to ${out.map((o) => f(o)).join(", ")}`}>
          <text x={30} y={14} {...T} className="text-secondary-fg">
            Original x
          </text>
          <line x1={30} x2={W - 30} y1={36} y2={36} stroke={AX} strokeWidth={2} />
          {topTicks.map((t) => (
            <g key={t} className="text-secondary-fg">
              <line x1={top(t)} x2={top(t)} y1={32} y2={40} stroke={AX} strokeWidth={2} />
              <text x={top(t)} y={52} textAnchor="middle" {...T}>
                {t}
              </text>
            </g>
          ))}
          <text x={30} y={98} {...T} className="text-secondary-fg">
            {mode === "minmax" ? "Scaled x′" : "z-score"}
          </text>
          <line x1={30} x2={W - 30} y1={120} y2={120} stroke={AX} strokeWidth={2} />
          {botTicks.map((t) => (
            <g key={t} className="text-secondary-fg">
              <line x1={bot(t)} x2={bot(t)} y1={116} y2={124} stroke={AX} strokeWidth={2} />
              <text x={bot(t)} y={138} textAnchor="middle" {...T}>
                {t}
              </text>
            </g>
          ))}
          {values.map((x, k) => (
            <g key={k} style={{ opacity: k <= cur ? 1 : 0.25, transition: "opacity 400ms" }}>
              <line x1={top(x)} y1={36} x2={bot(out[k]!)} y2={120} stroke={pc(k)} strokeWidth={k === cur ? 3 : 2} strokeDasharray="5 4" className={k === cur ? "flow-dash" : undefined} opacity={k <= cur ? 1 : 0} />
              <circle cx={top(x)} cy={36} r={k === cur ? 8 : 6} fill={pc(k)} />
              {k <= cur && <circle cx={bot(out[k]!)} cy={120} r={k === cur ? 8 : 6} fill={pc(k)} />}
              {k <= cur && (
                <text x={bot(out[k]!)} y={108} textAnchor="middle" {...T} fill={pc(k)}>
                  {f(out[k]!)}
                </text>
              )}
            </g>
          ))}
        </svg>
        <MiniTable
          head={["x", mode === "minmax" ? "x − min" : "x − μ", mode === "minmax" ? "÷ (max − min)" : "÷ σ", mode === "minmax" ? "x′" : "z"]}
          rows={values.map((x, k) => (k <= cur ? [x, mode === "minmax" ? x - lo : x - m, `÷ ${mode === "minmax" ? hi - lo : s}`, f(out[k]!)] : [x, "–", "–", "–"]))}
          hi={cur}
        />
        <Controls p={p}>
          <strong className="font-extrabold tabular-nums">x = {v}:</strong>{" "}
          {mode === "minmax" ? (
            <>
              x′ = ({v} − {lo}) / ({hi} − {lo}) = {v - lo} / {hi - lo} = <strong className="font-extrabold">{f(out[cur]!)}</strong>
            </>
          ) : (
            <>
              z = ({v} − {m}) / {s} = {v - m} / {s} = <strong className="font-extrabold">{f(out[cur]!)}</strong>
              {out[cur]! === 0 ? ": exactly at the mean." : out[cur]! < 0 ? `: ${f(Math.abs(out[cur]!))} SD below the mean.` : `: ${f(out[cur]!)} SD above the mean.`}
            </>
          )}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Encoding */

const CITIES = ["Guwahati", "Silchar", "Guwahati", "Jorhat"];
const CATS = ["Guwahati", "Jorhat", "Silchar"];

export function Encoding() {
  const [m, setM] = useState<"label" | "onehot">("onehot");
  return (
    <Fig title="City → numbers" hint="City is nominal: no city is 'greater' than another. Label codes 0/1/2 suggest an order a model may wrongly use, so one-hot is the safe choice (label encoding is fine for ordered categories like Low/Medium/High).">
      <Seg
        label="Encoding"
        value={m}
        onChange={setM}
        options={[
          { v: "label", l: "Label encoding" },
          { v: "onehot", l: "One-hot encoding" },
        ]}
      />
      <div className="flex flex-wrap items-center gap-3">
        <MiniTable head={["Row", "City"]} rows={CITIES.map((c, i) => [i + 1, c])} />
        <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
        <div key={m} className="min-w-0 flex-1 animate-pop">
          {m === "label" ? (
            <MiniTable head={["Row", "City_code"]} rows={CITIES.map((c, i) => [i + 1, CATS.indexOf(c)])} />
          ) : (
            <div className="overflow-x-auto rounded-lg border-2 border-border">
              <table className="w-full border-collapse text-center text-xs tabular-nums">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-2 py-1.5 font-extrabold">Row</th>
                    {CATS.map((c) => (
                      <th key={c} className="px-2 py-1.5 font-extrabold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CITIES.map((c, i) => (
                    <tr key={i} className="border-t-2 border-border">
                      <td className="px-2 py-1 font-extrabold">{i + 1}</td>
                      {CATS.map((k, j) => (
                        <td key={k} className="px-1 py-1">
                          <span className={cn("inline-grid size-6 place-items-center rounded-md font-extrabold", c === k ? "text-white" : "text-secondary-fg")} style={c === k ? { background: pc(j) } : undefined}>
                            {c === k ? 1 : 0}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 text-sm leading-snug" aria-live="polite">
        {m === "label" ? (
          <>
            Guwahati → 0, Jorhat → 1, Silchar → 2, so the column becomes <strong className="font-extrabold">[0, 2, 0, 1]</strong>. Compact, but it implies Silchar &gt; Jorhat &gt; Guwahati.
          </>
        ) : (
          <>
            One 0/1 column per city: Guwahati = <strong className="font-extrabold">[1, 0, 0]</strong>, Jorhat = <strong className="font-extrabold">[0, 1, 0]</strong>, Silchar = <strong className="font-extrabold">[0, 0, 1]</strong>. No false order.
          </>
        )}
      </p>
    </Fig>
  );
}

/* ================================================================== Missing values */

type Row = { n: string; age: number | null; city: string | null; marks: number | null };
const RAW: Row[] = [
  { n: "A", age: 20, city: "Guwahati", marks: 78 },
  { n: "B", age: null, city: "Silchar", marks: 65 },
  { n: "C", age: 22, city: null, marks: 90 },
  { n: "D", age: 21, city: "Guwahati", marks: null },
  { n: "E", age: 41, city: "Jorhat", marks: 70 },
];
type MissMode = "raw" | "drop" | "mean" | "median" | "ffill";
const MISS_NOTE: Record<MissMode, string> = {
  raw: "Three blanks in three different columns. Most models refuse NaN, so each blank must be dealt with.",
  drop: "Listwise deletion keeps only complete rows: 3 of 5 students (60 %) are thrown away. Fine only when very few rows are incomplete.",
  mean: "Numbers get the column mean, the city gets the mode (Guwahati). Note the mean age 26 is pulled up by the 41-year-old.",
  median: "Numbers get the column median (21.5 and 74), robust to the outlier age 41; the city gets the mode. Usually the safer default.",
  ffill: "Forward fill copies the value from the row above. Sensible for time-ordered data (sensor readings), less so for different students.",
};

export function Missing() {
  const [m, setM] = useState<MissMode>("raw");
  const ages = RAW.map((r) => r.age).filter((v): v is number => v != null);
  const marks = RAW.map((r) => r.marks).filter((v): v is number => v != null);
  const fill = (r: Row, i: number): (string | number | null)[] => {
    const prev = RAW[i - 1];
    if (m === "mean") return [r.age ?? mean(ages), r.city ?? "Guwahati", r.marks ?? mean(marks)];
    if (m === "median") return [r.age ?? median(ages), r.city ?? "Guwahati", r.marks ?? median(marks)];
    if (m === "ffill") return [r.age ?? prev?.age ?? null, r.city ?? prev?.city ?? null, r.marks ?? prev?.marks ?? null];
    return [r.age, r.city, r.marks];
  };
  const rows = m === "drop" ? RAW.filter((r) => r.age != null && r.city != null && r.marks != null) : RAW;
  return (
    <Fig title="Treating missing values" hint="Highlighted cells were filled in. Red dashes are still missing.">
      <Seg
        label="Approach"
        value={m}
        onChange={setM}
        options={[
          { v: "raw", l: "Raw" },
          { v: "drop", l: "Delete rows" },
          { v: "mean", l: "Mean" },
          { v: "median", l: "Median" },
          { v: "ffill", l: "Forward fill" },
        ]}
      />
      <div className="overflow-x-auto rounded-lg border-2 border-border">
        <table className="w-full border-collapse text-center text-xs tabular-nums">
          <thead className="bg-muted">
            <tr>
              {["Student", "Age", "City", "Marks"].map((h) => (
                <th key={h} className="px-2 py-1.5 font-extrabold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const i = RAW.indexOf(r);
              const vals = fill(r, i);
              const orig = [r.age, r.city, r.marks];
              return (
                <tr key={`${m}-${r.n}`} className="animate-pop border-t-2 border-border">
                  <td className="px-2 py-1 font-extrabold">{r.n}</td>
                  {vals.map((v, j) => (
                    <td key={j} className="px-2 py-1">
                      {v == null ? (
                        <span className="font-extrabold text-danger">—</span>
                      ) : orig[j] == null ? (
                        <span className="rounded-md bg-success-subtle px-1.5 py-0.5 font-extrabold text-success">{typeof v === "number" ? r3(v) : v}</span>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-sm leading-snug" aria-live="polite">
        {MISS_NOTE[m]}
      </p>
    </Fig>
  );
}

/* ================================================================== Box plot & IQR rule */

export function BoxIqr({ values }: { values: number[] }) {
  const { s, q1, q2, q3 } = quartiles(values);
  const iqr = q3 - q1;
  const lf = q1 - 1.5 * iqr;
  const uf = q3 + 1.5 * iqr;
  const inside = s.filter((v) => v >= lf && v <= uf);
  const outl = s.filter((v) => v < lf || v > uf);
  const wl = Math.min(...inside);
  const wh = Math.max(...inside);
  const [p, ref] = usePlayer(7, { ms: 1500 });
  const W = 520;
  const dMax = Math.ceil((Math.max(uf, ...s) + 5) / 5) * 5;
  const dMin = Math.min(0, Math.floor((lf - 2) / 5) * 5);
  const x = lin(dMin, dMax, 24, W - 24);
  const ticks = Array.from({ length: Math.floor((dMax - dMin) / 5) + 1 }, (_, k) => dMin + k * 5);
  const i = p.i;
  const half = s.length >> 1;
  const steps = [
    <>Sort the {s.length} values: {s.join(", ")}.</>,
    <>
      Median Q2 = middle of the data = <strong className="font-extrabold">{q2}</strong>
      {s.length % 2 ? "" : ` (average of ${s[half - 1]} and ${s[half]})`}.
    </>,
    <>
      Q1 = median of the lower half ({s.slice(0, half).join(", ")}) = <strong className="font-extrabold">{q1}</strong>.
    </>,
    <>
      Q3 = median of the upper half ({s.slice(s.length % 2 ? half + 1 : half).join(", ")}) = <strong className="font-extrabold">{q3}</strong>.
    </>,
    <>
      IQR = Q3 − Q1 = {q3} − {q1} = <strong className="font-extrabold">{iqr}</strong>; 1.5 × IQR = {1.5 * iqr}. The box covers the middle 50 %.
    </>,
    <>
      Fences: lower = {q1} − {1.5 * iqr} = <strong className="font-extrabold">{lf}</strong>, upper = {q3} + {1.5 * iqr} = <strong className="font-extrabold">{uf}</strong>.
    </>,
    outl.length ? (
      <>
        <strong className="font-extrabold text-danger">{outl.join(", ")}</strong> lies outside [{lf}, {uf}], so it is an <strong className="font-extrabold">outlier</strong>. Whiskers stop at the last normal values ({wl} and {wh}).
      </>
    ) : (
      <>No value lies outside the fences: no outliers.</>
    ),
  ];
  const ys = 44;
  return (
    <Fig title={`Box plot & IQR rule · ${s.join(", ")}`} hint="Five-number summary: minimum, Q1, median, Q3, maximum. Outlier if below Q1 − 1.5·IQR or above Q3 + 1.5·IQR.">
      <div ref={ref}>
        <svg viewBox={`0 0 ${W} 170`} className="w-full" role="img" aria-label={`Box plot: Q1 ${q1}, median ${q2}, Q3 ${q3}, fences ${lf} and ${uf}${outl.length ? `, outlier ${outl.join(", ")}` : ""}`}>
          {/* data dots */}
          {s.map((v, k) => {
            const out = outl.includes(v) && i >= 6;
            return <circle key={k} cx={x(v)} cy={ys} r={6} fill={out ? "var(--ds-danger)" : "var(--ds-accent)"} opacity={i >= 4 && !out ? 0.35 : 1} style={{ transition: "all 400ms" }} />;
          })}
          {s.map((v, k) => (
            <text key={k} x={x(v)} y={k % 2 ? ys - 23 : ys - 11} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
              {v}
            </text>
          ))}
          {/* fences */}
          {i >= 5 &&
            [lf, uf].map((v) => (
              <g key={v} className="animate-pop">
                <line x1={x(v)} x2={x(v)} y1={62} y2={128} stroke="var(--ds-danger)" strokeWidth={2} strokeDasharray="5 4" />
                <text x={x(v)} y={60} textAnchor="middle" {...T} fill="var(--ds-danger)">
                  fence {v}
                </text>
              </g>
            ))}
          {/* box */}
          {i >= 4 && <rect x={x(q1)} y={78} width={x(q3) - x(q1)} height={36} rx={4} fill="var(--ds-accent-subtle)" stroke="var(--ds-accent)" strokeWidth={2.5} className="animate-pop" />}
          {i >= 6 && (
            <g stroke="var(--ds-accent)" strokeWidth={2.5}>
              <line x1={x(wl)} x2={x(q1)} y1={96} y2={96} />
              <line x1={x(q3)} x2={x(wh)} y1={96} y2={96} />
              <line x1={x(wl)} x2={x(wl)} y1={86} y2={106} />
              <line x1={x(wh)} x2={x(wh)} y1={86} y2={106} />
            </g>
          )}
          {i >= 6 && outl.map((v) => <circle key={v} cx={x(v)} cy={96} r={7} fill="none" stroke="var(--ds-danger)" strokeWidth={3} className="animate-pop" />)}
          {/* quartile markers */}
          {[
            [q1, "Q1", 2],
            [q2, "Q2", 1],
            [q3, "Q3", 3],
          ].map(([v, l, at]) =>
            i >= (at as number) ? (
              <g key={l as string} className="animate-pop">
                <line x1={x(v as number)} x2={x(v as number)} y1={74} y2={118} stroke={l === "Q2" ? "var(--ds-hue-orange)" : "var(--ds-accent)"} strokeWidth={3} />
                <text x={x(v as number)} y={l === "Q2" ? 70 : 132} textAnchor="middle" {...T} fill={l === "Q2" ? "var(--ds-hue-orange)" : "var(--ds-accent)"}>
                  {l as string} = {v as number}
                </text>
              </g>
            ) : null,
          )}
          {/* axis */}
          <line x1={24} x2={W - 24} y1={148} y2={148} stroke={AX} strokeWidth={2} />
          {ticks.map((t) => (
            <g key={t} className="text-secondary-fg">
              <line x1={x(t)} x2={x(t)} y1={144} y2={152} stroke={AX} strokeWidth={2} />
              <text x={x(t)} y={165} textAnchor="middle" {...T} fontSize={9}>
                {t}
              </text>
            </g>
          ))}
        </svg>
        <Controls p={p}>
          <strong className="font-extrabold">Step {i + 1}:</strong> {steps[i]}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Effect of an outlier */

export function OutlierEffect() {
  const base = [10, 12, 13, 14, 15, 16, 18];
  const [m, setM] = useState<"without" | "with">("with");
  const vals = m === "with" ? [...base, 40] : base;
  const mu = mean(vals);
  const md = median(vals);
  const sd = Math.sqrt(sum(vals.map((v) => (v - mu) ** 2)) / (vals.length - 1));
  const W = 520;
  const x = lin(5, 45, 24, W - 24);
  return (
    <Fig title="One extreme value vs mean and median" hint="The mean chases the outlier; the median barely moves. That is why median imputation, box plots and tree models are called robust.">
      <Seg
        label="Data"
        value={m}
        onChange={setM}
        options={[
          { v: "without", l: "Without 40" },
          { v: "with", l: "With 40" },
        ]}
      />
      <svg viewBox={`0 0 ${W} 110`} className="w-full" role="img" aria-label={`Mean ${f(mu, 2)}, median ${md}`}>
        <line x1={24} x2={W - 24} y1={70} y2={70} stroke={AX} strokeWidth={2} />
        {[5, 10, 15, 20, 25, 30, 35, 40, 45].map((t) => (
          <g key={t} className="text-secondary-fg">
            <line x1={x(t)} x2={x(t)} y1={66} y2={74} stroke={AX} strokeWidth={2} />
            <text x={x(t)} y={88} textAnchor="middle" {...T} fontSize={9}>
              {t}
            </text>
          </g>
        ))}
        {vals.map((v) => (
          <circle key={v} cx={x(v)} cy={56} r={6} fill={v === 40 ? "var(--ds-danger)" : "var(--ds-border-strong)"} className={v === 40 ? "animate-pop" : undefined} />
        ))}
        <g style={{ transform: `translateX(${x(mu)}px)`, transition: "transform 700ms cubic-bezier(.2,.7,.2,1)" }}>
          <line x1={0} x2={0} y1={20} y2={70} stroke="var(--ds-hue-blue)" strokeWidth={3} />
          <text x={0} y={14} textAnchor="middle" {...T} fill="var(--ds-hue-blue)">
            mean {f(mu, 2)}
          </text>
        </g>
        <g style={{ transform: `translateX(${x(md)}px)`, transition: "transform 700ms cubic-bezier(.2,.7,.2,1)" }}>
          <line x1={0} x2={0} y1={34} y2={70} stroke="var(--ds-hue-orange)" strokeWidth={3} />
          <text x={0} y={104} textAnchor="middle" {...T} fill="var(--ds-hue-orange)">
            median {md}
          </text>
        </g>
      </svg>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Stat label="Mean" value={f(mu, 2)} tone={m === "with" ? "bad" : undefined} sub={m === "with" ? "was 14" : undefined} />
        <Stat label="Median" value={md} tone={m === "with" ? "good" : undefined} sub={m === "with" ? "was 14" : undefined} />
        <Stat label="Std. dev." value={f(sd, 2)} tone={m === "with" ? "bad" : undefined} sub={m === "with" ? "was 2.65" : undefined} />
      </div>
    </Fig>
  );
}

/* ================================================================== Correlation scatter */

const CORR = {
  pos: { l: "Positive", xl: "Study hours / week", yl: "Marks", b: 6.5, a: 20, noise: 7 },
  none: { l: "None", xl: "Shoe size (scaled)", yl: "Marks", b: 0, a: 55, noise: 14 },
  neg: { l: "Negative", xl: "Hours on phone / day", yl: "Marks", b: -6, a: 88, noise: 7 },
} as const;
type CorrId = keyof typeof CORR;

function corrData(id: CorrId) {
  const c = CORR[id];
  const r = rng(id === "pos" ? 7 : id === "none" ? 11 : 23);
  const xs = Array.from({ length: 26 }, () => 0.5 + r.u() * 9);
  const ys = xs.map((x) => Math.max(5, Math.min(98, c.a + c.b * x + r.n() * c.noise)));
  return { xs, ys };
}

export function CorrScatter() {
  const [id, setId] = useState<CorrId>("pos");
  const { xs, ys } = corrData(id);
  const r = pearson(xs, ys);
  const { b0, b1 } = fitLine(xs, ys);
  const W = 520;
  const H = 230;
  const x = lin(0, 10, 50, W - 16);
  const y = lin(0, 100, H - 34, 12);
  const c = CORR[id];
  const word = Math.abs(r) >= 0.7 ? "strong" : Math.abs(r) >= 0.3 ? "moderate" : "no / weak";
  return (
    <Fig title="Reading correlation from a scatter plot" hint="r near +1: both rise together. r near −1: one rises as the other falls. r near 0: no linear relationship. A heatmap shows r for every pair at once.">
      <Seg label="Relationship" value={id} onChange={setId} options={(Object.keys(CORR) as CorrId[]).map((k) => ({ v: k, l: CORR[k].l }))} />
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${c.xl} vs ${c.yl}, r = ${f(r, 2)}`}>
        <Axes x0={50} y0={12} x1={W - 16} y1={H - 34} xl={c.xl} yl={c.yl} />
        {[25, 50, 75, 100].map((t) => (
          <g key={t} className="text-secondary-fg">
            <line x1={50} x2={W - 16} y1={y(t)} y2={y(t)} stroke={GRID} strokeDasharray="2 4" />
            <text x={44} y={y(t) + 3} textAnchor="end" {...T} fontSize={9}>
              {t}
            </text>
          </g>
        ))}
        <line key={`l-${id}`} x1={x(0)} y1={y(b0)} x2={x(10)} y2={y(b0 + b1 * 10)} stroke="var(--ds-accent)" strokeWidth={3} strokeDasharray={id === "none" ? "6 5" : undefined} pathLength={1} className="draw-in" />
        {xs.map((v, k) => (
          <circle key={`${id}-${k}`} cx={x(v)} cy={y(ys[k]!)} r={5} fill={pc(id === "pos" ? 0 : id === "none" ? 4 : 3)} opacity={0.85} className="animate-pop" style={{ animationDelay: `${k * 18}ms`, animationFillMode: "backwards" }} />
        ))}
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        <strong className="font-extrabold tabular-nums">r = {f(r, 2)}</strong>: {word} {r > 0.3 ? "positive" : r < -0.3 ? "negative" : ""} relationship.
      </p>
    </Fig>
  );
}

/* ================================================================== Covariance vs correlation */

export function CovCorr() {
  const [u, setU] = useState<"cm" | "m">("cm");
  const hcm = [150, 160, 170, 180];
  const w = [50, 56, 64, 70];
  const h = u === "cm" ? hcm : hcm.map((v) => v / 100);
  const mh = mean(h);
  const mw = mean(w);
  const cov = sum(h.map((v, i) => (v - mh) * (w[i]! - mw))) / (h.length - 1);
  const r = pearson(h, w);
  return (
    <Fig title="Change the units: covariance changes, correlation does not" hint="Cov(X,Y) = Σ(x − x̄)(y − ȳ) / (n − 1) carries the units (cm·kg or m·kg). r = Cov / (σx·σy) divides the units away, so it is always between −1 and +1.">
      <Seg
        label="Height unit"
        value={u}
        onChange={setU}
        options={[
          { v: "cm", l: "Height in cm" },
          { v: "m", l: "Height in metres" },
        ]}
      />
      <MiniTable
        head={[`Height (${u})`, "Weight (kg)", "x − x̄", "y − ȳ", "(x − x̄)(y − ȳ)"]}
        rows={h.map((v, i) => [r3(v), w[i]!, r3(v - mh), w[i]! - mw, r3((v - mh) * (w[i]! - mw))])}
        foot={["", "", "", "Σ", r3(sum(h.map((v, i) => (v - mh) * (w[i]! - mw))))]}
      />
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Stat label="Covariance" value={f(cov, 3)} tone="bad" sub={u === "cm" ? "in cm·kg" : "in m·kg: 100× smaller!"} />
        <Stat label="Correlation r" value={f(r, 3)} tone="good" sub="same in any unit" />
      </div>
    </Fig>
  );
}

/* ================================================================== Correlation heatmap */

export function Heatmap({ labels, m }: { labels: string[]; m: number[][] }) {
  const [sel, setSel] = useState<[number, number]>([0, 1]);
  const v = m[sel[0]]![sel[1]]!;
  const a = labels[sel[0]]!;
  const b = labels[sel[1]]!;
  const note =
    sel[0] === sel[1]
      ? `Every variable correlates perfectly with itself (diagonal = 1).`
      : Math.abs(v) >= 0.8
        ? `${a} and ${b} are very strongly related (r = ${v}): they carry nearly the same information, so keep only one of them.`
        : Math.abs(v) < 0.3
          ? `${a} and ${b} are nearly unrelated (r = ${v}): each brings different information, so both can stay.`
          : `${a} and ${b} are moderately related (r = ${v}).`;
  return (
    <Fig title="Correlation matrix as a heatmap" hint="Darker cell = stronger correlation. Tap a cell. Look for dark off-diagonal cells: those pairs are redundant.">
      <div className="flex flex-wrap items-center gap-4">
        <div className="grid gap-1" style={{ gridTemplateColumns: `2rem repeat(${labels.length}, minmax(3.25rem, 1fr))` }}>
          <span />
          {labels.map((l) => (
            <span key={l} className="text-center text-xs font-extrabold">
              {l}
            </span>
          ))}
          {m.map((row, i) => (
            <div key={i} className="contents">
              <span className="grid place-items-center text-xs font-extrabold">{labels[i]}</span>
              {row.map((c, j) => {
                const on = (sel[0] === i && sel[1] === j) || (sel[0] === j && sel[1] === i);
                return (
                  <button
                    key={j}
                    type="button"
                    onClick={() => setSel([i, j])}
                    aria-label={`r(${labels[i]}, ${labels[j]}) = ${c}`}
                    aria-pressed={on}
                    className={cn("grid h-12 place-items-center rounded-lg text-sm font-extrabold tabular-nums transition-transform duration-200", on && "scale-105 ring-4 ring-(--ds-accent)/40")}
                    style={{ background: `color-mix(in oklab, var(--ds-accent) ${Math.round(Math.abs(c) * 100)}%, var(--ds-bg-subtle))`, color: Math.abs(c) > 0.5 ? "var(--ds-accent-fg)" : "var(--ds-fg)" }}
                  >
                    {c.toFixed(2)}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1 text-[10px] font-extrabold uppercase text-secondary-fg">
          <div className="h-24 w-3 rounded-full" style={{ background: "linear-gradient(0deg, var(--ds-bg-subtle), var(--ds-accent))" }} />
          <span>|r| 0 → 1</span>
        </div>
      </div>
      <p className="mt-3 rounded-lg bg-subtle px-3 py-2 text-sm leading-snug" aria-live="polite">
        {note}
      </p>
    </Fig>
  );
}

/* ================================================================== Correlation vs causation */

export function Causation() {
  const [m, setM] = useState<"seen" | "real">("real");
  return (
    <Fig title="Correlation is not causation" hint="A hidden third variable (a confounder) can make two things move together without one causing the other. Only controlled experiments establish cause.">
      <Seg
        label="View"
        value={m}
        onChange={setM}
        options={[
          { v: "seen", l: "What the data shows" },
          { v: "real", l: "What is really happening" },
        ]}
      />
      <svg viewBox="0 0 520 190" className="w-full" role="img" aria-label="Ice-cream sales and drowning cases are correlated because both are caused by hot weather">
        <defs>
          <marker id="ds-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--ds-accent)" />
          </marker>
        </defs>
        {m === "real" && (
          <g className="animate-pop">
            <rect x={185} y={10} width={150} height={42} rx={10} fill="var(--ds-hue-orange)" />
            <text x={260} y={36} textAnchor="middle" {...T} fontSize={13} fill="#fff">
              Hot weather ☀
            </text>
            <line x1={225} y1={54} x2={130} y2={126} stroke="var(--ds-accent)" strokeWidth={3} markerEnd="url(#ds-arrow)" />
            <line x1={295} y1={54} x2={390} y2={126} stroke="var(--ds-accent)" strokeWidth={3} markerEnd="url(#ds-arrow)" />
            <text x={150} y={84} textAnchor="end" {...T} fill="var(--ds-accent)">
              causes
            </text>
            <text x={370} y={84} {...T} fill="var(--ds-accent)">
              causes
            </text>
          </g>
        )}
        <rect x={20} y={130} width={170} height={42} rx={10} fill="var(--ds-hue-blue)" />
        <text x={105} y={156} textAnchor="middle" {...T} fontSize={13} fill="#fff">
          Ice-cream sales
        </text>
        <rect x={330} y={130} width={170} height={42} rx={10} fill="var(--ds-hue-pink)" />
        <text x={415} y={156} textAnchor="middle" {...T} fontSize={13} fill="#fff">
          Drowning cases
        </text>
        <line x1={196} y1={151} x2={324} y2={151} stroke="var(--ds-border-strong)" strokeWidth={3} className="flow-dash" />
        <text x={260} y={142} textAnchor="middle" {...T} className="text-secondary-fg">
          r ≈ 0.8
        </text>
        <text x={260} y={186} textAnchor="middle" {...T} className="text-secondary-fg">
          {m === "seen" ? "Does ice cream cause drowning? ?" : "correlated, but neither causes the other"}
        </text>
      </svg>
    </Fig>
  );
}

/* ================================================================== Choosing a statistical test */

const SCEN = {
  i: { l: "(i) 2 groups' means", path: ["q1", "no", "q2", "two", "t"], eg: "Average marks of Section A vs Section B → **independent two-sample t-test**: t = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂)." },
  ii: { l: "(ii) 3 groups' means", path: ["q1", "no", "q2", "three", "anova"], eg: "Average marks under three teaching methods → **one-way ANOVA**: F = variance between groups / variance within groups." },
  iii: { l: "(iii) 2 categorical", path: ["q1", "yes", "chi"], eg: "Is Gender associated with Pass/Fail? → **Chi-square test of independence**: χ² = Σ (O − E)² / E on the contingency table." },
} as const;
type ScenId = keyof typeof SCEN;

export function TestPicker() {
  const [s, setS] = useState<ScenId>("i");
  const on = (k: string) => (SCEN[s].path as readonly string[]).includes(k);
  const arrow = (k: string, label: string) => (
    <div className={cn("flex flex-col items-center text-[10px] font-extrabold uppercase transition-colors duration-300", on(k) ? "text-primary" : "text-secondary-fg opacity-60")}>
      <span className={cn("h-4 w-1 rounded-full", on(k) ? "bg-primary" : "bg-border-strong")} />
      {label}
      <span className={cn("h-4 w-1 rounded-full", on(k) ? "bg-primary" : "bg-border-strong")} />
    </div>
  );
  return (
    <Fig title="Which test? Follow the variables" hint="Every test checks H₀ (no difference / no association): reject H₀ when p < 0.05.">
      <Seg label="Case" value={s} onChange={setS} options={(Object.keys(SCEN) as ScenId[]).map((k) => ({ v: k, l: SCEN[k].l }))} />
      <div className="grid grid-cols-2 gap-x-3">
        <div className="col-span-2 mx-auto">
          <Box on={on("q1")}>Are both variables categorical?</Box>
        </div>
        {arrow("yes", "Yes")}
        {arrow("no", "No: numeric outcome by groups")}
        <div className="flex flex-col">
          <Box on={on("chi")} color="var(--ds-hue-pink)">
            Chi-square (χ²) test
            <span className="block text-[10px] font-bold opacity-80">association of categories</span>
          </Box>
        </div>
        <div className="flex flex-col">
          <Box on={on("q2")}>How many groups are compared?</Box>
          <div className="grid grid-cols-2 gap-2">
            {arrow("two", "2")}
            {arrow("three", "3 or more")}
            <Box on={on("t")} color="var(--ds-hue-blue)">
              t-test
            </Box>
            <Box on={on("anova")} color="var(--ds-hue-orange)">
              One-way ANOVA
            </Box>
          </div>
        </div>
      </div>
      <p className="mt-3 rounded-lg bg-subtle px-3 py-2 text-sm leading-snug" aria-live="polite">
        <RichLite text={SCEN[s].eg} />
      </p>
    </Fig>
  );
}

/* ================================================================== EDA charts */

function edaData() {
  const r = rng(42);
  const n = 48;
  const hours = Array.from({ length: n }, () => 1 + r.u() * 7);
  const att = hours.map((h) => Math.max(40, Math.min(100, 52 + 5.5 * h + r.n() * 8)));
  const marks = hours.map((h, i) => Math.max(15, Math.min(98, 18 + 5 * h + 0.25 * att[i]! + r.n() * 7)));
  const sec = hours.map((_, i) => i % 3);
  return { hours, att, marks, sec };
}
const EDA = edaData();

type EdaId = "hist" | "box" | "scatter" | "pair" | "heat";
const EDA_NOTE: Record<EdaId, string> = {
  hist: "**Histogram** (one variable): most students score in the middle range and fewer at the extremes: a roughly bell-shaped spread. Shows **distribution and skewness**.",
  box: "**Box plots side by side** (one variable by group): compares the median and spread of marks across sections, and flags outliers.",
  scatter: "**Scatter plot** (two variables): marks rise with study hours: a **positive, roughly linear** relationship.",
  pair: "**Pair plot** (many variables): every pair as a scatter, each variable's histogram on the diagonal. An overview of all relationships at once.",
  heat: "**Heatmap** of the correlation matrix: hours, attendance and marks are all positively correlated; the darkest cell is the strongest pair.",
};

function MiniHist({ v, x0, y0, w, h, lo, hi, bins }: { v: number[]; x0: number; y0: number; w: number; h: number; lo: number; hi: number; bins: number }) {
  const bw = (hi - lo) / bins;
  const c = Array.from({ length: bins }, (_, k) => v.filter((x) => x >= lo + k * bw && (k === bins - 1 ? x <= hi : x < lo + (k + 1) * bw)).length);
  const mx = Math.max(...c);
  return (
    <g>
      {c.map((n, k) => (
        <rect key={k} x={x0 + (k * w) / bins + 1} y={y0 + h - (n / mx) * h} width={w / bins - 2} height={(n / mx) * h} rx={2} fill="var(--ds-accent)" className="animate-rise" style={{ animationDelay: `${k * 40}ms`, animationFillMode: "backwards" }} />
      ))}
    </g>
  );
}
function MiniScatter({ xs, ys, x0, y0, w, h, r = 3.5 }: { xs: number[]; ys: number[]; x0: number; y0: number; w: number; h: number; r?: number }) {
  const [a, b] = [Math.min(...xs), Math.max(...xs)];
  const [c, d] = [Math.min(...ys), Math.max(...ys)];
  return (
    <g>
      {xs.map((v, k) => (
        <circle key={k} cx={x0 + ((v - a) / (b - a)) * w} cy={y0 + h - ((ys[k]! - c) / (d - c)) * h} r={r} fill={pc(EDA.sec[k]!)} opacity={0.8} className="animate-pop" style={{ animationDelay: `${k * 10}ms`, animationFillMode: "backwards" }} />
      ))}
    </g>
  );
}

export function EdaCharts() {
  const [id, setId] = useState<EdaId>("hist");
  const W = 520;
  const H = 240;
  const vars = [
    { l: "Hours", v: EDA.hours },
    { l: "Attendance", v: EDA.att },
    { l: "Marks", v: EDA.marks },
  ];
  return (
    <Fig title="Five EDA plots on one dataset (48 students)" hint="Univariate (histogram, box plot) → bivariate (scatter) → multivariate (pair plot, heatmap): each answers a different question.">
      <Seg
        label="Plot"
        value={id}
        onChange={setId}
        options={[
          { v: "hist", l: "Histogram" },
          { v: "box", l: "Box plot" },
          { v: "scatter", l: "Scatter" },
          { v: "pair", l: "Pair plot" },
          { v: "heat", l: "Heatmap" },
        ]}
      />
      <svg key={id} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={EDA_NOTE[id].replace(/\*/g, "")}>
        {id === "hist" && (
          <g>
            <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="Marks" yl="No. of students" />
            <MiniHist v={EDA.marks} x0={52} y0={12} w={W - 70} h={H - 48} lo={20} hi={100} bins={8} />
            {[20, 30, 40, 50, 60, 70, 80, 90, 100].map((t, k) => (
              <text key={t} x={52 + (k * (W - 70)) / 8} y={H - 22} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
                {t}
              </text>
            ))}
          </g>
        )}
        {id === "box" && (
          <g>
            <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="Section" yl="Marks" />
            {[0, 1, 2].map((g) => {
              const v = EDA.marks.filter((_, i) => EDA.sec[i] === g);
              const q = quartiles(v);
              const iq = q.q3 - q.q1;
              const ins = v.filter((x) => x >= q.q1 - 1.5 * iq && x <= q.q3 + 1.5 * iq);
              const y = lin(10, 100, H - 36, 12);
              const cx = 50 + ((g + 0.5) * (W - 66)) / 3;
              return (
                <g key={g} className="animate-pop" style={{ animationDelay: `${g * 120}ms`, animationFillMode: "backwards" }}>
                  <line x1={cx} x2={cx} y1={y(Math.max(...ins))} y2={y(Math.min(...ins))} stroke={pc(g)} strokeWidth={2.5} />
                  <rect x={cx - 34} y={y(q.q3)} width={68} height={y(q.q1) - y(q.q3)} rx={4} fill="var(--ds-bg-elevated)" stroke={pc(g)} strokeWidth={3} />
                  <line x1={cx - 34} x2={cx + 34} y1={y(q.q2)} y2={y(q.q2)} stroke={pc(g)} strokeWidth={4} />
                  {v
                    .filter((x) => !ins.includes(x))
                    .map((x, k) => (
                      <circle key={k} cx={cx} cy={y(x)} r={5} fill="none" stroke="var(--ds-danger)" strokeWidth={2.5} />
                    ))}
                  <text x={cx} y={H - 20} textAnchor="middle" {...T} className="text-secondary-fg">
                    Section {"ABC"[g]}
                  </text>
                </g>
              );
            })}
          </g>
        )}
        {id === "scatter" && (
          <g>
            <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="Study hours / week" yl="Marks" />
            <MiniScatter xs={EDA.hours} ys={EDA.marks} x0={60} y0={16} w={W - 90} h={H - 60} r={5} />
          </g>
        )}
        {id === "pair" &&
          vars.map((a, i) =>
            vars.map((b, j) => {
              const s = 60;
              const x0 = 150 + j * (s + 14);
              const y0 = 8 + i * (s + 10);
              return (
                <g key={`${i}-${j}`}>
                  <rect x={x0 - 3} y={y0 - 3} width={s + 6} height={s + 6} rx={6} fill="none" stroke={GRID} strokeWidth={1.5} />
                  {i === j ? (
                    <MiniHist v={a.v} x0={x0} y0={y0} w={s} h={s} lo={Math.min(...a.v)} hi={Math.max(...a.v)} bins={6} />
                  ) : (
                    <MiniScatter xs={b.v} ys={a.v} x0={x0} y0={y0} w={s} h={s} r={2} />
                  )}
                  {j === 0 && (
                    <text x={x0 - 10} y={y0 + s / 2 + 3} textAnchor="end" {...T} className="text-secondary-fg">
                      {a.l}
                    </text>
                  )}
                  {i === 2 && (
                    <text x={x0 + s / 2} y={y0 + s + 16} textAnchor="middle" {...T} className="text-secondary-fg">
                      {b.l}
                    </text>
                  )}
                </g>
              );
            }),
          )}
        {id === "heat" &&
          vars.map((a, i) =>
            vars.map((b, j) => {
              const r = i === j ? 1 : pearson(a.v, b.v);
              const s = 62;
              const x0 = 170 + j * (s + 6);
              const y0 = 16 + i * (s + 6);
              return (
                <g key={`${i}-${j}`} className="animate-pop" style={{ animationDelay: `${(i * 3 + j) * 50}ms`, animationFillMode: "backwards" }}>
                  <rect x={x0} y={y0} width={s} height={s} rx={8} style={{ fill: `color-mix(in oklab, var(--ds-accent) ${Math.round(r * 100)}%, var(--ds-bg-subtle))` }} />
                  <text x={x0 + s / 2} y={y0 + s / 2 + 5} textAnchor="middle" {...T} fontSize={13} fill={r > 0.5 ? "var(--ds-accent-fg)" : "currentColor"}>
                    {r.toFixed(2)}
                  </text>
                  {j === 0 && (
                    <text x={x0 - 8} y={y0 + s / 2 + 3} textAnchor="end" {...T} className="text-secondary-fg">
                      {a.l}
                    </text>
                  )}
                  {i === 2 && (
                    <text x={x0 + s / 2} y={y0 + s + 16} textAnchor="middle" {...T} className="text-secondary-fg">
                      {b.l}
                    </text>
                  )}
                </g>
              );
            }),
          )}
      </svg>
      <p className="mt-1 text-sm leading-snug" aria-live="polite">
        <RichLite text={EDA_NOTE[id]} />
      </p>
    </Fig>
  );
}

/* ================================================================== Supervised vs unsupervised */

const BLOBS = (() => {
  const r = rng(5);
  const centres = [
    [2.5, 2.5],
    [7.5, 3],
    [5, 7.8],
  ];
  return centres.flatMap(([cx, cy], g) => Array.from({ length: 12 }, () => ({ x: cx! + r.n() * 0.9, y: cy! + r.n() * 0.9, g })));
})();
const LABELLED = (() => {
  const r = rng(9);
  return Array.from({ length: 30 }, (_, k) => {
    const spam = k % 2 === 0;
    return { x: spam ? 6 + r.u() * 3.5 : 0.5 + r.u() * 4.5, y: spam ? 4 + r.u() * 5.5 : 0.5 + r.u() * 6, spam };
  });
})();

export function SupUnsup() {
  const [m, setM] = useState<"sup" | "unsup">("sup");
  const [p, ref] = usePlayer(3, { ms: 1500 });
  const W = 520;
  const H = 230;
  const x = lin(0, 10, 50, W - 16);
  const y = lin(0, 10, H - 34, 10);
  const SEGS = ["Budget", "Regular", "Premium"];
  return (
    <Fig title={m === "sup" ? "Supervised: learn from labelled examples" : "Unsupervised: find groups with no labels (K-means)"} hint={m === "sup" ? "Every training point comes with its answer (colour). The model learns a boundary and labels the new point '?'." : "No colours (labels) are given. K-means groups similar customers itself; we name the groups afterwards."}>
      <Seg
        label="Learning type"
        value={m}
        onChange={setM}
        options={[
          { v: "sup", l: "Supervised" },
          { v: "unsup", l: "Unsupervised" },
        ]}
      />
      <div ref={ref}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={m === "sup" ? "Labelled spam and not-spam points with a decision boundary" : "Unlabelled customers grouped into three clusters"}>
          {m === "sup" ? (
            <g key="sup">
              <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="No. of links" yl="Spam words" />
              <line x1={x(5.3)} y1={y(10)} x2={x(5.3)} y2={y(0)} stroke="var(--ds-accent)" strokeWidth={3} strokeDasharray="7 5" pathLength={1} className="draw-in" />
              <text x={x(5.3) + 6} y={22} {...T} fill="var(--ds-accent)">
                learned boundary
              </text>
              {LABELLED.map((d, k) =>
                d.spam ? (
                  <rect key={k} x={x(d.x) - 5} y={y(d.y) - 5} width={10} height={10} rx={2} fill="var(--ds-danger)" className="animate-pop" style={{ animationDelay: `${k * 20}ms`, animationFillMode: "backwards" }} />
                ) : (
                  <circle key={k} cx={x(d.x)} cy={y(d.y)} r={5.5} fill="var(--ds-hue-green)" className="animate-pop" style={{ animationDelay: `${k * 20}ms`, animationFillMode: "backwards" }} />
                ),
              )}
              <g className="animate-pop" style={{ animationDelay: "700ms", animationFillMode: "backwards" }}>
                <circle cx={x(7.6)} cy={y(1.8)} r={13} fill="var(--ds-bg-elevated)" stroke="var(--ds-danger)" strokeWidth={3} />
                <text x={x(7.6)} y={y(1.8) + 5} textAnchor="middle" {...T} fontSize={14}>
                  ?
                </text>
                <text x={x(7.6) + 18} y={y(1.8) + 4} {...T} fill="var(--ds-danger)">
                  → Spam
                </text>
              </g>
              <g {...T}>
                <rect x={W - 150} y={12} width={10} height={10} rx={2} fill="var(--ds-danger)" />
                <text x={W - 135} y={21} {...T}>
                  Spam (label)
                </text>
                <circle cx={W - 145} cy={34} r={5.5} fill="var(--ds-hue-green)" />
                <text x={W - 135} y={38} {...T}>
                  Not spam (label)
                </text>
              </g>
            </g>
          ) : (
            <g key="unsup">
              <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="Annual income" yl="Spending score" />
              {BLOBS.map((d, k) => (
                <circle key={k} cx={x(d.x)} cy={y(d.y)} r={5.5} fill={p.i >= 1 ? pc(d.g) : "var(--ds-border-strong)"} style={{ transition: `fill 400ms ${k * 12}ms` }} />
              ))}
              {p.i >= 1 &&
                [0, 1, 2].map((g) => {
                  const pts = BLOBS.filter((d) => d.g === g);
                  const cx = mean(pts.map((d) => d.x));
                  const cy = mean(pts.map((d) => d.y));
                  return (
                    <g key={g} className="animate-pop">
                      <path d={`M${x(cx) - 8} ${y(cy) - 8}L${x(cx) + 8} ${y(cy) + 8}M${x(cx) + 8} ${y(cy) - 8}L${x(cx) - 8} ${y(cy) + 8}`} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
                      {p.i >= 2 && (
                        <text x={x(cx)} y={y(cy) - 14} textAnchor="middle" {...T} fontSize={12} fill={pc(g)}>
                          {SEGS[g]}
                        </text>
                      )}
                    </g>
                  );
                })}
            </g>
          )}
        </svg>
        {m === "unsup" && (
          <Controls p={p}>
            {p.i === 0 ? "Raw customers: no labels, just two features." : p.i === 1 ? "K-means (k = 3) assigns each point to the nearest centre (×) and moves the centres until stable." : "We interpret the clusters: budget, regular and premium customers, for targeted offers."}
          </Controls>
        )}
      </div>
    </Fig>
  );
}

/* ================================================================== Regression vs classification */

export function RegVsClass() {
  const [m, setM] = useState<"reg" | "class">("reg");
  const W = 520;
  const H = 220;
  const x = lin(0, 10, 50, W - 16);
  const y = lin(0, 10, H - 34, 10);
  const r = rng(3);
  const pts = Array.from({ length: 22 }, () => {
    const a = 0.5 + r.u() * 9;
    return { a, p: 1 + 0.75 * a + r.n() * 0.6 };
  });
  const { b0, b1 } = fitLine(
    pts.map((d) => d.a),
    pts.map((d) => d.p),
  );
  const nx = 8.5;
  const ny = b0 + b1 * nx;
  return (
    <Fig title="Same idea, different target" hint={m === "reg" ? "Regression: the target is a number, so the model learns a best-fit line and outputs a value." : "Classification: the target is a class, so the model learns a boundary and outputs a label."}>
      <Seg
        label="Task"
        value={m}
        onChange={setM}
        options={[
          { v: "reg", l: "Regression → number" },
          { v: "class", l: "Classification → class" },
        ]}
      />
      <svg key={m} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={m === "reg" ? "House area vs price with a best-fit line" : "Two classes separated by a boundary"}>
        {m === "reg" ? (
          <g>
            <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="Area (100 sq ft)" yl="Price (₹ 10 lakh)" />
            {pts.map((d, k) => (
              <circle key={k} cx={x(d.a)} cy={y(d.p)} r={5} fill="var(--ds-hue-blue)" className="animate-pop" style={{ animationDelay: `${k * 20}ms`, animationFillMode: "backwards" }} />
            ))}
            <line x1={x(0)} y1={y(b0)} x2={x(10)} y2={y(b0 + b1 * 10)} stroke="var(--ds-accent)" strokeWidth={3} pathLength={1} className="draw-in" />
            <line x1={x(nx)} y1={y(0)} x2={x(nx)} y2={y(ny)} stroke="var(--ds-hue-orange)" strokeWidth={2} strokeDasharray="4 4" />
            <line x1={x(0)} y1={y(ny)} x2={x(nx)} y2={y(ny)} stroke="var(--ds-hue-orange)" strokeWidth={2} strokeDasharray="4 4" />
            <circle cx={x(nx)} cy={y(ny)} r={7} fill="var(--ds-hue-orange)" />
            <text x={x(nx) - 10} y={y(ny) - 12} textAnchor="end" {...T} fontSize={12} fill="var(--ds-hue-orange)">
              ŷ = ₹ {f(ny * 10, 1)} lakh
            </text>
          </g>
        ) : (
          <g>
            <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="No. of links" yl="Spam words" />
            <line x1={x(2)} y1={y(10)} x2={x(9.5)} y2={y(0)} stroke="var(--ds-accent)" strokeWidth={3} strokeDasharray="7 5" pathLength={1} className="draw-in" />
            {LABELLED.map((d, k) => {
              const spam = d.y > 10 - (d.x - 2) * (10 / 7.5) ? true : false;
              return spam ? (
                <rect key={k} x={x(d.x) - 5} y={y(d.y) - 5} width={10} height={10} rx={2} fill="var(--ds-danger)" className="animate-pop" style={{ animationDelay: `${k * 20}ms`, animationFillMode: "backwards" }} />
              ) : (
                <circle key={k} cx={x(d.x)} cy={y(d.y)} r={5.5} fill="var(--ds-hue-green)" className="animate-pop" style={{ animationDelay: `${k * 20}ms`, animationFillMode: "backwards" }} />
              );
            })}
            <text x={W - 24} y={28} textAnchor="end" {...T} fontSize={12} fill="var(--ds-danger)">
              Spam side
            </text>
            <text x={64} y={H - 44} {...T} fontSize={12} fill="var(--ds-hue-green)">
              Not-spam side
            </text>
          </g>
        )}
      </svg>
    </Fig>
  );
}

/* ================================================================== Linear regression */

export function LinReg() {
  const xs = [1, 2, 3, 4, 5];
  const ys = [20, 40, 50, 40, 50];
  const { b0, b1, mx, my } = fitLine(xs, ys);
  const yh = xs.map((v) => b0 + b1 * v);
  const sse = sum(ys.map((v, i) => (v - yh[i]!) ** 2));
  const [p, ref] = usePlayer(5, { ms: 1600 });
  const W = 520;
  const H = 240;
  const x = lin(0, 6.5, 50, W - 16);
  const y = lin(0, 70, H - 34, 10);
  const i = p.i;
  const steps = [
    <>Plot the data: hours studied (x) vs marks (y).</>,
    <>
      Means: x̄ = {mx}, ȳ = {my}. The best-fit line always passes through (x̄, ȳ).
    </>,
    <>
      Least squares: b₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² = 60 / 10 = <strong className="font-extrabold">{b1}</strong>; b₀ = ȳ − b₁x̄ = {my} − {b1}×{mx} = <strong className="font-extrabold">{b0}</strong>. Line: <strong className="font-extrabold">ŷ = {b0} + {b1}x</strong>.
    </>,
    <>
      Residuals (red) e = y − ŷ: {ys.map((v, k) => f(v - yh[k]!, 1)).join(", ")}. SSE = Σe² = <strong className="font-extrabold">{sse}</strong>: no other line gives a smaller total.
    </>,
    <>
      Predict: for x = 6 hours, ŷ = {b0} + {b1} × 6 = <strong className="font-extrabold">{b0 + b1 * 6} marks</strong>.
    </>,
  ];
  return (
    <Fig title="Fitting a straight line by least squares" hint="ŷ = b₀ + b₁x. b₀ = intercept, b₁ = slope (marks gained per extra hour). The line minimises the sum of squared vertical distances (residuals).">
      <div ref={ref}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Best-fit line y = ${b0} + ${b1}x`}>
          <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="Hours studied (x)" yl="Marks (y)" />
          {[0, 1, 2, 3, 4, 5, 6].map((t) => (
            <text key={t} x={x(t)} y={H - 22} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
              {t}
            </text>
          ))}
          {[10, 20, 30, 40, 50, 60, 70].map((t) => (
            <g key={t} className="text-secondary-fg">
              <line x1={50} x2={W - 16} y1={y(t)} y2={y(t)} stroke={GRID} strokeDasharray="2 4" />
              <text x={44} y={y(t) + 3} textAnchor="end" {...T} fontSize={9}>
                {t}
              </text>
            </g>
          ))}
          {i >= 2 && <line x1={x(0)} y1={y(b0)} x2={x(6.5)} y2={y(b0 + b1 * 6.5)} stroke="var(--ds-accent)" strokeWidth={3} pathLength={1} className="draw-in" />}
          {i >= 3 && xs.map((v, k) => <line key={k} x1={x(v)} x2={x(v)} y1={y(ys[k]!)} y2={y(yh[k]!)} stroke="var(--ds-danger)" strokeWidth={2.5} className="animate-pop" />)}
          {xs.map((v, k) => (
            <circle key={k} cx={x(v)} cy={y(ys[k]!)} r={6} fill="var(--ds-hue-blue)" />
          ))}
          {i >= 1 && (
            <g className="animate-pop">
              <circle cx={x(mx)} cy={y(my)} r={8} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={3} />
              <text x={x(mx) + 12} y={y(my) + 18} {...T} fill="var(--ds-hue-orange)">
                (x̄, ȳ) = ({mx}, {my})
              </text>
            </g>
          )}
          {i >= 4 && (
            <g className="animate-pop">
              <line x1={x(6)} x2={x(6)} y1={y(0)} y2={y(b0 + b1 * 6)} stroke="var(--ds-hue-orange)" strokeWidth={2} strokeDasharray="4 4" />
              <circle cx={x(6)} cy={y(b0 + b1 * 6)} r={7} fill="var(--ds-hue-orange)" />
              <text x={x(6) - 10} y={y(b0 + b1 * 6) - 10} textAnchor="end" {...T} fontSize={12} fill="var(--ds-hue-orange)">
                ŷ(6) = {b0 + b1 * 6}
              </text>
            </g>
          )}
          {i >= 2 && (
            <text x={60} y={22} {...T} fontSize={13} fill="var(--ds-accent)">
              ŷ = {b0} + {b1}x
            </text>
          )}
        </svg>
        <Controls p={p}>
          <strong className="font-extrabold">Step {i + 1}:</strong> {steps[i]}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Logistic regression: sigmoid */

export function Sigmoid() {
  const [h, setH] = useState(5);
  const z = (v: number) => -4 + 1.2 * v;
  const sg = (v: number) => 1 / (1 + Math.exp(-z(v)));
  const W = 520;
  const H = 230;
  const x = lin(0, 8, 50, W - 16);
  const y = lin(-0.2, 1.2, H - 34, 10);
  const path = Array.from({ length: 81 }, (_, k) => {
    const v = k / 10;
    return `${k ? "L" : "M"}${x(v).toFixed(1)} ${y(sg(v)).toFixed(1)}`;
  }).join("");
  const p = sg(h);
  const pass = p >= 0.5;
  return (
    <Fig title="Logistic regression: score → sigmoid → class" hint="z = b₀ + b₁x (here −4 + 1.2 × hours). p = 1 / (1 + e^(−z)) stays between 0 and 1. If p ≥ 0.5 → class 1. The dashed straight line (linear regression) escapes below 0 and above 1, which is meaningless for a probability.">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Sigmoid curve; at ${h} hours p = ${f(p, 2)}`}>
        <Axes x0={50} y0={10} x1={W - 16} y1={y(-0.2)} xl="Hours studied" yl="P(pass)" />
        {[0, 0.5, 1].map((t) => (
          <g key={t} className="text-secondary-fg">
            <line x1={50} x2={W - 16} y1={y(t)} y2={y(t)} stroke={t === 0.5 ? "var(--ds-hue-orange)" : GRID} strokeDasharray={t === 0.5 ? "6 4" : "2 4"} strokeWidth={t === 0.5 ? 2 : 1} />
            <text x={44} y={y(t) + 3} textAnchor="end" {...T} fontSize={9}>
              {t}
            </text>
          </g>
        ))}
        <text x={W - 20} y={y(0.5) - 5} textAnchor="end" {...T} fill="var(--ds-hue-orange)">
          threshold 0.5
        </text>
        {[0, 2, 4, 6, 8].map((t) => (
          <text key={t} x={x(t)} y={H - 22} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
            {t}
          </text>
        ))}
        <line x1={x(0)} y1={y(-0.1)} x2={x(8)} y2={y(1.1)} stroke="var(--ds-border-strong)" strokeWidth={2} strokeDasharray="5 5" />
        <path d={path} fill="none" stroke="var(--ds-accent)" strokeWidth={3.5} />
        <line x1={x(h)} x2={x(h)} y1={y(0)} y2={y(p)} stroke={pass ? "var(--ds-success)" : "var(--ds-danger)"} strokeWidth={2} strokeDasharray="4 3" />
        <circle cx={x(h)} cy={y(p)} r={8} fill={pass ? "var(--ds-success)" : "var(--ds-danger)"} style={{ transition: "all 200ms" }} />
      </svg>
      <label className="print-hide mt-1 flex items-center gap-3 text-xs font-extrabold">
        Hours: {h}
        <input type="range" min={0} max={8} step={0.5} value={h} onChange={(e) => setH(Number(e.target.value))} className="flex-1 accent-(--ds-accent)" />
      </label>
      <p className="mt-2 rounded-lg bg-subtle px-3 py-2 text-sm tabular-nums" aria-live="polite">
        z = −4 + 1.2 × {h} = <strong className="font-extrabold">{f(z(h), 2)}</strong> → p = 1 / (1 + e^{f(-z(h), 2)}) = <strong className="font-extrabold">{f(p, 3)}</strong> → <strong className={cn("font-extrabold", pass ? "text-success" : "text-danger")}>{pass ? "Pass (class 1)" : "Fail (class 0)"}</strong>
      </p>
    </Fig>
  );
}

/* ================================================================== Decision trees */

type Leaf = { leaf: string; good: boolean; n?: string };
type Node = { q: string; n?: string; yes: Node | Leaf; no: Node | Leaf };
type Sample = { l: string; d: string; path: ("yes" | "no")[] };
const isLeaf = (x: Node | Leaf): x is Leaf => "leaf" in x;

export function DTree({ title, tree, samples, hint }: { title: string; tree: Node; samples: Sample[]; hint: string }) {
  const [s, setS] = useState(0);
  return (
    <Fig title={title} hint={hint}>
      <Seg label="Example" value={String(s)} onChange={(v) => setS(Number(v))} options={samples.map((x, k) => ({ v: String(k), l: x.l }))} />
      <TreeWalk key={s} tree={tree} sample={samples[s]!} />
    </Fig>
  );
}

function TreeWalk({ tree, sample }: { tree: Node; sample: Sample }) {
  const [p, ref] = usePlayer(sample.path.length + 1, { ms: 1200, start: "start" });
  // walk the path: ids "r", "r.yes", "r.yes.no"
  const lit = new Set<string>(["r"]);
  let cur = "r";
  sample.path.slice(0, p.i).forEach((b) => {
    cur = `${cur}.${b}`;
    lit.add(cur);
  });
  let node: Node | Leaf = tree;
  for (const b of sample.path.slice(0, p.i)) node = isLeaf(node) ? node : node[b];
  const done = p.i === sample.path.length && isLeaf(node);
  const nodeBox = (n: Node | Leaf, id: string) => {
    const on = lit.has(id);
    const isCur = id === cur;
    return isLeaf(n) ? (
      <div
        className={cn("rounded-lg border-2 px-2 py-1.5 text-center text-xs font-extrabold transition-all duration-300", isCur && done ? "scale-105 text-white" : on ? "" : "opacity-70")}
        style={isCur && done ? { background: n.good ? "var(--ds-success)" : "var(--ds-danger)", borderColor: n.good ? "var(--ds-success)" : "var(--ds-danger)" } : { borderColor: n.good ? "var(--ds-success)" : "var(--ds-danger)" }}
      >
        {n.good ? <Check className="mx-auto mb-0.5 size-4" /> : <X className="mx-auto mb-0.5 size-4" />}
        {n.leaf}
        {n.n && <span className="block text-[10px] font-bold opacity-80">{n.n}</span>}
      </div>
    ) : (
      <Box on={on} className={cn(isCur && "ring-4 ring-(--ds-accent)/30")}>
        {n.q}
        {n.n && <span className="block text-[10px] font-bold opacity-80">{n.n}</span>}
      </Box>
    );
  };
  const edge = (id: string, label: string) => (
    <div className={cn("flex flex-col items-center text-[10px] font-extrabold uppercase transition-colors duration-300", lit.has(id) ? "text-primary" : "text-secondary-fg opacity-60")}>
      <span className={cn("h-3 w-1 rounded-full", lit.has(id) ? "bg-primary" : "bg-border-strong")} />
      {label}
      <span className={cn("h-3 w-1 rounded-full", lit.has(id) ? "bg-primary" : "bg-border-strong")} />
    </div>
  );
  const kids = (["yes", "no"] as const).map((b) => ({ b, n: tree[b] }));
  return (
      <div ref={ref}>
        <p className="mb-3 text-sm">
          <strong className="font-extrabold">Input:</strong> {sample.d}
        </p>
        <div className="grid grid-cols-4 gap-x-2">
          <div className="col-span-4 mx-auto min-w-0 max-w-xs">
            {nodeBox(tree, "r")}
          </div>
          {kids.map(({ b, n }) => (
            <div key={b} className="col-span-2 flex min-w-0 flex-col">
              {edge(`r.${b}`, b === "yes" ? "Yes" : "No")}
              {nodeBox(n, `r.${b}`)}
              {!isLeaf(n) && (
                <div className="grid grid-cols-2 gap-2">
                  {(["yes", "no"] as const).map((c) => (
                    <div key={c} className="flex min-w-0 flex-col">
                      {edge(`r.${b}.${c}`, c === "yes" ? "Yes" : "No")}
                      {nodeBox(n[c], `r.${b}.${c}`)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <Controls p={p}>
          {p.i === 0 ? (
            <>Start at the root with the whole record.</>
          ) : done ? (
            <>
              Reached a leaf: prediction = <strong className={cn("font-extrabold", (node as Leaf).good ? "text-success" : "text-danger")}>{(node as Leaf).leaf}</strong>.
            </>
          ) : (
            <>
              Answer: <strong className="font-extrabold">{sample.path[p.i - 1] === "yes" ? "Yes" : "No"}</strong>, so follow that branch to the next test.
            </>
          )}
        </Controls>
      </div>
  );
}

export const LOAN_TREE: Node = {
  q: "Income > ₹50,000?",
  n: "10 applicants: 6 ✓ 4 ✗",
  yes: { q: "Credit score good?", n: "6: 5 ✓ 1 ✗", yes: { leaf: "Approve", good: true, n: "5 ✓" }, no: { leaf: "Reject", good: false, n: "1 ✗" } },
  no: { q: "Has a guarantor?", n: "4: 1 ✓ 3 ✗", yes: { leaf: "Approve", good: true, n: "1 ✓" }, no: { leaf: "Reject", good: false, n: "3 ✗" } },
};
export const LOAN_SAMPLES: Sample[] = [
  { l: "Ravi", d: "income ₹60,000, good credit score", path: ["yes", "yes"] },
  { l: "Meena", d: "income ₹30,000, has a guarantor", path: ["no", "yes"] },
  { l: "Arjun", d: "income ₹70,000, poor credit score", path: ["yes", "no"] },
];
export const SPAM_TREE: Node = {
  q: "Contains spam words (free, win, offer)?",
  n: "20 e-mails: 8 spam, 12 legit",
  yes: { q: "Sender in contacts?", n: "9: 7 spam, 2 legit", yes: { leaf: "Legitimate", good: true, n: "2 legit" }, no: { leaf: "Spam", good: false, n: "7 spam" } },
  no: { q: "More than 3 links?", n: "11: 1 spam, 10 legit", yes: { leaf: "Spam", good: false, n: "1 spam" }, no: { leaf: "Legitimate", good: true, n: "10 legit" } },
};
export const SPAM_SAMPLES: Sample[] = [
  { l: "“WIN a FREE phone”", d: "“WIN a FREE phone!!!” from an unknown sender", path: ["yes", "no"] },
  { l: "Team meeting", d: "“Notes from today's meeting” from a colleague, 1 link", path: ["no", "no"] },
  { l: "Free lunch", d: "“Free lunch on Friday?” from a friend in contacts", path: ["yes", "yes"] },
  { l: "Account alert", d: "“Verify your account” with 6 links, no spam words", path: ["no", "yes"] },
];

/* ================================================================== Tree vs line */

export function TreeVsLine() {
  const [m, setM] = useState<"line" | "tree">("tree");
  const xs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const ys = [12, 14, 13, 25, 27, 26, 28, 40, 41, 43];
  const { b0, b1 } = fitLine(xs, ys);
  const groups = [
    { a: 0.5, b: 3.5 },
    { a: 3.5, b: 7.5 },
    { a: 7.5, b: 10.5 },
  ].map((g) => ({ ...g, m: mean(ys.filter((_, i) => xs[i]! > g.a && xs[i]! <= g.b)) }));
  const W = 520;
  const H = 220;
  const x = lin(0, 11, 50, W - 16);
  const y = lin(0, 50, H - 34, 10);
  return (
    <Fig
      title="Linear regression vs decision tree on the same data"
      hint={m === "line" ? `One equation for all data: ŷ = ${f(b0, 2)} + ${f(b1, 2)}x. Smooth, extrapolates, but misses the jumps.` : `If–then rules: x ≤ 3.5 → ${f(groups[0]!.m, 1)}; 3.5 < x ≤ 7.5 → ${f(groups[1]!.m, 1)}; x > 7.5 → ${f(groups[2]!.m, 1)} (each leaf predicts its group mean). Captures the steps; flat outside the data.`}
    >
      <Seg
        label="Model"
        value={m}
        onChange={setM}
        options={[
          { v: "line", l: "Linear regression" },
          { v: "tree", l: "Decision tree" },
        ]}
      />
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={m === "line" ? "A straight line through stepped data" : "A step function fitting stepped data"}>
        <Axes x0={50} y0={10} x1={W - 16} y1={H - 34} xl="Feature x" yl="Target y" />
        {m === "line" ? (
          <line key="l" x1={x(0.5)} y1={y(b0 + b1 * 0.5)} x2={x(10.5)} y2={y(b0 + b1 * 10.5)} stroke="var(--ds-accent)" strokeWidth={3.5} pathLength={1} className="draw-in" />
        ) : (
          <g key="t">
            {groups.map((g, k) => (
              <g key={k}>
                <line x1={x(g.a)} x2={x(g.b)} y1={y(g.m)} y2={y(g.m)} stroke="var(--ds-accent)" strokeWidth={3.5} pathLength={1} className="draw-in" style={{ animationDelay: `${k * 250}ms` }} />
                {k > 0 && <line x1={x(g.a)} x2={x(g.a)} y1={10} y2={H - 34} stroke="var(--ds-hue-orange)" strokeWidth={2} strokeDasharray="4 4" />}
              </g>
            ))}
            {[3.5, 7.5].map((s) => (
              <text key={s} x={x(s) + 4} y={22} {...T} fill="var(--ds-hue-orange)">
                split x = {s}
              </text>
            ))}
          </g>
        )}
        {xs.map((v, k) => (
          <circle key={k} cx={x(v)} cy={y(ys[k]!)} r={5.5} fill="var(--ds-hue-blue)" />
        ))}
      </svg>
    </Fig>
  );
}

/* ================================================================== Confusion matrix & metrics */

export function Confusion({ tp, fp, fn, tn, pos = "Spam", neg = "Legit" }: { tp: number; fp: number; fn: number; tn?: number; pos?: string; neg?: string }) {
  const P = tp / (tp + fp);
  const R = tp / (tp + fn);
  const F1 = (2 * P * R) / (P + R);
  const metrics = [
    { k: "Precision", cells: ["tp", "fp"], txt: <>Precision = TP / (TP + FP) = {tp} / ({tp} + {fp}) = {tp}/{tp + fp} = <strong className="font-extrabold">{f(P)}</strong> ({f(P * 100, 1)} %): of everything flagged {pos.toLowerCase()}, this share really is.</> },
    { k: "Recall", cells: ["tp", "fn"], txt: <>Recall = TP / (TP + FN) = {tp} / ({tp} + {fn}) = {tp}/{tp + fn} = <strong className="font-extrabold">{f(R)}</strong> ({f(R * 100, 1)} %): of all actual {pos.toLowerCase()}, this share was caught.</> },
    { k: "F1-score", cells: ["tp", "fp", "fn"], txt: <>F1 = 2PR / (P + R) = 2 × {f(P)} × {f(R)} / ({f(P)} + {f(R)}) = <strong className="font-extrabold">{f(F1)}</strong>: high only when both P and R are high.</> },
    ...(tn != null
      ? [{ k: "Accuracy", cells: ["tp", "tn"], txt: <>Accuracy = (TP + TN) / total = ({tp} + {tn}) / {tp + fp + fn + tn} = <strong className="font-extrabold">{f((tp + tn) / (tp + fp + fn + tn))}</strong>: overall share correct.</> }]
      : []),
  ];
  const [p, ref] = usePlayer(metrics.length + 1, { ms: 2000, start: "start" });
  const cur = p.i === 0 ? null : metrics[p.i - 1]!;
  const lit = (c: string) => !cur || cur.cells.includes(c);
  const cell = (id: string, label: string, v: number | undefined, good: boolean) => (
    <div className={cn("grid place-items-center rounded-lg border-2 px-2 py-3 text-center transition-all duration-300", good ? "border-success bg-success-subtle" : "border-danger bg-danger-subtle", !lit(id) && "opacity-30", cur && lit(id) && "scale-[1.04]")}>
      <span className="text-[10px] font-extrabold uppercase text-secondary-fg">{label}</span>
      <span className={cn("text-2xl font-extrabold tabular-nums", good ? "text-success" : "text-danger")}>{v ?? "?"}</span>
    </div>
  );
  return (
    <Fig title="Confusion matrix → metrics" hint={`Positive class = ${pos}. Green = correct predictions, red = errors. FP = false alarm, FN = miss.${tn == null ? " TN is not given, so accuracy cannot be computed." : ""}`}>
      <div ref={ref}>
        <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 text-xs font-extrabold">
          <span />
          <span className="text-center text-secondary-fg">Predicted {pos}</span>
          <span className="text-center text-secondary-fg">Predicted {neg}</span>
          <span className="grid place-items-center text-secondary-fg [writing-mode:vertical-rl] sm:[writing-mode:horizontal-tb]">Actual {pos}</span>
          {cell("tp", "TP", tp, true)}
          {cell("fn", "FN", fn, false)}
          <span className="grid place-items-center text-secondary-fg [writing-mode:vertical-rl] sm:[writing-mode:horizontal-tb]">Actual {neg}</span>
          {cell("fp", "FP", fp, false)}
          {cell("tn", "TN", tn, true)}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {metrics.map((m, k) => (
            <button key={m.k} type="button" onClick={() => p.go(k + 1)} className={cn("rounded-lg border-2 px-2.5 py-1 text-xs font-extrabold tabular-nums transition-colors", p.i >= k + 1 ? "border-(--ds-accent) bg-accent-subtle text-primary" : "border-border text-secondary-fg")}>
              {m.k}
              {p.i >= k + 1 ? ` = ${f(m.k === "Precision" ? P : m.k === "Recall" ? R : m.k === "F1-score" ? F1 : (tp + tn!) / (tp + fp + fn + tn!))}` : ""}
            </button>
          ))}
        </div>
        <Controls p={p}>{cur ? cur.txt : <>Read the counts into the matrix: TP = {tp}, FP = {fp}, FN = {fn}{tn != null ? `, TN = ${tn}` : ""}.</>}</Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Imbalance */

const FRAUD = [7, 23, 48, 66, 91];
const CAUGHT = [7, 23, 48, 91];
const FALSE_ALARM = [14, 55, 80];

export function Imbalance() {
  const [m, setM] = useState<"lazy" | "good">("lazy");
  const tp = m === "lazy" ? 0 : CAUGHT.length;
  const fn = FRAUD.length - tp;
  const fp = m === "lazy" ? 0 : FALSE_ALARM.length;
  const tn = 100 - tp - fn - fp;
  const acc = (tp + tn) / 100;
  const prec = tp + fp ? tp / (tp + fp) : null;
  const rec = tp / (tp + fn);
  const f1 = prec && rec ? (2 * prec * rec) / (prec + rec) : 0;
  return (
    <Fig title="95 legitimate, 5 fraud: why accuracy misleads" hint="Each square is one transaction. Accuracy rewards the lazy model; recall, precision and F1 expose it.">
      <Seg
        label="Model"
        value={m}
        onChange={setM}
        options={[
          { v: "lazy", l: "Always says “legit”" },
          { v: "good", l: "A useful model" },
        ]}
      />
      <div className="flex flex-wrap items-start gap-4">
        <div className="grid grid-cols-10 gap-1" role="img" aria-label={`TP ${tp}, FN ${fn}, FP ${fp}, TN ${tn}`}>
          {Array.from({ length: 100 }, (_, k) => {
            const fraud = FRAUD.includes(k);
            const caught = m === "good" && CAUGHT.includes(k);
            const alarm = m === "good" && FALSE_ALARM.includes(k);
            return (
              <span
                key={k}
                className={cn(
                  "grid size-5 place-items-center rounded-[5px] border-2 transition-colors duration-500 sm:size-6",
                  fraud ? (caught ? "border-danger bg-danger text-white" : "animate-pulse border-danger bg-danger-subtle") : alarm ? "border-warning bg-warning text-white" : "border-transparent bg-muted",
                )}
              >
                {caught && <Check className="size-3" />}
                {fraud && !caught && <X className="size-3 text-danger" />}
                {alarm && "!"}
              </span>
            );
          })}
        </div>
        <div className="grid min-w-44 flex-1 grid-cols-2 gap-2">
          <Stat label="Accuracy" value={`${Math.round(acc * 100)}%`} tone={m === "lazy" ? "good" : undefined} sub={m === "lazy" ? "looks great…" : undefined} />
          <Stat label="Recall" value={`${Math.round(rec * 100)}%`} tone={rec === 0 ? "bad" : "good"} sub={rec === 0 ? "catches no fraud!" : `${tp} of 5 caught`} />
          <Stat label="Precision" value={prec == null ? "—" : `${Math.round(prec * 100)}%`} tone={prec == null ? "bad" : undefined} sub={prec == null ? "no positives predicted" : `${tp} of ${tp + fp} alarms real`} />
          <Stat label="F1-score" value={f(f1, 2)} tone={f1 === 0 ? "bad" : "good"} />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-[10px] font-extrabold uppercase text-secondary-fg">
        <span className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-danger" /> fraud caught (TP)
        </span>
        <span className="flex items-center gap-1">
          <span className="size-3 rounded-sm border-2 border-danger bg-danger-subtle" /> fraud missed (FN)
        </span>
        <span className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-warning" /> false alarm (FP)
        </span>
        <span className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-muted" /> legit (TN)
        </span>
      </div>
    </Fig>
  );
}

/* ================================================================== RMSE */

export function Rmse() {
  const act = [3, 5, 7];
  const pred = [2, 5, 9];
  const e = act.map((a, i) => a - pred[i]!);
  const sq = e.map((v) => v * v);
  const mse = mean(sq);
  const [p, ref] = usePlayer(4, { ms: 1600, start: "start" });
  const i = p.i;
  const W = 520;
  const H = 180;
  const x = lin(0.4, 3.6, 60, W - 30);
  const y = lin(0, 10, H - 30, 10);
  const steps = [
    <>Errors e = actual − predicted: {e.join(", ")}.</>,
    <>
      Square them (so negatives do not cancel and big errors weigh more): {sq.join(", ")}.
    </>,
    <>
      Mean of squares (MSE) = ({sq.join(" + ")}) / {sq.length} = <strong className="font-extrabold">{f(mse)}</strong>.
    </>,
    <>
      RMSE = √MSE = √{f(mse)} = <strong className="font-extrabold">{f(Math.sqrt(mse))}</strong>: on average the predictions are about 1.3 units off, in the target’s own units.
    </>,
  ];
  return (
    <Fig title="RMSE step by step · actual 3, 5, 7 vs predicted 2, 5, 9" hint="RMSE = √[Σ(y − ŷ)² / n]. Lower is better; 0 means perfect. Used for regression (numeric targets), not for class labels.">
      <div ref={ref}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Actual and predicted values with error bars">
          <Axes x0={60} y0={10} x1={W - 30} y1={H - 30} yl="Value" />
          {act.map((a, k) => (
            <g key={k}>
              <line x1={x(k + 1)} x2={x(k + 1)} y1={y(a)} y2={y(pred[k]!)} stroke="var(--ds-danger)" strokeWidth={4} />
              <circle cx={x(k + 1)} cy={y(a)} r={8} fill="var(--ds-hue-blue)" />
              <rect x={x(k + 1) - 7} y={y(pred[k]!) - 7} width={14} height={14} rx={3} fill="var(--ds-hue-orange)" />
              <text x={x(k + 1) + 14} y={(y(a) + y(pred[k]!)) / 2 + 4} {...T} fontSize={12} fill="var(--ds-danger)">
                {i >= 1 ? `e² = ${sq[k]}` : `e = ${e[k]}`}
              </text>
              <text x={x(k + 1)} y={H - 14} textAnchor="middle" {...T} className="text-secondary-fg">
                Record {k + 1}
              </text>
            </g>
          ))}
          <g {...T}>
            <circle cx={70} cy={16} r={6} fill="var(--ds-hue-blue)" />
            <text x={80} y={20} {...T}>
              actual
            </text>
            <rect x={124} y={10} width={12} height={12} rx={3} fill="var(--ds-hue-orange)" />
            <text x={142} y={20} {...T}>
              predicted
            </text>
          </g>
        </svg>
        <MiniTable head={["Actual y", "Predicted ŷ", "Error e", "e²"]} rows={act.map((a, k) => [a, pred[k]!, e[k]!, i >= 1 ? sq[k]! : "–"])} foot={i >= 2 ? ["", "", "Mean e²", f(mse)] : undefined} />
        <Controls p={p}>
          <strong className="font-extrabold">Step {i + 1}:</strong> {steps[i]}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Preparation kinds */

const PREP = {
  clean: {
    l: "Cleaning",
    b: { head: ["Name", "Age", "City"], rows: [["Asha", "21", "Ghy"], ["Bikash", "—", "Guwahati"], ["Asha", "21", "Ghy"]] },
    a: { head: ["Name", "Age", "City"], rows: [["Asha", "21", "Guwahati"], ["Bikash", "21", "Guwahati"]] },
    d: "Fix **errors and gaps**: drop the duplicate Asha row, fill Bikash's blank age (median 21), standardise 'Ghy' → 'Guwahati'.",
  },
  trans: {
    l: "Transformation",
    b: { head: ["Name", "Salary (₹)"], rows: [["Asha", "25,000"], ["Bikash", "50,000"], ["Chandan", "1,00,000"]] },
    a: { head: ["Name", "Salary (scaled)"], rows: [["Asha", "0.000"], ["Bikash", "0.333"], ["Chandan", "1.000"]] },
    d: "Change the **form or scale**, not the meaning: Min–Max scaling (x − 25,000) / 75,000 puts salary on [0, 1].",
  },
  feat: {
    l: "Feature preparation",
    b: { head: ["Weight", "Height", "Born"], rows: [["60 kg", "1.60 m", "2004"], ["72 kg", "1.75 m", "2005"]] },
    a: { head: ["BMI", "Age"], rows: [["23.4", "22"], ["23.5", "21"]] },
    d: "Create **new, more useful inputs**: BMI = weight / height², Age from year of birth; the raw columns can then be dropped.",
  },
} as const;
type PrepId = keyof typeof PREP;

export function PrepKinds() {
  const [k, setK] = useState<PrepId>("clean");
  const d = PREP[k];
  return (
    <Fig title="Cleaning vs transformation vs feature preparation" hint="Cleaning makes data correct → transformation makes it usable → feature preparation makes it informative.">
      <Seg label="Operation" value={k} onChange={setK} options={(Object.keys(PREP) as PrepId[]).map((x) => ({ v: x, l: PREP[x].l }))} />
      <div key={k} className="flex animate-pop flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">Before</p>
          <MiniTable head={[...d.b.head]} rows={d.b.rows.map((r) => [...r])} />
        </div>
        <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">After</p>
          <MiniTable head={[...d.a.head]} rows={d.a.rows.map((r) => [...r])} />
        </div>
      </div>
      <p className="mt-3 rounded-lg bg-subtle px-3 py-2 text-sm leading-snug" aria-live="polite">
        <RichLite text={d.d} />
      </p>
    </Fig>
  );
}

/* ================================================================== Applications */

const APPS = [
  { I: HeartPulse, t: "Healthcare", data: "records, scans, wearables", dec: "Who is at high risk? Which diagnosis?" },
  { I: Landmark, t: "Banking & finance", data: "transactions, credit history", dec: "Is this payment fraud? Approve the loan?" },
  { I: ShoppingCart, t: "E-commerce & retail", data: "clicks, purchases, ratings", dec: "What to recommend? How much stock?" },
  { I: Bus, t: "Transport", data: "GPS, traffic, bookings", dec: "Fastest route? Fare and ETA?" },
  { I: GraduationCap, t: "Education", data: "attendance, marks, LMS logs", dec: "Which students need support?" },
  { I: Sprout, t: "Agriculture", data: "weather, soil, crop images", dec: "Expected yield? When to irrigate?" },
];

export function Apps() {
  return (
    <Fig title="Where data science drives decisions" hint="Pattern for any domain: data collected → model / analysis → a decision made faster and with evidence.">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {APPS.map(({ I, t, data, dec }, k) => (
          <div key={t} className="animate-rise rounded-lg border-2 p-2.5" style={{ borderColor: pc(k), animationDelay: `${k * 70}ms`, animationFillMode: "backwards" }}>
            <p className="flex items-center gap-1.5 text-sm font-extrabold" style={{ color: pc(k) }}>
              <I className="size-4.5 shrink-0" /> {t}
            </p>
            <p className="mt-1 text-[11px] font-bold text-secondary-fg">Data: {data}</p>
            <p className="mt-0.5 text-xs font-extrabold">{dec}</p>
          </div>
        ))}
      </div>
    </Fig>
  );
}

/* ================================================================== Dashboard for stakeholders */

export function Dashboard() {
  const bars = [
    { l: "< 60 %", v: 42 },
    { l: "60–75 %", v: 78 },
    { l: "> 75 %", v: 95 },
  ];
  return (
    <Fig title="Findings for non-technical readers: a one-screen dashboard" hint="Lead with the message, use a few KPIs and one simple chart that proves it, highlight what matters, end with an action. Built in Power BI / Tableau / Looker Studio.">
      <div className="rounded-xl border-2 border-border bg-background p-3">
        <p className="text-xs font-extrabold uppercase tracking-wide text-secondary-fg">Semester results · CSE 5th sem</p>
        <p className="mt-0.5 text-base font-extrabold">Low attendance is the clearest warning sign of failing.</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <Stat label="Pass rate" value="86%" />
          <Stat label="At-risk students" value="14" tone="bad" />
          <Stat label="Avg attendance" value="78%" />
        </div>
        <p className="mt-3 mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">Pass rate by attendance</p>
        <div className="flex flex-col gap-1.5">
          {bars.map((b, k) => (
            <div key={b.l} className="flex items-center gap-2 text-xs font-extrabold">
              <span className="w-16 shrink-0 text-right text-secondary-fg">{b.l}</span>
              <div className="h-6 flex-1 rounded-md bg-muted">
                <div className="animate-rise flex h-full items-center justify-end rounded-md pr-1.5 text-white" style={{ width: `${b.v}%`, background: k === 0 ? "var(--ds-danger)" : "var(--ds-border-strong)", animationDelay: `${k * 120}ms`, animationFillMode: "backwards" }}>
                  {b.v}%
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-lg bg-accent-subtle px-2.5 py-1.5 text-xs font-extrabold text-primary">Action: start mentoring for students under 60 % attendance from week 4.</p>
      </div>
    </Fig>
  );
}
