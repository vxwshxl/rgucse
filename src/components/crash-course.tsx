"use client";

import confetti from "canvas-confetti";
import { Check, Clock, Pause, Play, RotateCcw, Target } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnswerView } from "./answer";
import { PrintButton } from "./print-button";
import { BankChip, PyqChip } from "./question-card";
import { Rich } from "./rich";
import { useMounted } from "./shell";
import { getSubject, type SubjectId } from "@/data/subjects";
import { playSound } from "@/lib/sound";
import { useProgress } from "@/lib/store";
import { cn, formatClock } from "@/lib/utils";

const TOTAL_MIN = 60;
const STUDY_MIN = 50; // shared equally by the topics, then 10 min of definitions out loud

const EMPTY: { startedAt: number | null; done: Record<string, true> } = { startedAt: null, done: {} };

/** Ticks once a second while `on`; returns Date.now() at the last tick. */
function useNow(on: boolean) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!on) return;
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, 1000);
    const first = setTimeout(tick, 0);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, [on]);
  return now;
}

export function CrashCourse({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const must = S.content!.crash!.must;
  const mounted = useMounted();
  const state = useProgress((s) => s.crash[subject]) ?? EMPTY;
  const startCrash = useProgress((s) => s.startCrash);
  const toggle = useProgress((s) => s.toggleCrashTopic);
  const startedAt = mounted ? state.startedAt : null;
  const done = mounted ? state.done : {};
  const doneCount = S.topics.filter((t) => done[t.id]).length;
  const now = useNow(startedAt !== null);
  const topicMin = Math.round((STUDY_MIN / S.topics.length) * 2) / 2;

  const elapsedMs = startedAt && now ? Math.max(0, now - startedAt) : 0;
  const leftMs = TOTAL_MIN * 60_000 - elapsedMs;
  const slot = Math.floor(elapsedMs / ((STUDY_MIN * 60_000) / S.topics.length));
  const nowLabel = !startedAt ? null : leftMs <= 0 ? "Time's up. Go write it!" : slot < S.topics.length ? `Now: ${slot + 1}. ${S.topics[slot]!.title}` : "Now: say every definition out loud";

  const tick = (topic: string) => {
    const on = !done[topic];
    toggle(subject, topic);
    if (on) {
      playSound(doneCount + 1 === S.topics.length ? "complete" : "correct");
      if (doneCount + 1 === S.topics.length) confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }
  };

  const shortQs = (topic: string) => S.questions.filter((q) => q.topic === topic && q.marks === 2);
  const otherLong = (topic: string) => S.questions.filter((q) => q.topic === topic && q.marks === 5 && !must[topic]?.includes(q.id));

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:py-10">
      <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">{S.name} · everything on one page</p>
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        1-hour plan <span className="text-primary">for 40+ / 50</span>
      </h1>
      <p className="mt-2 text-secondary-fg">
        All {S.topics.length} important topics. For each one: the 2 long answers most likely to come, and every short definition. About {topicMin} minutes a topic, then 10 minutes saying the definitions out loud.
      </p>

      {/* Game plan */}
      <section className="card mt-6 p-5" aria-labelledby="plan-head">
        <h2 id="plan-head" className="flex items-center gap-2 text-lg font-extrabold">
          <Target className="size-5 text-primary" /> How to score 40+
        </h2>
        <ol className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed">
          <li>
            <strong className="font-extrabold">The paper:</strong> Q1 is compulsory (5 short × 2 = 10). Q2–Q5 each have 3 parts and you answer any 2 (8 long × 5 = 40). The choice is your safety net: you only need 2 of every 3.
          </li>
          <li>
            <strong className="font-extrabold">Short answer (2 marks):</strong> 1 definition line + 2 points. 4–5 lines, no more.
          </li>
          <li>
            <strong className="font-extrabold">Long answer (5 marks):</strong> underline the definition (write the author if you know it) → 1 intro line → 6–8 numbered points, each with a <u>heading</u> + 1–2 lines → draw the flow or table if there is one → 1-line conclusion. Headings are what the examiner scans for.
          </li>
          {S.questions.some((q) => q.a.visual) && (
            <li>
              <strong className="font-extrabold">Numericals and diagrams:</strong> for scheduling, page replacement, disk scheduling and Banker&apos;s, write the given data, draw the Gantt chart / frame table / head path, then compute. Working earns marks even if the final number slips. Press play on each animation once, then draw it yourself from memory.
            </li>
          )}
          <li>
            <strong className="font-extrabold">In the hall:</strong> do Q1 first. Then pick the parts you recognise from this page. Give every long answer about the same time, and never leave one blank: definition + headings alone still earns 2–3 marks.
          </li>
        </ol>
      </section>

      {/* Timer + progress */}
      <div className="print-hide sticky top-[100px] z-20 -mx-4 mt-6 border-b-2 border-border bg-background/95 px-4 py-3 backdrop-blur lg:top-0">
        <div className="flex flex-wrap items-center gap-3">
          {startedAt ? (
            <>
              <span className={cn("flex items-center gap-1.5 font-extrabold tabular-nums", leftMs <= 0 ? "text-danger" : "text-primary")}>
                <Clock className="size-5" /> {leftMs > 0 ? formatClock(leftMs) : "0:00"}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-bold">{nowLabel}</span>
              <button onClick={() => startCrash(subject, null)} className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted">
                <Pause className="size-4" /> Stop
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  startCrash(subject, Date.now());
                  playSound("tap");
                }}
                className="ledge flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-xs font-extrabold uppercase tracking-wide text-primary-foreground [--ledge:var(--ds-accent-ledge)]"
              >
                <Play className="size-4" fill="currentColor" /> Start 60-min timer
              </button>
              <span className="min-w-0 flex-1 text-xs font-bold text-secondary-fg">It tells you which topic you should be on.</span>
            </>
          )}
          <PrintButton />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <nav aria-label="Jump to topic" className="no-scrollbar flex flex-1 gap-1 overflow-x-auto">
            {S.topics.map((t, i) => (
              <a
                key={t.id}
                href={`#t-${t.id}`}
                aria-label={`${i + 1}. ${t.title}${done[t.id] ? ", done" : ""}`}
                className={cn(
                  "grid h-8 min-w-8 shrink-0 place-items-center rounded-lg text-xs font-extrabold",
                  done[t.id] ? "bg-gold text-gold-fg" : startedAt && slot === i ? "bg-primary text-primary-foreground" : "bg-muted text-secondary-fg",
                )}
              >
                {done[t.id] ? <Check className="size-4" strokeWidth={3} /> : i + 1}
              </a>
            ))}
          </nav>
          <span className="shrink-0 text-xs font-extrabold tabular-nums text-secondary-fg">
            {doneCount}/{S.topics.length}
          </span>
        </div>
      </div>

      {/* Topics */}
      <div className="mt-6 flex flex-col gap-8">
        {S.topics.map((t, i) => {
          const isDone = !!done[t.id];
          return (
            <section key={t.id} id={`t-${t.id}`} className="card scroll-mt-48 overflow-hidden lg:scroll-mt-28" aria-labelledby={`h-${t.id}`}>
              <div className="flex items-center justify-between gap-3 px-5 py-3 text-white" style={{ background: `var(--ds-hue-${t.hue})` }}>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest opacity-90">
                    Topic {i + 1} of {S.topics.length} · {topicMin} min
                  </p>
                  <h2 id={`h-${t.id}`} className="text-xl font-extrabold leading-tight">
                    {t.title}
                  </h2>
                </div>
                <button
                  onClick={() => tick(t.id)}
                  aria-pressed={isDone}
                  className={cn(
                    "print-hide flex h-10 shrink-0 items-center gap-1.5 rounded-xl border-2 px-3 text-xs font-extrabold uppercase tracking-wide",
                    isDone ? "border-white bg-white text-black" : "border-white/50 hover:bg-white/10",
                  )}
                >
                  <Check className="size-4" strokeWidth={3} /> {isDone ? "Done" : "Mark done"}
                </button>
              </div>

              <div className="flex flex-col gap-5 p-5">
                {/* Long answers */}
                {(must[t.id] ?? []).map((id, k) => {
                  const q = S.byId.get(id)!;
                  return (
                    <article key={id} className="flex flex-col gap-2">
                      <p className="flex items-start gap-2">
                        <span className="mt-0.5 shrink-0 rounded-full bg-primary px-2 py-0.5 text-[11px] font-extrabold text-primary-foreground">5 marks{k === 0 ? " · top pick" : ""}</span>
                        <span className="font-extrabold leading-snug">
                          <Rich text={q.q} /> {q.bank && <BankChip n={q.bank} />} {q.pyq && <PyqChip label={q.pyq} />}
                        </span>
                      </p>
                      <AnswerView a={q.a} compact />
                    </article>
                  );
                })}

                {/* Short answers */}
                <div className="rounded-xl bg-muted p-4">
                  <h3 className="mb-2 text-[11px] font-extrabold uppercase tracking-widest text-secondary-fg">Short answers · 2 marks (Q1)</h3>
                  <ul className="flex flex-col gap-3 text-sm leading-relaxed">
                    {shortQs(t.id).map((q) => (
                      <li key={q.id}>
                        <p className="font-extrabold">
                          <Rich text={q.q} />
                        </p>
                        <p>
                          <Rich text={q.a.def} />
                          {q.a.by && <span className="text-secondary-fg"> ({q.a.by})</span>}
                        </p>
                        {q.a.list && (
                          <ul className="mt-0.5 text-secondary-fg">
                            {q.a.list.map((x) => (
                              <li key={x} className="flex gap-1.5">
                                <span aria-hidden>•</span>
                                <span>
                                  <Rich text={x} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Also possible */}
                {otherLong(t.id).length > 0 && (
                  <p className="text-xs font-bold text-secondary-fg">
                    Also possible (skip unless you have spare time):{" "}
                    {otherLong(t.id).map((q, k, arr) => (
                      <span key={q.id}>
                        <Link href={`/${subject}/topic/${t.id}#${q.id}`} className="text-primary underline-offset-2 hover:underline">
                          {q.q.replace(/\.$/, "")}
                        </Link>
                        {k < arr.length - 1 ? " · " : ""}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section className="card mt-8 p-5" aria-labelledby="last-head">
        <h2 id="last-head" className="text-lg font-extrabold">
          Last 10 minutes
        </h2>
        <p className="mt-1 text-sm text-secondary-fg">Close this page. For each topic, say the definitions out loud, then the headings of its two long answers in order. Anything you can&apos;t recall, open and read once more.</p>
        <div className="print-hide mt-3 flex flex-wrap gap-2">
          <Link href={`/${subject}/recall`} className="ledge flex h-10 items-center rounded-xl bg-primary px-4 text-xs font-extrabold uppercase tracking-wide text-primary-foreground [--ledge:var(--ds-accent-ledge)]">
            Quick recall round
          </Link>
          <button
            onClick={() => {
              startCrash(subject, null);
              S.topics.filter((t) => done[t.id]).forEach((t) => toggle(subject, t.id));
            }}
            className="flex h-10 items-center gap-1.5 rounded-xl border-2 border-border px-3 text-xs font-extrabold uppercase tracking-wide text-secondary-fg hover:bg-muted"
          >
            <RotateCcw className="size-4" /> Reset plan
          </button>
        </div>
      </section>
    </div>
  );
}
