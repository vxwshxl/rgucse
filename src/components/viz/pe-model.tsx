"use client";

// Prompt Engineering visuals, model side: kinds of AI, generative vs traditional AI, RNN vs Transformer,
// the Transformer block diagram, self-attention, tokens, and the sampling knobs (temperature, top-p).
// Probabilities are computed live with softmax from the logits below; attention scores are illustrative.
import { ChevronRight, Dices } from "lucide-react";
import { useRef, useState } from "react";
import { ACC, AX, GRID, Note, Stat, T } from "./dc-kit";
import { Box, Controls, Fig, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ================================================================== Shared */

const softmax = (xs: number[], t = 1) => {
  const m = Math.max(...xs);
  const e = xs.map((x) => Math.exp((x - m) / t));
  const z = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / z);
};
const pct = (v: number) => (v > 0 && v < 0.001 ? "<0.1%" : `${(v * 100).toFixed(v < 0.1 ? 1 : 0)}%`);

/** A custom slider (pointer + keyboard), so no native range input. */
export function Range({ label, value, min, max, step, onChange, show }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; show: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const dec = (String(step).split(".")[1] ?? "").length;
  const set = (v: number) => onChange(Number(Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min)).toFixed(dec)));
  const fromX = (x: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) set(min + ((x - r.left) / r.width) * (max - min));
  };
  const f = (value - min) / (max - min);
  return (
    <div className="print-hide flex items-center gap-3">
      <span className="w-24 shrink-0 text-xs font-extrabold">{label}</span>
      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={show}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          fromX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) fromX(e.clientX);
        }}
        onKeyDown={(e) => {
          const k = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key];
          if (k) {
            e.preventDefault();
            set(value + k);
          } else if (e.key === "Home") set(min);
          else if (e.key === "End") set(max);
        }}
        className="relative h-8 flex-1 cursor-pointer touch-none select-none rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-(--ds-accent)"
      >
        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-muted" />
        <div className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-primary" style={{ width: `${f * 100}%` }} />
        <div className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-(--ds-accent) bg-elevated shadow-sm" style={{ left: `${f * 100}%` }} />
      </div>
      <span className="w-20 shrink-0 text-right text-xs font-extrabold tabular-nums">{show}</span>
    </div>
  );
}

/** A probability bar row. */
function Bar({ label, p, max, off, ghost, color = ACC, right }: { label: string; p: number; max: number; off?: boolean; ghost?: number; color?: string; right?: string }) {
  return (
    <div className={cn("grid grid-cols-[88px_1fr_56px] items-center gap-2 text-xs transition-opacity duration-300", off && "opacity-40")}>
      <span className={cn("truncate text-right font-mono font-extrabold", off && "line-through")}>{label}</span>
      <div className="relative h-5 rounded-md bg-muted">
        {ghost !== undefined && <div className="absolute inset-y-0 left-0 rounded-md border-2 border-dashed border-border-strong" style={{ width: `${(ghost / max) * 100}%` }} />}
        <div className="absolute inset-y-0 left-0 rounded-md transition-[width] duration-300" style={{ width: `${(p / max) * 100}%`, background: off ? "var(--ds-border-strong)" : color }} />
      </div>
      <span className="text-right font-extrabold tabular-nums">{right ?? pct(p)}</span>
    </div>
  );
}

/* ================================================================== Kinds of AI */

const AI_KINDS = {
  ani: { l: "Narrow AI (ANI)", st: "Exists today", d: "Very good at one task, often better than humans, but useless outside it: a chess engine cannot recognise a face.", eg: "Face unlock, spam filter, Netflix recommendations, Google Maps routes, voice assistants, ChatGPT-style chatbots (still narrow: no general understanding)." },
  agi: { l: "General AI (AGI)", st: "Hypothetical", d: "Would match a human across almost every intellectual task: learn any new skill, reason, plan, transfer knowledge between areas.", eg: "None yet. The goal of many research labs; a system that could do a doctor's, a teacher's and a coder's job equally well." },
  asi: { l: "Super AI (ASI)", st: "Hypothetical", d: "Would exceed the best humans in essentially every domain: science, creativity, social skills.", eg: "Only in theory and fiction; raises the biggest safety and control questions." },
} as const;
type AiKind = keyof typeof AI_KINDS;

export function AiTypes() {
  const [k, setK] = useState<AiKind>("ani");
  const W = 520;
  const H = 190;
  const x0 = 50;
  const y1 = H - 28;
  const human = 92;
  const sx = (v: number) => x0 + v * (W - x0 - 16);
  const spikes = [
    { c: 0.08, l: "chess" },
    { c: 0.3, l: "face ID" },
    { c: 0.52, l: "spam" },
    { c: 0.74, l: "translate" },
  ];
  return (
    <Fig title="Narrow vs general vs super AI" hint="Goals of AI: make machines that learn from data, reason, solve problems, understand language and perception, and act on their own. Every AI in use today is narrow AI.">
      <Seg value={k} onChange={setK} label="Kind of AI" options={(Object.keys(AI_KINDS) as AiKind[]).map((v) => ({ v, l: AI_KINDS[v].l }))} />
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${AI_KINDS[k].l}: ability compared with a human across tasks`}>
        <line x1={x0} y1={y1} x2={W - 12} y2={y1} stroke={AX} strokeWidth={2} />
        <line x1={x0} y1={12} x2={x0} y2={y1} stroke={AX} strokeWidth={2} />
        <text x={W - 12} y={H - 10} textAnchor="end" {...T} className="text-secondary-fg">
          range of tasks →
        </text>
        <text x={18} y={(12 + y1) / 2} textAnchor="middle" transform={`rotate(-90 18 ${(12 + y1) / 2})`} {...T} className="text-secondary-fg">
          ability →
        </text>
        {k === "ani" &&
          spikes.map((s) => (
            <g key={s.l}>
              <rect x={sx(s.c)} y={40} width={44} height={y1 - 40} rx={4} fill={ACC} opacity={0.85} />
              <text x={sx(s.c) + 22} y={34} textAnchor="middle" {...T}>
                {s.l}
              </text>
            </g>
          ))}
        {k === "agi" && <rect x={sx(0.02)} y={human} width={sx(0.98) - sx(0.02)} height={y1 - human} rx={6} fill={ACC} opacity={0.75} />}
        {k === "asi" && <rect x={sx(0.02)} y={26} width={sx(0.98) - sx(0.02)} height={y1 - 26} rx={6} fill="var(--ds-hue-purple)" opacity={0.75} />}
        <line x1={x0} x2={W - 12} y1={human} y2={human} stroke="var(--ds-hue-orange)" strokeWidth={2.5} strokeDasharray="7 5" />
        <text x={W - 14} y={human - 6} textAnchor="end" {...T} fill="var(--ds-hue-orange)">
          human level
        </text>
      </svg>
      <div className="mt-2 grid gap-2 sm:grid-cols-[auto_1fr]">
        <Stat label="Status" value={AI_KINDS[k].st} tone={k === "ani" ? "good" : "accent"} />
        <Note>
          <strong className="font-extrabold">{AI_KINDS[k].l}:</strong> {AI_KINDS[k].d} <em>Examples:</em> {AI_KINDS[k].eg}
        </Note>
      </div>
    </Fig>
  );
}

/* ================================================================== Generative vs traditional AI */

const REVIEW = "Battery dies in 2 hours, but the screen is lovely.";
const GEN_TASKS = [
  { l: "Write a reply", out: "Hi! Thanks for the kind words about the screen. We're sorry the battery isn't lasting. Please update to the latest software and, if it still drains in 2 hours, we'll replace it free under warranty." },
  { l: "Summarise", out: "Customer likes the display but is unhappy with very short battery life (about 2 hours)." },
  { l: "Translate (Hindi)", out: "बैटरी 2 घंटे में खत्म हो जाती है, लेकिन स्क्रीन बहुत अच्छी है।" },
  { l: "Make an image prompt", out: "A smartphone with a glowing, vivid screen and an almost-empty red battery icon, flat illustration, soft light." },
];

export function GenVsTrad() {
  const [m, setM] = useState<"trad" | "gen">("trad");
  const [task, setTask] = useState(0);
  const probs = [
    { l: "Negative", p: 0.62 },
    { l: "Positive", p: 0.3 },
    { l: "Neutral", p: 0.08 },
  ];
  return (
    <Fig title="Same input, two kinds of AI" hint="Traditional (discriminative) AI learns the boundary between classes and outputs a label or a number. Generative AI learns the data distribution itself, so it can produce new text, images, audio or code, and one model handles many tasks.">
      <Seg value={m} onChange={setM} label="Kind of AI" options={[{ v: "trad", l: "Traditional AI" }, { v: "gen", l: "Generative AI" }]} />
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <Box>Input: “{REVIEW}”</Box>
        <ChevronRight className="size-4 text-primary" aria-hidden />
        <Box on color={m === "trad" ? "var(--ds-hue-blue)" : "var(--ds-hue-pink)"}>{m === "trad" ? "Sentiment classifier (one task)" : "LLM (many tasks)"}</Box>
        <ChevronRight className="size-4 text-primary" aria-hidden />
        <Box>{m === "trad" ? "Output: a label + score" : "Output: new content"}</Box>
      </div>
      <div className="mt-3 rounded-lg bg-subtle p-3">
        {m === "trad" ? (
          <div className="flex flex-col gap-1.5">
            {probs.map((x, i) => (
              <Bar key={x.l} label={x.l} p={x.p} max={1} color={i ? "var(--ds-border-strong)" : "var(--ds-hue-blue)"} />
            ))}
            <p className="mt-1 text-xs font-bold text-secondary-fg">Ask it to write a reply or a summary and it can&apos;t: its only possible outputs are these three labels.</p>
          </div>
        ) : (
          <div>
            <div role="radiogroup" aria-label="Task" className="mb-2 flex flex-wrap gap-1.5">
              {GEN_TASKS.map((t, i) => (
                <button key={t.l} type="button" role="radio" aria-checked={task === i} onClick={() => setTask(i)} className={cn("h-8 rounded-full border-2 border-border px-3 text-xs font-extrabold", task === i && "border-(--ds-accent) bg-accent-subtle text-primary")}>
                  {t.l}
                </button>
              ))}
            </div>
            <p className="rounded-lg border-l-4 border-(--ds-hue-pink) bg-elevated px-3 py-2 text-sm leading-relaxed">{GEN_TASKS[task]!.out}</p>
          </div>
        )}
      </div>
      <Note>{m === "trad" ? "Traditional AI predicts or classifies: spam / not spam, fraud score, house price. Narrow, task-specific, output is a label or a number." : "Generative AI creates: the same model writes, summarises, translates and drafts prompts for images, because it learned the patterns of language itself."}</Note>
    </Fig>
  );
}

/* ================================================================== RNN vs Transformer */

const SENT = ["The", "cat", "that", "chased", "the", "mouse", "was", "hungry"];

export function SeqVsParallel() {
  const [m, setM] = useState<"rnn" | "tf">("rnn");
  const [p, ref] = usePlayer(SENT.length, { ms: 900, start: "start" });
  const W = 520;
  const gap = (W - 40) / SENT.length;
  const xs = SENT.map((_, k) => 20 + gap * k + gap / 2);
  const done = m === "tf" ? SENT.length - 1 : p.i;
  const memory = m === "tf" ? 1 : Math.pow(0.82, Math.max(0, p.i - 1));
  const was = 6;
  return (
    <Fig title="RNN reads one word at a time; a Transformer reads all at once" hint="RNN/LSTM: step t needs the hidden state from step t − 1, so it cannot be parallelised and early words fade. Transformer: every word looks at every other word directly through self-attention, in one parallel step, which is what made training on huge data on GPUs possible.">
      <Seg value={m} onChange={setM} label="Model" options={[{ v: "rnn", l: "RNN / LSTM (sequential)" }, { v: "tf", l: "Transformer (parallel)" }]} />
      <div ref={ref}>
        <svg viewBox={m === "rnn" ? `0 86 ${W} 64` : `0 0 ${W} 130`} className="w-full" role="img" aria-label={m === "rnn" ? `RNN has read ${p.i + 1} of ${SENT.length} words` : "Transformer reads all words at once"}>
          {m === "tf" &&
            SENT.map((_, k) =>
              k === was ? null : (
                <path key={k} d={`M${xs[was]} 92 Q${(xs[was]! + xs[k]!) / 2} ${20 - (k === 1 ? 10 : 0)} ${xs[k]} 92`} fill="none" stroke={k === 1 ? "var(--ds-hue-pink)" : AX} strokeWidth={k === 1 ? 4 : 1.2} opacity={k === 1 ? 1 : 0.6} />
              ),
            )}
          {m === "rnn" &&
            SENT.map((_, k) =>
              k < SENT.length - 1 ? <line key={k} x1={xs[k]! + 20} x2={xs[k + 1]! - 20} y1={110} y2={110} stroke={k < done ? ACC : GRID} strokeWidth={3} /> : null,
            )}
          {SENT.map((w, k) => {
            const on = k <= done;
            return (
              <g key={w + k}>
                <rect x={xs[k]! - 26} y={96} width={52} height={28} rx={7} fill={on && m === "rnn" && k === done ? ACC : "transparent"} stroke={on ? ACC : GRID} strokeWidth={2} />
                <text x={xs[k]} y={115} textAnchor="middle" {...T} fontSize={11} fill={m === "rnn" && k === done ? "white" : "currentColor"} opacity={on ? 1 : 0.4}>
                  {w}
                </text>
                {m === "rnn" && on && (
                  <text x={xs[k]} y={142} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
                    h{k + 1}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="mt-1 grid grid-cols-3 gap-2">
          <Stat label="Sequential steps" value={m === "rnn" ? `${p.i + 1} / ${SENT.length}` : "1"} tone={m === "rnn" ? "bad" : "good"} />
          <Stat label="“was” ↔ “cat”" value={m === "rnn" ? "5 steps apart" : "1 direct hop"} tone={m === "rnn" ? "bad" : "good"} />
          <Stat label="“cat” still in memory" value={`${Math.round(memory * 100)}%`} tone={memory > 0.6 ? "good" : "bad"} />
        </div>
        {m === "rnn" ? (
          <Controls p={p}>
            Step {p.i + 1}: the RNN reads “{SENT[p.i]}” and updates its hidden state h{p.i + 1} from h{p.i || 1}. {p.i >= was ? "By “was”, the information about “cat” has faded (vanishing gradient), so it may not link “was hungry” to the cat." : "It must wait for the previous step before it can continue."}
          </Controls>
        ) : (
          <Note>All 8 words are processed together. Self-attention connects “was” straight to “cat” (thick pink line), however far apart they are, so the model knows it is the cat that was hungry, not the mouse.</Note>
        )}
      </div>
    </Fig>
  );
}

/* ================================================================== Transformer architecture */

type Blk = { id: string; t: string; d: string; side: "enc" | "dec"; tone?: string };
const BLOCKS: Blk[] = [
  { id: "ein", side: "enc", t: "Input embedding", d: "Each input token is turned into a vector of numbers (e.g. 512 values) that captures its meaning; similar words get similar vectors." },
  { id: "epos", side: "enc", t: "+ Positional encoding", d: "Attention by itself has no idea of word order, so a position vector (sine/cosine pattern in the original paper) is added to each embedding: “dog bites man” ≠ “man bites dog”." },
  { id: "eatt", side: "enc", t: "Multi-head self-attention", d: "Every token attends to every other token in the input. Several heads run in parallel, each learning a different relation (grammar, coreference, nearby words).", tone: "var(--ds-hue-pink)" },
  { id: "enorm1", side: "enc", t: "Add & Norm", d: "Residual connection (input + attention output) followed by layer normalisation: keeps gradients healthy so many layers can be stacked." },
  { id: "effn", side: "enc", t: "Feed-forward network", d: "A small 2-layer neural network applied to each position separately, adding non-linear processing after attention.", tone: "var(--ds-hue-blue)" },
  { id: "enorm2", side: "enc", t: "Add & Norm", d: "Second residual + normalisation. The whole encoder block is repeated N times (N = 6 in the original Transformer). Output: context-rich vectors for every input token." },
  { id: "din", side: "dec", t: "Output embedding (shifted right)", d: "The tokens generated so far are embedded; during training the target sentence is shifted right by one so the model predicts the next token." },
  { id: "dpos", side: "dec", t: "+ Positional encoding", d: "Same idea as the encoder: add position information to each output token." },
  { id: "datt", side: "dec", t: "Masked self-attention", d: "Each output token may attend only to earlier tokens (future positions are masked), so the model cannot cheat by looking ahead.", tone: "var(--ds-hue-pink)" },
  { id: "dnorm1", side: "dec", t: "Add & Norm", d: "Residual + layer normalisation." },
  { id: "dx", side: "dec", t: "Cross-attention (encoder–decoder)", d: "Queries come from the decoder, Keys and Values from the encoder output: this is where the decoder reads the input sentence (e.g. the English sentence while writing Hindi).", tone: "var(--ds-hue-purple)" },
  { id: "dnorm2", side: "dec", t: "Add & Norm", d: "Residual + layer normalisation." },
  { id: "dffn", side: "dec", t: "Feed-forward network", d: "Position-wise feed-forward network, then another Add & Norm. The decoder block is also repeated N times.", tone: "var(--ds-hue-blue)" },
  { id: "lin", side: "dec", t: "Linear + Softmax", d: "Projects the final vector onto the whole vocabulary and converts the scores into next-token probabilities. One token is picked (greedy or by sampling with temperature / top-p) and fed back in.", tone: "var(--ds-hue-orange)" },
];

export function TransformerArch() {
  const [p, ref] = usePlayer(BLOCKS.length, { ms: 1500, start: "start" });
  const cur = BLOCKS[p.i]!;
  const col = (side: "enc" | "dec") => (
    <div className="flex flex-1 flex-col gap-1.5 rounded-xl border-2 border-dashed border-border p-2">
      <p className="pb-1 text-center text-[11px] font-extrabold uppercase tracking-widest text-secondary-fg">{side === "enc" ? "Encoder ×N (reads input)" : "Decoder ×N (writes output)"}</p>
      <div className="flex flex-1 flex-col-reverse gap-1.5">
        {BLOCKS.map((b, k) =>
          b.side === side ? (
            <button key={b.id} type="button" onClick={() => p.go(k)} className="text-left">
              <Box on={k === p.i} color={b.tone} className="w-full">
                {b.t}
              </Box>
            </button>
          ) : null,
        )}
      </div>
    </div>
  );
  return (
    <Fig title="Transformer architecture (Vaswani et al., 2017)" hint="Read bottom to top. Encoder-only models (BERT) are used for understanding; decoder-only models (GPT, Llama, Claude, Gemini-style chat models) are used for generation; the full encoder–decoder is used for translation (T5, the original Transformer).">
      <div ref={ref}>
        <div className="flex gap-2">
          {col("enc")}
          <div className="flex flex-col items-center justify-center text-[10px] font-extrabold text-(--ds-hue-purple)">
            <span className="[writing-mode:vertical-rl]">K, V from encoder →</span>
          </div>
          {col("dec")}
        </div>
        <Controls p={p}>
          <strong className="font-extrabold">{cur.t}</strong> ({cur.side === "enc" ? "encoder" : "decoder"}): {cur.d}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Self-attention */

const ATT = ["The", "student", "submitted", "the", "assignment", "because", "he", "completed", "it"];
/** Illustrative scaled scores Q·K/√d for "head 1" (meaning: who/what each word refers to). */
const MEANING: Record<number, Record<number, number>> = {
  1: { 0: 1.2, 2: 1.8 },
  2: { 1: 2.6, 4: 2.6 },
  4: { 2: 2.2, 3: 1.0 },
  6: { 1: 4.0, 4: 1.2, 7: 0.8 },
  7: { 6: 2.4, 4: 2.0 },
  8: { 4: 4.0, 1: 0.9, 7: 1.0 },
};
function scores(i: number, head: "meaning" | "position") {
  return ATT.map((_, j) => {
    if (head === "position") return j === i ? 1 : Math.abs(j - i) === 1 ? 2.5 : 0;
    return MEANING[i]?.[j] ?? (j === i ? 1.5 : 0.3);
  });
}

export function SelfAttention() {
  const [i, setI] = useState(6);
  const [head, setHead] = useState<"meaning" | "position">("meaning");
  const [view, setView] = useState<"weights" | "maths">("weights");
  const s = scores(i, head);
  const w = softmax(s);
  const top = w.indexOf(Math.max(...w));
  const W = 540;
  const gap = (W - 20) / ATT.length;
  const xs = ATT.map((_, k) => 10 + gap * k + gap / 2);
  return (
    <Fig title="Self-attention: which words does each word look at?" hint="Attention(Q, K, V) = softmax(Q·Kᵀ / √dₖ) · V. Every token makes a Query (what am I looking for?), a Key (what do I contain?) and a Value (what I pass on). Scores here are illustrative; a real model learns them.">
      <div className="mb-2 flex flex-wrap gap-2">
        <Seg className="mb-0 flex-1" value={head} onChange={setHead} label="Attention head" options={[{ v: "meaning", l: "Head 1: meaning / reference" }, { v: "position", l: "Head 2: neighbouring words" }]} />
        <Seg className="mb-0" value={view} onChange={setView} label="View" options={[{ v: "weights", l: "Weights" }, { v: "maths", l: "Step by step" }]} />
      </div>
      <p className="mb-1 text-xs font-bold text-secondary-fg">Tap a word to make it the query:</p>
      <svg viewBox={`0 16 ${W} 98`} className="w-full" role="img" aria-label={`“${ATT[i]}” attends most to “${ATT[top]}” (${pct(w[top]!)})`}>
        {ATT.map((_, k) =>
          k === i ? null : (
            <path key={k} d={`M${xs[i]} 78 Q${(xs[i]! + xs[k]!) / 2} ${78 - 18 - Math.abs(k - i) * 5} ${xs[k]} 78`} fill="none" stroke={k === top ? "var(--ds-hue-pink)" : ACC} strokeWidth={0.6 + w[k]! * 12} opacity={0.25 + w[k]! * 0.9} />
          ),
        )}
        {ATT.map((t, k) => (
          <g key={k} onClick={() => setI(k)} className="cursor-pointer">
            <rect x={xs[k]! - gap / 2 + 3} y={80} width={gap - 6} height={30} rx={7} fill={k === i ? ACC : "transparent"} stroke={k === i ? ACC : k === top ? "var(--ds-hue-pink)" : GRID} strokeWidth={2} />
            <text x={xs[k]} y={99} textAnchor="middle" {...T} fontSize={10} fill={k === i ? "white" : "currentColor"}>
              {t}
            </text>
          </g>
        ))}
      </svg>
      <div className="print-hide mt-1 flex flex-wrap gap-1">
        {ATT.map((t, k) => (
          <button key={k} type="button" onClick={() => setI(k)} aria-pressed={k === i} className={cn("h-7 rounded-md border-2 border-border px-2 text-[11px] font-extrabold", k === i && "border-(--ds-accent) bg-accent-subtle text-primary")}>
            {t}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-col gap-1">
        {view === "weights"
          ? ATT.map((t, k) => <Bar key={k} label={t} p={w[k]!} max={Math.max(...w)} color={k === top ? "var(--ds-hue-pink)" : ACC} />)
          : ATT.map((t, k) => <Bar key={k} label={t} p={w[k]!} max={Math.max(...w)} color={k === top ? "var(--ds-hue-pink)" : ACC} right={`${s[k]!.toFixed(1)} → ${pct(w[k]!)}`} />)}
      </div>
      <Note>
        {view === "weights" ? (
          <>
            Query “<strong className="font-extrabold">{ATT[i]}</strong>” puts <strong className="font-extrabold">{pct(w[top]!)}</strong> of its attention on “{ATT[top]}”.{" "}
            {head === "meaning" && i === 6 ? "So the model links “he” to “student”: that is how it resolves the pronoun." : head === "meaning" && i === 8 ? "“it” is linked to “assignment”, not to the student." : head === "position" ? "This head only looks at the words next door: useful for grammar and word order. Multi-head attention runs both heads (and more) side by side." : "Each word gathers context from the words that matter to it."}
          </>
        ) : (
          <>
            1. Query of “{ATT[i]}” · Key of every word → a score (left number, already ÷ √dₖ). 2. Softmax turns the scores into weights that add up to 100% (right number). 3. Output for “{ATT[i]}” = Σ weight × Value: a new vector that now carries the meaning of “{ATT[top]}”.
          </>
        )}
      </Note>
    </Fig>
  );
}

/* ================================================================== Tokens */

const TOK_EG = [
  { l: "Sentence", text: "Prompt engineering is fun!", toks: ["Prompt", " engineering", " is", " fun", "!"] },
  { l: "Long word", text: "unbelievably", toks: ["un", "believ", "ably"] },
  { l: "Rare name + number", text: "Kokrajhar 2026", toks: ["K", "ok", "raj", "har", " 202", "6"] },
];
const tid = (s: string) => {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 50000;
  return h + 100;
};

export function Tokens() {
  const [k, setK] = useState(0);
  const e = TOK_EG[k]!;
  return (
    <Fig title="Text → tokens → token IDs" hint="A token can be a whole word, part of a word, a space + word, punctuation or a digit group. Rule of thumb for English: 1 token ≈ 4 characters ≈ ¾ of a word. Limits, cost and the context window are all counted in tokens. (Split shown is illustrative; real BPE tokenizers differ by model.)">
      <Seg value={String(k)} onChange={(v) => setK(Number(v))} label="Example" options={TOK_EG.map((x, i) => ({ v: String(i), l: x.l }))} />
      <p className="font-mono text-sm font-bold">“{e.text}”</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {e.toks.map((t, i) => (
          <span key={i} className="flex flex-col items-center rounded-md border-2 px-2 py-1" style={{ borderColor: pc(i) }}>
            <span className="whitespace-pre font-mono text-sm font-extrabold">{t.replace(" ", "␣")}</span>
            <span className="text-[10px] font-bold tabular-nums text-secondary-fg">{tid(t)}</span>
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
        {["Text", "Tokenization", "Token IDs", "Embeddings", "Transformer", "Next-token probabilities", "Text"].map((s, i, a) => (
          <span key={i} className="flex items-center gap-1.5">
            <Box>{s}</Box>
            {i < a.length - 1 && <ChevronRight className="size-4 text-primary" aria-hidden />}
          </span>
        ))}
      </div>
      <Note>
        {e.text.length} characters → <strong className="font-extrabold">{e.toks.length} tokens</strong>. {k === 0 ? "Common words are single tokens." : k === 1 ? "A long word is split into familiar pieces." : "Rare words and numbers break into many small tokens, so they cost more and are handled less reliably."}
      </Note>
    </Fig>
  );
}

/* ================================================================== Sampling: temperature and top-p */

const NEXT: [string, number][] = [
  ["blue", 3.0],
  ["clear", 2.0],
  ["cloudy", 1.6],
  ["grey", 1.2],
  ["beautiful", 1.0],
  ["falling", 0.0],
  ["purple", -0.5],
  ["delicious", -1.5],
];
const PRESETS = [
  { v: "fact", l: "Factual", t: 0.2, p: 0.5 },
  { v: "bal", l: "Balanced", t: 0.7, p: 0.9 },
  { v: "cre", l: "Creative", t: 1.3, p: 1 },
] as const;

export function Sampling({ mode }: { mode: "temp" | "topp" | "both" }) {
  const [t, setT] = useState(mode === "topp" ? 1 : mode === "both" ? 0.7 : 1);
  const [topP, setTopP] = useState(mode === "temp" ? 1 : 0.9);
  const [draws, setDraws] = useState<string[]>([]);
  const base = softmax(NEXT.map((x) => x[1]), 1);
  const probs = softmax(NEXT.map((x) => x[1]), t);
  let cum = 0;
  let cut = NEXT.length;
  for (let k = 0; k < probs.length && topP < 1; k++) {
    cum += probs[k]!;
    if (cum >= topP - 1e-9) {
      cut = k + 1;
      break;
    }
  }
  const kept = probs.slice(0, cut).reduce((a, b) => a + b, 0);
  const final = probs.map((v, k) => (k < cut ? v / kept : 0));
  const max = Math.max(...final, ...base);
  const sample = () => {
    const out: string[] = [];
    for (let n = 0; n < 6; n++) {
      let r = Math.random();
      let k = 0;
      while (k < final.length - 1 && r >= final[k]!) r -= final[k++]!;
      out.push(NEXT[k]![0]);
    }
    setDraws(out);
  };
  const distinct = new Set(draws).size;
  const title = mode === "temp" ? "Temperature: sharpen or flatten the next-token odds" : mode === "topp" ? "Top-p (nucleus) sampling: keep the smallest set that reaches p" : "Temperature and top-p together";
  const tNote = t <= 0.3 ? "Low temperature: the distribution is sharp, “blue” is almost certain → deterministic, consistent, repetitive. Use for facts, extraction, classification, code." : t >= 1.2 ? "High temperature: the distribution is flat, rare words like “purple” get a real chance → creative and varied, but may drift off-topic or become nonsense." : "Medium temperature: mostly sensible words with some variety: a good default for chat and explanations.";
  return (
    <Fig
      title={title}
      hint={
        mode === "temp"
          ? "pᵢ = exp(zᵢ / T) / Σ exp(zⱼ / T). Dividing the model's scores (logits) by T < 1 exaggerates the gaps; T > 1 shrinks them. T = 0 means greedy decoding: always the top token. The dashed outline is T = 1."
          : mode === "topp"
            ? "Sort tokens by probability, add them up until the total reaches p, drop the rest, then renormalise what is left. The pool is dynamic: small when the model is sure, larger when it is unsure (unlike top-k, which always keeps k tokens)."
            : "Temperature first reshapes all the probabilities; top-p then cuts the unlikely tail. Change one at a time, not both: they do overlapping jobs."
      }
    >
      <p className="mb-2 font-mono text-sm font-bold">
        Prompt: “The sky is <span className="rounded bg-accent-subtle px-1 text-primary">___</span>”
      </p>
      {mode === "both" && (
        <Seg
          value={PRESETS.find((x) => x.t === t && x.p === topP)?.v ?? ""}
          onChange={(v) => {
            const pr = PRESETS.find((x) => x.v === v)!;
            setT(pr.t);
            setTopP(pr.p);
          }}
          label="Preset"
          options={PRESETS.map((x) => ({ v: x.v, l: `${x.l} (T ${x.t}, p ${x.p})` }))}
        />
      )}
      <div className="flex flex-col gap-1">
        {mode !== "topp" && <Range label="Temperature T" value={t} min={0.1} max={2} step={0.1} onChange={setT} show={`T = ${t.toFixed(1)}`} />}
        {mode !== "temp" && <Range label="Top-p" value={topP} min={0.1} max={1} step={0.05} onChange={setTopP} show={`p = ${topP.toFixed(2)}`} />}
      </div>
      <div className="mt-3 flex flex-col gap-1">
        {NEXT.map(([tok], k) => (
          <Bar key={tok} label={tok} p={mode === "temp" ? probs[k]! : final[k]!} max={max} off={k >= cut} ghost={mode === "temp" ? base[k] : undefined} right={mode === "temp" ? pct(probs[k]!) : k < cut ? `${pct(final[k]!)}` : "cut"} color={k === 0 ? ACC : "var(--ds-hue-teal)"} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Stat label="Top token" value={pct(final[0]!)} />
        <Stat label="Tokens in play" value={mode === "temp" ? probs.filter((v) => v >= 0.01).length : cut} sub={mode === "temp" ? "≥ 1% chance" : `cover ${pct(kept)} before renormalising`} />
        <Stat label="6 samples: distinct" value={draws.length ? distinct : "–"} tone={draws.length ? (distinct <= 2 ? "good" : "accent") : undefined} />
      </div>
      <div className="print-hide mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={sample} className="ledge flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-extrabold uppercase tracking-wide text-primary-foreground [--ledge:var(--ds-accent-ledge)]">
          <Dices className="size-4" /> Generate 6 times
        </button>
        {draws.map((d, n) => (
          <span key={n} className="rounded-md border-2 border-border px-2 py-1 font-mono text-xs font-bold">
            …sky is <strong className="text-primary">{d}</strong>
          </span>
        ))}
      </div>
      <Note>
        {mode === "topp" ? (
          <>
            p = {topP.toFixed(2)} keeps the top <strong className="font-extrabold">{cut}</strong> token{cut > 1 ? "s" : ""} ({NEXT.slice(0, cut).map((x) => x[0]).join(", ")}), which together hold {pct(kept)}; {NEXT.length - cut ? `${NEXT.slice(cut).map((x) => x[0]).join(", ")} can never be picked.` : "nothing is cut."} {topP <= 0.5 ? "Small p → focused, repetitive." : topP >= 0.95 ? "p near 1 → almost every token allowed, most diverse." : ""}
          </>
        ) : mode === "temp" ? (
          tNote
        ) : (
          <>
            {tNote} Then top-p = {topP.toFixed(2)} keeps {cut} token{cut > 1 ? "s" : ""}.
          </>
        )}
      </Note>
    </Fig>
  );
}
