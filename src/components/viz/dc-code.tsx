"use client";

// Data Communication visuals, coding side: information and entropy, Huffman coding, Hamming distance, error types
// and parity, CRC division, checksum, Hamming code, block / cyclic / convolutional codes, ARQ protocols and HDLC.
import { useState } from "react";
import { ACC, AX, ArrowDefs, Axes, Bits, GRID, Note, Stat, T, fmt, lin, wave } from "./dc-kit";
import { Controls, Fig, MiniTable, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

const flip = (s: string, i: number) => s.slice(0, i) + (s[i] === "1" ? "0" : "1") + s.slice(i + 1);
const ones = (s: string) => s.split("").filter((c) => c === "1").length;
const xor = (a: string, b: string) => a.split("").map((c, i) => (c === b[i] ? "0" : "1")).join("");

/* ================================================================== Information and entropy */

export function InfoCurve() {
  const [p, setP] = useState(0.125);
  const W = 520;
  const H = 210;
  const sx = lin(0, 1, 50, W - 14);
  const I = (q: number) => Math.log2(1 / q);
  const Hb = (q: number) => (q <= 0 || q >= 1 ? 0 : -q * Math.log2(q) - (1 - q) * Math.log2(1 - q));
  const sy = lin(0, 5, H - 26, 10);
  return (
    <Fig title="Information content and entropy" hint="Information I = log₂(1/p) bits: the rarer an event, the more it tells us; a certain event (p = 1) carries 0 bits. Entropy H = Σ p log₂(1/p) = AVERAGE information per symbol; for two symbols it peaks at 1 bit when p = 0.5.">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`At p = ${p}, information ${fmt(I(p), 3)} bits; binary entropy ${fmt(Hb(p), 3)} bits`}>
        <Axes x0={50} y0={10} x1={W - 14} y1={H - 26} xl="probability p" yl="bits" />
        {[0, 1, 2, 3, 4, 5].map((v) => (
          <g key={v} className="text-secondary-fg">
            <line x1={50} x2={W - 14} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeDasharray="2 4" />
            <text x={44} y={sy(v) + 3} textAnchor="end" {...T} fontSize={9}>
              {v}
            </text>
          </g>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <text key={v} x={sx(v)} y={H - 12} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
            {v}
          </text>
        ))}
        <path d={wave(I, 0.032, 1, sx, sy)} fill="none" stroke={ACC} strokeWidth={3} />
        <path d={wave(Hb, 0.001, 0.999, sx, sy)} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={3} strokeDasharray="6 4" />
        <circle cx={sx(p)} cy={sy(Math.min(5, I(p)))} r={7} fill={ACC} />
        <circle cx={sx(p)} cy={sy(Hb(p))} r={6} fill="var(--ds-hue-orange)" />
        <text x={sx(0.06)} y={sy(4.6)} {...T} fill={ACC}>
          I = log₂(1/p)
        </text>
        <text x={sx(0.5)} y={sy(1) - 8} textAnchor="middle" {...T} fill="var(--ds-hue-orange)">
          H(p) of a 2-symbol source
        </text>
      </svg>
      <label className="print-hide flex items-center gap-3 text-xs font-extrabold">
        <span className="w-24 tabular-nums">p = {p}</span>
        <input type="range" min={0.05} max={1} step={0.005} value={p} onChange={(e) => setP(Number(e.target.value))} className="flex-1 accent-(--ds-accent)" />
      </label>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {[0.125, 0.25, 0.5, 1].map((v) => (
          <button key={v} type="button" onClick={() => setP(v)} className={cn("rounded-lg border-2 px-2 py-0.5 text-xs font-extrabold", p === v ? "border-(--ds-accent) text-primary" : "border-border text-secondary-fg")}>
            p = {v}
          </button>
        ))}
      </div>
      <Note>
        I = log₂(1/{p}) = <strong className="font-extrabold">{fmt(I(p), 3)} bits</strong>
        {p === 0.125 ? " (1/8 → 3 bits, as in the question)" : ""}. Binary entropy H({p}) = {fmt(Hb(p), 3)} bits/symbol.
      </Note>
    </Fig>
  );
}

/* ================================================================== Huffman */

const HSYM = [
  { s: "A", p: 0.4, code: "00" },
  { s: "B", p: 0.2, code: "10" },
  { s: "C", p: 0.2, code: "11" },
  { s: "D", p: 0.1, code: "010" },
  { s: "E", p: 0.1, code: "011" },
];
const HSTEPS = [
  { pool: ["A 0.4", "B 0.2", "C 0.2", "D 0.1", "E 0.1"], d: "List the symbols in decreasing order of probability." },
  { pool: ["A 0.4", "B 0.2", "C 0.2", "DE 0.2"], d: "Combine the two LOWEST: D (0.1) + E (0.1) = DE (0.2)." },
  { pool: ["A 0.4", "BC 0.4", "DE 0.2"], d: "Again the two lowest: B (0.2) + C (0.2) = BC (0.4). (Ties can be broken either way: the average length is the same.)" },
  { pool: ["ADE 0.6", "BC 0.4"], d: "Two lowest now: DE (0.2) + A (0.4) = ADE (0.6)." },
  { pool: ["Root 1.0"], d: "Last merge: ADE (0.6) + BC (0.4) = 1.0. Label every left branch 0 and right branch 1, then read codes from root to leaf." },
];
type HN = { id: string; x: number; y: number; p: string; step: number; parent?: string; bit?: string };
const HTREE: HN[] = [
  { id: "root", x: 260, y: 22, p: "1.0", step: 4 },
  { id: "ADE", x: 150, y: 72, p: "0.6", step: 3, parent: "root", bit: "0" },
  { id: "BC", x: 370, y: 72, p: "0.4", step: 2, parent: "root", bit: "1" },
  { id: "A", x: 90, y: 128, p: "0.4", step: 0, parent: "ADE", bit: "0" },
  { id: "DE", x: 210, y: 128, p: "0.2", step: 1, parent: "ADE", bit: "1" },
  { id: "B", x: 320, y: 128, p: "0.2", step: 0, parent: "BC", bit: "0" },
  { id: "C", x: 420, y: 128, p: "0.2", step: 0, parent: "BC", bit: "1" },
  { id: "D", x: 170, y: 182, p: "0.1", step: 0, parent: "DE", bit: "0" },
  { id: "E", x: 250, y: 182, p: "0.1", step: 0, parent: "DE", bit: "1" },
];

export function Huffman() {
  const [p, ref] = usePlayer(HSTEPS.length, { ms: 1800, start: "start" });
  const linkVisible = (n: HN) => {
    const par = HTREE.find((x) => x.id === n.parent);
    return par && par.step <= p.i;
  };
  const H = HSYM.reduce((s, x) => s + x.p * Math.log2(1 / x.p), 0);
  const L = HSYM.reduce((s, x) => s + x.p * x.code.length, 0);
  return (
    <Fig title="Huffman coding: A 0.4 · B 0.2 · C 0.2 · D 0.1 · E 0.1" hint="Huffman coding is a variable-length, prefix-free source code: frequent symbols get short codes, rare ones long codes, so the average length approaches the entropy.">
      <div ref={ref}>
        <div className="mb-2 flex flex-wrap gap-1">
          {HSTEPS[p.i]!.pool.map((x, k) => (
            <span key={x} className="rounded-lg px-2 py-1 text-xs font-extrabold text-white" style={{ background: pc(k) }}>
              {x}
            </span>
          ))}
        </div>
        <svg viewBox="0 0 520 222" className="w-full" role="img" aria-label="Huffman tree with codes A 00, B 10, C 11, D 010, E 011">
          {HTREE.filter((n) => n.parent).map((n) => {
            const par = HTREE.find((x) => x.id === n.parent)!;
            const on = linkVisible(n);
            return (
              <g key={n.id} opacity={on ? 1 : 0} style={{ transition: "opacity 400ms" }}>
                <line x1={par.x} y1={par.y} x2={n.x} y2={n.y} stroke={AX} strokeWidth={2} />
                <text x={(par.x + n.x) / 2 + (n.bit === "0" ? -10 : 10)} y={(par.y + n.y) / 2} textAnchor="middle" {...T} fontSize={12} fill={n.bit === "0" ? "var(--ds-hue-blue)" : "var(--ds-hue-orange)"}>
                  {n.bit}
                </text>
              </g>
            );
          })}
          {HTREE.map((n) => {
            const leaf = n.id.length === 1;
            const show = n.step <= p.i;
            return (
              <g key={n.id} opacity={show ? 1 : 0} style={{ transition: "opacity 400ms" }}>
                <circle cx={n.x} cy={n.y} r={leaf ? 17 : 15} fill={leaf ? ACC : "var(--ds-bg-muted)"} stroke={AX} strokeWidth={leaf ? 0 : 2} />
                <text x={n.x} y={n.y + (leaf ? 4 : 3)} textAnchor="middle" {...T} fill={leaf ? "white" : "currentColor"} fontSize={leaf ? 12 : 9}>
                  {leaf ? n.id : n.p}
                </text>
                {leaf && p.i === HSTEPS.length - 1 && (
                  <text x={n.x} y={n.y + 31} textAnchor="middle" {...T} fill={ACC} fontSize={11}>
                    {HSYM.find((s) => s.s === n.id)!.code}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <Controls p={p}>
          <strong className="font-extrabold">Step {p.i + 1}:</strong> {HSTEPS[p.i]!.d}
        </Controls>
        <div className="mt-3">
          <MiniTable head={["Symbol", "p", "Code", "Length l", "p × l", "p log₂(1/p)"]} rows={HSYM.map((x) => [x.s, x.p, x.code, x.code.length, fmt(x.p * x.code.length, 2), fmt(x.p * Math.log2(1 / x.p), 4)])} foot={["Total", "1.0", "", "", `L = ${fmt(L, 2)}`, `H = ${fmt(H, 4)}`]} />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <Stat label="Entropy H" value={`${fmt(H, 3)} bits`} />
          <Stat label="Average length L" value={`${fmt(L, 2)} bits`} />
          <Stat label="Efficiency H/L" value={`${fmt((H / L) * 100, 1)} %`} tone="good" />
        </div>
      </div>
    </Fig>
  );
}

/* ================================================================== Hamming distance */

export function HammingDist() {
  const [a, setA] = useState("10101");
  const [b, setB] = useState("11110");
  const x = xor(a, b);
  const d = ones(x);
  return (
    <Fig title="Hamming distance = number of 1s in a ⊕ b" hint="d(x, y) = number of positions where two equal-length words differ. Minimum distance of a code d_min: it DETECTS up to d_min − 1 errors and CORRECTS up to ⌊(d_min − 1)/2⌋ errors. Tap bits to change the words.">
      <div className="flex flex-col gap-1.5">
        <Bits bits={a} label="Word a" mark={(i) => x[i] === "1"} tone="warn" onFlip={(i) => setA((s) => flip(s, i))} />
        <Bits bits={b} label="Word b" mark={(i) => x[i] === "1"} tone="warn" onFlip={(i) => setB((s) => flip(s, i))} />
        <Bits bits={x} label="a ⊕ b" mark={(i) => x[i] === "1"} tone="bad" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Stat label="d(a, b)" value={d} tone="accent" />
        <Stat label="If d_min = 3: detect" value="2 errors" sub="d_min − 1" />
        <Stat label="If d_min = 3: correct" value="1 error" sub="⌊(d_min − 1)/2⌋" />
      </div>
    </Fig>
  );
}

/* ================================================================== Error types + parity */

const GRID_ROWS = ["1100111", "1011101", "0111001", "0101001"];

export function ErrorParity() {
  const [m, setM] = useState<"types" | "even" | "2d">("2d");
  const [et, setEt] = useState<"single" | "multi" | "burst">("single");
  const sent = "00000010";
  const recv = { single: "00001010", multi: "01000110", burst: "01011110" }[et];
  const [rows, setRows] = useState(GRID_ROWS);
  const rp = GRID_ROWS.map((r) => ones(r) % 2);
  const cp = GRID_ROWS[0]!.split("").map((_, j) => GRID_ROWS.reduce((s, r) => s ^ Number(r[j]), 0));
  const rBad = rows.map((r, i) => ones(r) % 2 !== rp[i]);
  const cBad = cp.map((c, j) => rows.reduce((s, r) => s ^ Number(r[j]), 0) !== c);
  const changed = rows.some((r, i) => r !== GRID_ROWS[i]);
  return (
    <Fig title="Errors and parity checks" hint="Parity adds redundancy: one extra bit makes the number of 1s even (even parity) or odd (odd parity). Simple parity detects any ODD number of flipped bits; 2-D parity can also LOCATE (and so correct) a single-bit error.">
      <Seg value={m} onChange={setM} label="View" options={[{ v: "types", l: "Types of error" }, { v: "even", l: "Simple parity" }, { v: "2d", l: "2-D parity" }]} />
      {m === "types" && (
        <>
          <Seg value={et} onChange={setEt} label="Error type" options={[{ v: "single", l: "Single-bit" }, { v: "multi", l: "Multiple-bit" }, { v: "burst", l: "Burst" }]} />
          <div className="flex flex-col gap-1.5">
            <Bits bits={sent} label="Sent" />
            <Bits bits={recv} label="Received" mark={(i) => recv[i] !== sent[i]} tone="bad" />
          </div>
          <Note>{et === "single" ? "Single-bit error: only ONE bit of the data unit changes (0 → 1 or 1 → 0)." : et === "multi" ? "Multiple-bit error: two or more NON-consecutive bits change." : "Burst error: two or more bits in a row are corrupted. Burst length runs from the first corrupted bit to the last (here 5 bits); the bits in between need not all be wrong. Usually caused by impulse noise, and the most common type in data communication."}</Note>
        </>
      )}
      {m === "even" && (
        <>
          <div className="flex flex-col gap-1.5">
            <Bits bits="1100001" label="Data" />
            <Bits bits="11000011" label="Sent" mark={(i) => i === 7} />
          </div>
          <Note>Data 1100001 has three 1s (odd), so the even-parity bit is 1 → send 11000011 (four 1s). The receiver counts the 1s: even → accept; odd → reject. Two flipped bits keep the count even, so they go UNDETECTED.</Note>
        </>
      )}
      {m === "2d" && (
        <>
          <div className="inline-flex flex-col gap-1">
            {rows.map((r, i) => (
              <div key={i} className="flex items-center gap-1">
                <Bits bits={r} mark={(j) => r[j] !== GRID_ROWS[i]![j]} tone="bad" onFlip={(j) => setRows((rs) => rs.map((x, k) => (k === i ? flip(x, j) : x)))} />
                <span className={cn("grid size-7 place-items-center rounded-md border-2 font-mono text-sm font-extrabold", rBad[i] ? "border-danger bg-danger-subtle text-danger" : "border-(--ds-accent) bg-accent-subtle text-primary")}>{rp[i]}</span>
              </div>
            ))}
            <div className="flex items-center gap-1">
              {cp.map((c, j) => (
                <span key={j} className={cn("grid size-7 place-items-center rounded-md border-2 font-mono text-sm font-extrabold", cBad[j] ? "border-danger bg-danger-subtle text-danger" : "border-(--ds-accent) bg-accent-subtle text-primary")}>
                  {c}
                </span>
              ))}
              <span className="grid size-7 place-items-center rounded-md border-2 border-(--ds-accent) bg-accent-subtle font-mono text-sm font-extrabold text-primary">{rp.reduce((s, v) => s ^ v, 0)}</span>
            </div>
          </div>
          <Note>
            {!changed ? "Row parities (right) and column parities (bottom) are added. Sent: 11001111 10111011 01110010 01010011 01010101. Tap any data bit to corrupt it." : rBad.filter(Boolean).length === 1 && cBad.filter(Boolean).length === 1 ? `Error located: row ${rBad.indexOf(true) + 1}, column ${cBad.indexOf(true) + 1} → flip that bit back to correct it.` : rBad.some(Boolean) || cBad.some(Boolean) ? "Error detected (some row/column checks fail), but with several flips its position can’t always be pinned down." : "All checks pass even though bits changed: 4 errors on the corners of a rectangle go undetected."}
          </Note>
        </>
      )}
    </Fig>
  );
}

/* ================================================================== CRC */

function crcSteps(div: string, gen: string) {
  const d = div.split("");
  const out: { i: number; bits: string; lead: string }[] = [];
  for (let i = 0; i <= d.length - gen.length; i++) {
    const lead = d[i]!;
    if (lead === "1") for (let j = 0; j < gen.length; j++) d[i + j] = d[i + j] === gen[j] ? "0" : "1";
    out.push({ i, bits: d.join(""), lead });
  }
  return out;
}

export function Crc({ data = "100100", gen = "1101" }: { data?: string; gen?: string }) {
  const r = gen.length - 1;
  const rem = crcSteps(data + "0".repeat(r), gen).at(-1)!.bits.slice(-r);
  const cw = data + rem;
  const bad = flip(cw, 3);
  const [m, setM] = useState<"send" | "ok" | "err">("send");
  const div = m === "send" ? data + "0".repeat(r) : m === "ok" ? cw : bad;
  const st = crcSteps(div, gen);
  const [p, ref] = usePlayer(st.length + 1, { ms: 1300, start: "start" });
  const cur = p.i === 0 ? null : st[p.i - 1]!;
  const shown = cur ? cur.bits : div;
  const fin = st.at(-1)!.bits.slice(-r);
  return (
    <Fig title={`CRC: data ${data}, generator ${gen} (x³ + x² + 1)`} hint={`Sender appends n − 1 = ${r} zeros (n = generator bits), divides by the generator with modulo-2 (XOR) division and replaces the zeros with the ${r}-bit remainder. Receiver divides data + CRC by the same generator: remainder 0 → accept, else error.`}>
      <Seg
        value={m}
        onChange={(v) => {
          setM(v);
          p.go(0);
        }}
        label="Division"
        options={[
          { v: "send", l: "Sender" },
          { v: "ok", l: "Receiver: no error" },
          { v: "err", l: "Receiver: bit 4 flipped" },
        ]}
      />
      <div ref={ref}>
        <div className="overflow-x-auto">
          <div className="flex items-center gap-1">
            <span className="mr-1 min-w-16 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">Dividend</span>
            {shown.split("").map((b, k) => {
              const win = cur && k >= cur.i && k < cur.i + gen.length;
              const isRem = p.i === st.length && k >= shown.length - r;
              return (
                <span key={k} className={cn("grid size-7 place-items-center rounded-md border-2 font-mono text-sm font-extrabold transition-colors duration-300", isRem ? (fin.includes("1") && m !== "send" ? "border-danger bg-danger-subtle text-danger" : "border-success bg-success-subtle text-success") : win ? "border-(--ds-accent) bg-accent-subtle text-primary" : cur && k < cur.i + 1 ? "border-border text-secondary-fg opacity-40" : "border-border", m === "send" && k >= data.length && !isRem && "border-dashed")}>
                  {b}
                </span>
              );
            })}
          </div>
          {cur && (
            <div className="mt-1 flex items-center gap-1">
              <span className="mr-1 min-w-16 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">XOR with</span>
              {Array.from({ length: cur.i }, (_, k) => (
                <span key={k} className="size-7" />
              ))}
              {(cur.lead === "1" ? gen : "0".repeat(gen.length)).split("").map((b, k) => (
                <span key={k} className="grid size-7 place-items-center rounded-md border-2 border-(--ds-hue-orange) font-mono text-sm font-extrabold text-(--ds-hue-orange)">
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>
        <Controls p={p}>
          {p.i === 0 ? (
            m === "send" ? (
              <>
                Append {r} zeros: {data} → <strong className="font-extrabold">{data + "0".repeat(r)}</strong>. Now divide by {gen}.
              </>
            ) : (
              <>
                Receiver divides the received {div} by {gen}.
              </>
            )
          ) : p.i < st.length ? (
            <>
              Position {cur!.i + 1}: leading bit is {cur!.lead} → XOR with {cur!.lead === "1" ? gen : "0000"}.
            </>
          ) : m === "send" ? (
            <>
              Remainder = <strong className="font-extrabold">{rem}</strong> = CRC. Transmit data + CRC = <strong className="font-extrabold">{cw}</strong>.
            </>
          ) : fin.includes("1") ? (
            <>
              Remainder = <strong className="font-extrabold text-danger">{fin}</strong> ≠ 000 → error detected, frame rejected.
            </>
          ) : (
            <>
              Remainder = <strong className="font-extrabold text-success">{fin}</strong> → no error, data accepted.
            </>
          )}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Checksum */

const add1s = (a: number, b: number, bits = 8) => {
  const s = a + b;
  const max = 1 << bits;
  return { raw: s, carry: s >= max, out: s >= max ? (s & (max - 1)) + 1 : s };
};
const b8 = (n: number, w = 8) => n.toString(2).padStart(w, "0");

export function Checksum({ segs = ["10011001", "11100010", "00100101"] }: { segs?: string[] }) {
  const v = segs.map((s) => parseInt(s, 2));
  const rows: { l: string; d: string; bits: string; tone?: "good" | "bad" | "accent" }[] = [];
  let acc = v[0]!;
  rows.push({ l: "Segment 1", d: "Start with the first segment.", bits: b8(acc) });
  for (let k = 1; k < v.length; k++) {
    const r = add1s(acc, v[k]!);
    rows.push({ l: `+ Segment ${k + 1}`, d: `${b8(acc)} + ${segs[k]} = ${r.raw.toString(2)}${r.carry ? ` → carry 1 wraps round and is added: ${b8(r.raw & 255)} + 1 = ${b8(r.out)}` : " (no carry)"}.`, bits: b8(r.out) });
    acc = r.out;
  }
  const ck = ~acc & 255;
  rows.push({ l: "Checksum", d: `1’s complement of the sum ${b8(acc)} (flip every bit) = ${b8(ck)}. Send all segments + checksum.`, bits: b8(ck), tone: "accent" });
  let rc = v[0]!;
  for (const x of [...v.slice(1), ck]) rc = add1s(rc, x).out;
  rows.push({ l: "Receiver sum", d: `Receiver adds all segments AND the checksum (1’s complement sum) = ${b8(rc)}.`, bits: b8(rc) });
  rows.push({ l: "Complement", d: `Complement = ${b8(~rc & 255)} → all 0s, so the data is ACCEPTED (no error).`, bits: b8(~rc & 255), tone: "good" });
  const [p, ref] = usePlayer(rows.length, { ms: 1600, start: "start" });
  return (
    <Fig title="Checksum: 1’s-complement sum of 8-bit segments" hint="Sender: add the k-bit segments with 1’s-complement arithmetic (wrap any carry back into the sum), complement the result → checksum. Receiver: add everything including the checksum and complement: all 0s → accept, otherwise reject.">
      <div ref={ref}>
        <div className="flex flex-col gap-1">
          {rows.map((r, k) => (
            <div key={k} className={cn("flex items-center gap-2 transition-opacity duration-300", k > p.i && "opacity-20")}>
              <span className="w-28 shrink-0 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">{r.l}</span>
              <Bits bits={r.bits} mark={() => k === p.i || !!r.tone} tone={r.tone === "good" ? "good" : "accent"} />
            </div>
          ))}
        </div>
        <Controls p={p}>{rows[p.i]!.d}</Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Hamming code */

const POS = [1, 2, 3, 4, 5, 6, 7];
const isP = (i: number) => (i & (i - 1)) === 0;

export function HammingCode() {
  const data = "1011";
  const c = Array(8).fill(0) as number[];
  [3, 5, 6, 7].forEach((pos, k) => (c[pos] = Number(data[k])));
  c[1] = c[3]! ^ c[5]! ^ c[7]!;
  c[2] = c[3]! ^ c[6]! ^ c[7]!;
  c[4] = c[5]! ^ c[6]! ^ c[7]!;
  const code = POS.map((i) => c[i]).join("");
  const [rx, setRx] = useState(flip(code, 5));
  const r = [0, ...rx.split("").map(Number)];
  const s1 = r[1]! ^ r[3]! ^ r[5]! ^ r[7]!;
  const s2 = r[2]! ^ r[3]! ^ r[6]! ^ r[7]!;
  const s4 = r[4]! ^ r[5]! ^ r[6]! ^ r[7]!;
  const syn = s4 * 4 + s2 * 2 + s1;
  return (
    <Fig title="Hamming (7, 4) code for data 1011 (even parity)" hint="Parity bits sit at positions 1, 2, 4 (powers of 2). p1 checks 1,3,5,7 · p2 checks 2,3,6,7 · p4 checks 4,5,6,7. The receiver recomputes the checks; the syndrome c4 c2 c1 read as a binary number is the POSITION of the wrong bit. Tap a received bit to flip it.">
      <MiniTable
        head={["Position", ...POS.map(String)]}
        rows={[
          ["Bit", ...POS.map((i) => (isP(i) ? `p${i}` : `d${i}`))],
          ["Sent", ...POS.map((i) => c[i]!)],
          ["p1 (1,3,5,7)", ...POS.map((i) => ([1, 3, 5, 7].includes(i) ? "✓" : ""))],
          ["p2 (2,3,6,7)", ...POS.map((i) => ([2, 3, 6, 7].includes(i) ? "✓" : ""))],
          ["p4 (4,5,6,7)", ...POS.map((i) => ([4, 5, 6, 7].includes(i) ? "✓" : ""))],
        ]}
      />
      <div className="mt-3 flex flex-col gap-1.5">
        <Bits bits={code} label="Sent" mark={(i) => isP(i + 1)} />
        <Bits bits={rx} label="Received" mark={(i) => rx[i] !== code[i]} tone="bad" onFlip={(i) => setRx((s) => flip(s, i))} />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        <Stat label="c1" value={s1} sub="1,3,5,7" />
        <Stat label="c2" value={s2} sub="2,3,6,7" />
        <Stat label="c4" value={s4} sub="4,5,6,7" />
        <Stat label="Syndrome" value={`${s4}${s2}${s1} = ${syn}`} tone={syn ? "bad" : "good"} />
      </div>
      <Note>{syn === 0 ? "Syndrome 000: no error, accept." : `Syndrome ${s4}${s2}${s1} = ${syn} → bit ${syn} is wrong; flip it: ${flip(rx, syn - 1)}${flip(rx, syn - 1) === code ? " = the codeword sent ✓" : " (more than one error: Hamming (7,4) corrects only one)"}.`}</Note>
    </Fig>
  );
}

/* ================================================================== Block, cyclic and convolutional codes */

const CODEBOOK: [string, string][] = [
  ["00", "00000"],
  ["01", "01011"],
  ["10", "10101"],
  ["11", "11110"],
];
function crcRem(div: string, gen: string) {
  return crcSteps(div, gen).at(-1)!.bits.slice(-(gen.length - 1));
}
const CONV_IN = [1, 0, 1, 1, 0, 0];
const CONV = (() => {
  let s1 = 0;
  let s2 = 0;
  return CONV_IN.map((u) => {
    const o = `${u ^ s1 ^ s2}${u ^ s2}`;
    const st = { u, s1, s2, o };
    s2 = s1;
    s1 = u;
    return st;
  });
})();

export function FecCodes() {
  const [m, setM] = useState<"block" | "cyclic" | "conv">("block");
  const [rot, setRot] = useState(0);
  const [p, ref] = usePlayer(CONV.length, { ms: 1300, start: "start" });
  const base = "1011000";
  const cw = base.slice(base.length - rot) + base.slice(0, base.length - rot);
  return (
    <Fig title="Forward error-correction codes" hint="Block codes: k data bits → n-bit codeword (n = k + r), code rate k/n. Cyclic codes: block codes where every cyclic shift of a codeword is also a codeword (CRC is built on them). Convolutional codes: output depends on the current AND previous bits held in a shift register; decoded with the Viterbi algorithm.">
      <Seg value={m} onChange={setM} label="Code" options={[{ v: "block", l: "Linear block" }, { v: "cyclic", l: "Cyclic" }, { v: "conv", l: "Convolutional" }]} />
      {m === "block" && (
        <>
          <MiniTable head={["Dataword (k = 2)", "Codeword (n = 5)"]} rows={CODEBOOK} />
          <div className="mt-2 flex flex-col gap-1.5">
            <Bits bits="01011" label="c₁" />
            <Bits bits="10101" label="c₂" />
            <Bits bits="11110" label="c₁ ⊕ c₂" mark={() => true} tone="good" />
          </div>
          <Note>Linear: XOR of any two codewords is another codeword (01011 ⊕ 10101 = 11110 ✓). d_min = smallest weight of a non-zero codeword = 3 → detects 2 errors, corrects 1. Hamming (7,4) is also a linear block code.</Note>
        </>
      )}
      {m === "cyclic" && (
        <>
          <Bits bits={cw} label={`Shift ${rot}`} mark={() => true} />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setRot((r) => (r + 1) % 7)} className="ledge rounded-lg bg-primary px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-primary-foreground [--ledge:var(--ds-accent-ledge)]">
              Rotate right
            </button>
            <span className="text-sm font-bold tabular-nums">
              {cw} ÷ 1011 → remainder <strong className="text-success">{crcRem(cw, "1011")}</strong> → still a codeword
            </span>
          </div>
          <Note>C(7,4) cyclic code with generator g(x) = x³ + x + 1 (1011): dataword 1011 → codeword 1011000. Every rotation leaves remainder 000, so it is also a codeword. Cyclic codes are encoded and checked with simple shift-register circuits.</Note>
        </>
      )}
      {m === "conv" && (
        <div ref={ref}>
          <svg viewBox="0 0 520 150" className="w-full" role="img" aria-label="Rate one-half convolutional encoder with two memory cells">
            <ArrowDefs id="cv-a" />
            {[
              { x: 60, l: "u", v: CONV[p.i]!.u },
              { x: 200, l: "s1", v: CONV[p.i]!.s1 },
              { x: 320, l: "s2", v: CONV[p.i]!.s2 },
            ].map((b, k) => (
              <g key={b.l}>
                <rect x={b.x - 26} y={58} width={52} height={36} rx={6} fill={k === 0 ? ACC : "var(--ds-bg-muted)"} stroke={AX} strokeWidth={2} />
                <text x={b.x} y={81} textAnchor="middle" {...T} fontSize={14} fill={k === 0 ? "white" : "currentColor"}>
                  {b.v}
                </text>
                <text x={b.x} y={108} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
                  {k === 0 ? "input" : `memory ${b.l}`}
                </text>
              </g>
            ))}
            <line x1={86} x2={172} y1={76} y2={76} stroke={AX} strokeWidth={2} markerEnd="url(#cv-a)" />
            <line x1={226} x2={292} y1={76} y2={76} stroke={AX} strokeWidth={2} markerEnd="url(#cv-a)" />
            <circle cx={440} cy={30} r={14} fill="var(--ds-hue-blue)" />
            <text x={440} y={34} textAnchor="middle" {...T} fill="white">
              ⊕
            </text>
            <circle cx={440} cy={124} r={14} fill="var(--ds-hue-orange)" />
            <text x={440} y={128} textAnchor="middle" {...T} fill="white">
              ⊕
            </text>
            {[60, 200, 320].map((x) => (
              <line key={x} x1={x} y1={58} x2={428} y2={36} stroke="var(--ds-hue-blue)" strokeWidth={1.5} strokeDasharray="4 3" />
            ))}
            {[60, 320].map((x) => (
              <line key={x} x1={x} y1={94} x2={428} y2={118} stroke="var(--ds-hue-orange)" strokeWidth={1.5} strokeDasharray="4 3" />
            ))}
            <text x={462} y={34} {...T} fill="var(--ds-hue-blue)">
              o₁ = {CONV[p.i]!.o[0]}
            </text>
            <text x={462} y={128} {...T} fill="var(--ds-hue-orange)">
              o₂ = {CONV[p.i]!.o[1]}
            </text>
          </svg>
          <p className="text-sm font-bold tabular-nums">
            Output so far:{" "}
            {CONV.slice(0, p.i + 1)
              .map((s) => s.o)
              .join(" ")}
          </p>
          <Controls p={p}>
            Input bit {p.i + 1} = {CONV[p.i]!.u}
            {p.i >= 4 ? " (flush 0)" : ""}: o₁ = u ⊕ s1 ⊕ s2 = {CONV[p.i]!.o[0]}, o₂ = u ⊕ s2 = {CONV[p.i]!.o[1]} → {CONV[p.i]!.o}. Rate 1/2: two output bits per input bit. Input 1011 (+00) → 11 10 00 01 01 11.
          </Controls>
        </div>
      )}
    </Fig>
  );
}

/* ================================================================== ARQ: stop-and-wait, Go-Back-N, Selective Repeat */

type Ev = { dir: "S" | "R"; t0: number; t1: number; l: string; kind?: "lost" | "drop" | "buf" | "timeout" };
const ARQ: Record<"sw" | "gbn" | "sr", { title: string; ev: Ev[]; note: string }> = {
  sw: {
    title: "Stop-and-Wait ARQ",
    ev: [
      { dir: "S", t0: 0, t1: 1, l: "F0" },
      { dir: "R", t0: 1, t1: 2, l: "ACK1" },
      { dir: "S", t0: 2, t1: 3, l: "F1", kind: "lost" },
      { dir: "S", t0: 5, t1: 6, l: "F1", kind: "timeout" },
      { dir: "R", t0: 6, t1: 7, l: "ACK0" },
      { dir: "S", t0: 7, t1: 8, l: "F0" },
      { dir: "R", t0: 8, t1: 9, l: "ACK1" },
    ],
    note: "Send ONE frame, then wait for its ACK before the next. A lost frame (or ACK) is resent when the timer expires. Sequence numbers alternate 0, 1. Simple, but the link is idle while waiting: efficiency U = 1 / (1 + 2a), a = propagation time / transmission time.",
  },
  gbn: {
    title: "Go-Back-N ARQ (window 4)",
    ev: [
      { dir: "S", t0: 0, t1: 1.5, l: "F0" },
      { dir: "S", t0: 0.5, t1: 2, l: "F1" },
      { dir: "S", t0: 1, t1: 2.5, l: "F2", kind: "lost" },
      { dir: "R", t0: 1.5, t1: 3, l: "ACK1" },
      { dir: "S", t0: 1.5, t1: 3, l: "F3", kind: "drop" },
      { dir: "R", t0: 2, t1: 3.5, l: "ACK2" },
      { dir: "S", t0: 3, t1: 4.5, l: "F4", kind: "drop" },
      { dir: "S", t0: 3.5, t1: 5, l: "F5", kind: "drop" },
      { dir: "S", t0: 5.5, t1: 7, l: "F2", kind: "timeout" },
      { dir: "S", t0: 6, t1: 7.5, l: "F3" },
      { dir: "S", t0: 6.5, t1: 8, l: "F4" },
      { dir: "S", t0: 7, t1: 8.5, l: "F5" },
    ],
    note: "Sender keeps up to N = 2ᵐ − 1 unacknowledged frames in flight. The receiver accepts frames only IN ORDER and discards everything after a missing one, so when F2’s timer expires the sender GOES BACK and resends F2, F3, F4, F5. Simple receiver, but wastes bandwidth on noisy links.",
  },
  sr: {
    title: "Selective Repeat ARQ (window 4)",
    ev: [
      { dir: "S", t0: 0, t1: 1.5, l: "F0" },
      { dir: "S", t0: 0.5, t1: 2, l: "F1" },
      { dir: "S", t0: 1, t1: 2.5, l: "F2", kind: "lost" },
      { dir: "R", t0: 1.5, t1: 3, l: "ACK1" },
      { dir: "S", t0: 1.5, t1: 3, l: "F3", kind: "buf" },
      { dir: "R", t0: 2, t1: 3.5, l: "ACK2" },
      { dir: "R", t0: 3, t1: 4.5, l: "NAK2" },
      { dir: "S", t0: 3, t1: 4.5, l: "F4", kind: "buf" },
      { dir: "S", t0: 3.5, t1: 5, l: "F5", kind: "buf" },
      { dir: "S", t0: 4.5, t1: 6, l: "F2" },
      { dir: "R", t0: 6, t1: 7.5, l: "ACK6" },
    ],
    note: "The receiver BUFFERS out-of-order frames (F3, F4, F5) and sends a NAK for the missing one; the sender resends ONLY F2. Window ≤ 2ᵐ⁻¹. Best bandwidth use, but needs buffers and sorting at the receiver.",
  },
};

export function Arq() {
  const [m, setM] = useState<"sw" | "gbn" | "sr">("gbn");
  const a = ARQ[m];
  const [p, ref] = usePlayer(a.ev.length, { ms: 900, start: "start" });
  const tmax = Math.max(...a.ev.map((e) => e.t1)) + 0.4;
  const ty = lin(0, tmax, 34, 300);
  const SX = 110;
  const RX = 410;
  return (
    <Fig title={a.title} hint="Flow control stops a fast sender from swamping a slow receiver; ARQ (automatic repeat request) resends lost or damaged frames. Time runs downwards; slanted arrows = frames and ACKs in flight.">
      <Seg
        value={m}
        onChange={(v) => {
          setM(v);
          p.go(0);
        }}
        label="Protocol"
        options={[
          { v: "sw", l: "Stop-and-Wait" },
          { v: "gbn", l: "Go-Back-N" },
          { v: "sr", l: "Selective Repeat" },
        ]}
      />
      <div ref={ref}>
        <svg viewBox="0 0 520 310" className="w-full" role="img" aria-label={`${a.title} time-space diagram`}>
          <ArrowDefs id="arq-f" color={ACC} />
          <ArrowDefs id="arq-a" color="var(--ds-hue-green)" />
          <ArrowDefs id="arq-n" color="var(--ds-hue-red)" />
          <text x={SX} y={16} textAnchor="middle" {...T} fontSize={12}>
            Sender
          </text>
          <text x={RX} y={16} textAnchor="middle" {...T} fontSize={12}>
            Receiver
          </text>
          <line x1={SX} x2={SX} y1={24} y2={304} stroke={AX} strokeWidth={3} />
          <line x1={RX} x2={RX} y1={24} y2={304} stroke={AX} strokeWidth={3} />
          {a.ev.map((e, k) => {
            if (k > p.i) return null;
            const fromX = e.dir === "S" ? SX : RX;
            const toX = e.dir === "S" ? RX : SX;
            const lost = e.kind === "lost";
            const endX = lost ? (fromX + toX) / 2 : toX;
            const endT = lost ? (e.t0 + e.t1) / 2 : e.t1;
            const isNak = e.l.startsWith("NAK");
            const col = e.dir === "R" ? (isNak ? "var(--ds-hue-red)" : "var(--ds-hue-green)") : ACC;
            const f = lost ? 0.45 : 0.2;
            const mid = { x: fromX + (endX - fromX) * f, y: ty(e.t0) + (ty(endT) - ty(e.t0)) * f };
            return (
              <g key={k}>
                <line x1={fromX} y1={ty(e.t0)} x2={endX} y2={ty(endT)} stroke={col} strokeWidth={2.5} markerEnd={lost ? undefined : `url(#arq-${e.dir === "R" ? (isNak ? "n" : "a") : "f"})`} />
                <text x={mid.x} y={mid.y - 5} textAnchor="middle" {...T} fill={col}>
                  {e.l}
                </text>
                {lost && (
                  <text x={endX} y={ty(endT) + 5} textAnchor="middle" fontSize={16} fontWeight={900} fill="var(--ds-hue-red)">
                    ✗
                  </text>
                )}
                {e.kind === "drop" && (
                  <text x={RX + 8} y={ty(e.t1) + 4} {...T} fill="var(--ds-hue-red)">
                    discarded
                  </text>
                )}
                {e.kind === "buf" && (
                  <text x={RX + 8} y={ty(e.t1) + 4} {...T} fill="var(--ds-hue-orange)">
                    buffered
                  </text>
                )}
                {e.kind === "timeout" && (
                  <text x={SX - 8} y={ty(e.t0) + 4} textAnchor="end" {...T} fill="var(--ds-hue-red)">
                    timeout →
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <Controls p={p}>{a.note}</Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== HDLC */

type Hf = "I" | "S" | "U";
const HCTRL: Record<Hf, { bits: { l: string; w: number; c: string }[]; d: string }> = {
  I: { bits: [{ l: "0", w: 1, c: "var(--ds-hue-blue)" }, { l: "N(S)", w: 3, c: "var(--ds-hue-green)" }, { l: "P/F", w: 1, c: "var(--ds-hue-purple)" }, { l: "N(R)", w: 3, c: "var(--ds-hue-orange)" }], d: "I-frame (Information): carries user data. N(S) = its own sequence number, N(R) = next frame expected (a piggybacked ACK)." },
  S: { bits: [{ l: "1", w: 1, c: "var(--ds-hue-blue)" }, { l: "0", w: 1, c: "var(--ds-hue-blue)" }, { l: "Code", w: 2, c: "var(--ds-hue-red)" }, { l: "P/F", w: 1, c: "var(--ds-hue-purple)" }, { l: "N(R)", w: 3, c: "var(--ds-hue-orange)" }], d: "S-frame (Supervisory): flow and error control only, no data. Codes: RR (receive ready = ACK), RNR (receive not ready), REJ (go-back-N), SREJ (selective reject)." },
  U: { bits: [{ l: "1", w: 1, c: "var(--ds-hue-blue)" }, { l: "1", w: 1, c: "var(--ds-hue-blue)" }, { l: "Code", w: 2, c: "var(--ds-hue-red)" }, { l: "P/F", w: 1, c: "var(--ds-hue-purple)" }, { l: "Code", w: 3, c: "var(--ds-hue-red)" }], d: "U-frame (Unnumbered): link management: set up the mode (SNRM, SABM), disconnect (DISC), acknowledge (UA), report errors (FRMR)." },
};

export function Hdlc() {
  const [f, setF] = useState<Hf>("I");
  const frame = [
    { l: "Flag 01111110", w: 2, c: "var(--ds-hue-purple)" },
    { l: "Address", w: 1.5, c: "var(--ds-hue-blue)" },
    { l: "Control", w: 1.5, c: "var(--ds-hue-red)" },
    { l: f === "S" ? "(no information)" : f === "U" ? "Mgmt info (optional)" : "Information (user data)", w: 4, c: f === "S" ? "var(--ds-border-strong)" : "var(--ds-hue-green)" },
    { l: "FCS (CRC-16/32)", w: 2, c: "var(--ds-hue-orange)" },
    { l: "Flag", w: 1.2, c: "var(--ds-hue-purple)" },
  ];
  return (
    <Fig title="HDLC frame and its three frame types" hint="HDLC (High-level Data Link Control) is a bit-oriented data-link protocol. Bit stuffing: after five 1s in a row the sender inserts a 0, so data never looks like the flag 01111110 (e.g. 0111111 → 01111101).">
      <div className="flex overflow-hidden rounded-lg border-2 border-border">
        {frame.map((x) => (
          <div key={x.l} className="flex min-h-12 items-center justify-center border-r border-white/40 px-1 text-center text-[10px] font-extrabold leading-tight text-white" style={{ width: `${(x.w / 12.2) * 100}%`, background: x.c }}>
            {x.l}
          </div>
        ))}
      </div>
      <Seg className="mt-3" value={f} onChange={setF} label="Frame type" options={[{ v: "I", l: "I-frame" }, { v: "S", l: "S-frame" }, { v: "U", l: "U-frame" }]} />
      <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">Control field (8 bits)</p>
      <div className="flex overflow-hidden rounded-lg border-2 border-border">
        {HCTRL[f].bits.map((x, k) => (
          <div key={k} className="flex h-9 items-center justify-center border-r border-white/40 text-xs font-extrabold text-white" style={{ width: `${(x.w / 8) * 100}%`, background: x.c }}>
            {x.l}
          </div>
        ))}
      </div>
      <Note>{HCTRL[f].d}</Note>
    </Fig>
  );
}
