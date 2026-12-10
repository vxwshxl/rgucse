"use client";

import { Check, ChevronDown, Crown } from "lucide-react";
import { useState } from "react";
import { AnswerView } from "./answer";
import { Rich } from "./rich";
import { useMounted } from "./shell";
import { qKey, type Subject } from "@/data/subjects";
import type { Question } from "@/data/types";
import { playSound } from "@/lib/sound";
import { useProgress } from "@/lib/store";
import { cn } from "@/lib/utils";

export const XP_FOR = { 2: 5, 5: 10 } as const;

export function MarksBadge({ marks }: { marks: 2 | 5 }) {
  return (
    <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-extrabold", marks === 5 ? "bg-primary text-primary-foreground" : "bg-muted text-secondary-fg")}>
      {marks} marks
    </span>
  );
}

/** Where the question sits in the teacher's question bank. */
export function BankChip({ n }: { n: number }) {
  return <span className="shrink-0 rounded-full border-2 border-(--ds-accent) px-2 py-px text-[11px] font-extrabold text-primary">Q-bank #{n}</span>;
}

/** The previous-year paper the question was asked in. */
export function PyqChip({ label }: { label: string }) {
  // "a | b" = the same question was asked in two papers: one chip each.
  return label.split(" | ").map((l) => (
    <span key={l} className="shrink-0 rounded-full bg-(--ds-hue-orange) px-2 py-0.5 text-[11px] font-extrabold text-white">
      PYQ · {l}
    </span>
  ));
}

export function KnownButton({ subject, q, className }: { subject: Subject; q: Question; className?: string }) {
  const key = qKey(subject.id, q.id);
  const mounted = useMounted();
  const known = useProgress((s) => !!s.known[key]) && mounted;
  const setKnown = useProgress((s) => s.setKnown);
  return (
    <button
      type="button"
      aria-pressed={known}
      onClick={() => {
        setKnown(key, !known, XP_FOR[q.marks]);
        if (!known) playSound("correct");
      }}
      className={cn(
        "print-hide ledge inline-flex h-10 items-center gap-1.5 rounded-xl border-2 px-3 text-xs font-extrabold uppercase tracking-wide",
        known ? "border-gold-ledge bg-gold text-gold-fg [--ledge:var(--ds-gold-ledge)]" : "border-border bg-elevated text-secondary-fg [--ledge:var(--ds-border)]",
        className,
      )}
    >
      {known ? <Crown className="size-4" fill="currentColor" /> : <Check className="size-4" />}
      {known ? "I can write this" : `I can write this · +${XP_FOR[q.marks]} XP`}
    </button>
  );
}

type Props = {
  subject: Subject;
  q: Question;
  /** Exam-paper label like "(a)". Defaults to a running number. */
  label?: string;
  /** Start unfolded. Parents re-key the card to reset it (e.g. "show all"). */
  defaultOpen?: boolean;
  showTopic?: boolean;
  className?: string;
};

/** A question with its answer folded underneath. */
export function QuestionCard({ subject, q, label, defaultOpen, showTopic, className }: Props) {
  const [open, setOpen] = useState(!!defaultOpen);
  const topic = subject.topicById.get(q.topic);
  return (
    <article id={q.id} className={cn("card scroll-mt-24 overflow-hidden", className)}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-start gap-3 p-4 text-left">
        {label && <span className="grid h-7 min-w-7 shrink-0 place-items-center rounded-lg bg-accent-subtle px-1.5 text-xs font-extrabold text-primary">{label}</span>}
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold leading-snug">
            <Rich text={q.q} />
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-2">
            <MarksBadge marks={q.marks} />
            {q.bank && <BankChip n={q.bank} />}
            {q.pyq && <PyqChip label={q.pyq} />}
            {showTopic && topic && <span className="text-xs font-bold text-secondary-fg">{topic.title}</span>}
          </span>
        </span>
        <span className="print-hide mt-0.5 flex shrink-0 items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-primary">
          {!open && "Answer"}
          <ChevronDown className={cn("size-4 transition-transform duration-150", open && "rotate-180")} />
        </span>
      </button>
      <div className={cn("border-t-2 border-border bg-subtle px-4 py-4", open ? "animate-rise" : "hidden print-show")}>
        <AnswerView a={q.a} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-bold text-secondary-fg">
            {q.marks === 5 ? "Write ~1–1.5 pages: underline the definition, number every point, draw the diagram/table." : "Write 4–5 lines: definition + 2 points."}
          </p>
          <KnownButton subject={subject} q={q} />
        </div>
      </div>
    </article>
  );
}
