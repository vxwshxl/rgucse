"use client";

import { BookOpen, Check, Crown, Layers, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mascot } from "./mascot";
import { useMounted } from "./shell";
import { ButtonLink } from "./ui/button";
import { getSubject, qKey, type SubjectId } from "@/data/subjects";
import type { Topic } from "@/data/types";
import { useProgress } from "@/lib/store";
import { cn, hueVars } from "@/lib/utils";

const ZIG = [0, 56, 88, 56, 0, -56, -88, -56];

function Ring({ frac, gold }: { frac: number; gold: boolean }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className="pointer-events-none absolute -inset-2.5 size-[calc(100%+20px)] -rotate-90" aria-hidden>
      <circle cx="50" cy="50" r={r} fill="none" stroke="var(--ds-border)" strokeWidth="6" />
      {frac > 0 && <circle cx="50" cy="50" r={r} fill="none" stroke={gold ? "var(--ds-gold)" : "var(--u)"} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${c * frac} ${c}`} />}
    </svg>
  );
}

/** Known / total for a topic, after hydration. */
export function useTopicProgress(subject: SubjectId, topic: string) {
  const S = getSubject(subject)!;
  const keys = S.questions.filter((q) => q.topic === topic).map((q) => qKey(subject, q.id));
  const mounted = useMounted();
  const known = useProgress((s) => keys.filter((k) => s.known[k]).length);
  return { known: mounted ? known : 0, total: keys.length };
}

function TopicNode({ subject, t, idx, isNext, open, onToggle }: { subject: SubjectId; t: Topic; idx: number; isNext: boolean; open: boolean; onToggle: () => void }) {
  const S = getSubject(subject)!;
  const { known, total } = useTopicProgress(subject, t.id);
  const frac = total ? known / total : 0;
  const gold = known === total && total > 0;
  const qs = S.questions.filter((q) => q.topic === t.id);
  const two = qs.filter((q) => q.marks === 2).length;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as globalThis.Node)) onToggle();
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onToggle();
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open, onToggle]);

  return (
    <div ref={ref} className={cn("relative flex flex-col items-center", open ? "z-30" : isNext && "z-10")} style={{ ...hueVars(t.hue), transform: `translateX(${ZIG[idx % ZIG.length]}px)` }}>
      {isNext && !open && (
        <div className="absolute -top-12 z-10 animate-float rounded-xl border-2 border-border bg-elevated px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-(--u) shadow-e1">
          Start
          <span className="absolute -bottom-[7px] left-1/2 size-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-border bg-elevated" />
        </div>
      )}
      <div className="relative">
        <Ring frac={frac} gold={gold} />
        <button
          onClick={onToggle}
          aria-expanded={open}
          aria-label={`Topic ${idx + 1}: ${t.title}, ${known} of ${total} answers learnt`}
          className={cn("ledge relative flex size-[72px] flex-col items-center justify-center rounded-full text-white", gold ? "bg-gold text-gold-fg [--ledge:var(--ds-gold-ledge)]" : "bg-(--u)")}
          style={{ boxShadow: "0 6px 0 var(--ledge)" }}
        >
          {gold ? <Crown className="size-7" fill="currentColor" /> : known > 0 ? <Check className="size-7" strokeWidth={3.5} /> : <Star className="size-7" fill="currentColor" />}
          <span className="text-[11px] font-extrabold leading-none">{idx + 1}</span>
        </button>
        {known > 0 && !gold && (
          <span className="absolute -bottom-1 -right-1 rounded-full border-2 border-background bg-gold px-1.5 text-[11px] font-extrabold text-gold-fg">
            {known}/{total}
          </span>
        )}
      </div>
      <p className="mt-3 max-w-40 text-center text-xs font-bold leading-tight text-secondary-fg">{t.title}</p>

      {open && (
        <div className="absolute top-[118px] z-20 w-72 animate-pop rounded-2xl bg-(--u) p-4 text-white shadow-e3" role="dialog" aria-label={t.title}>
          <span className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rotate-45 bg-(--u)" />
          <p className="text-[11px] font-extrabold uppercase tracking-widest opacity-90">
            Topic {idx + 1} · {two} short + {qs.length - two} long
          </p>
          <p className="mt-1 text-lg font-extrabold leading-snug">{t.title}</p>
          <p className="mt-1 text-sm leading-snug opacity-95">{t.blurb}</p>
          <div className="mt-3 flex flex-col gap-2">
            <Link
              href={`/${subject}/topic/${t.id}`}
              className="ledge flex h-12 items-center justify-center gap-2 rounded-2xl bg-white text-sm font-extrabold uppercase tracking-wide text-(--u) [--ledge:rgb(0_0_0/0.2)]"
            >
              <BookOpen className="size-4" /> {known ? "Study again" : "Study answers"}
            </Link>
            <Link
              href={`/${subject}/recall?topic=${t.id}`}
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl border-2 border-white/50 text-xs font-extrabold uppercase tracking-wide hover:bg-white/10"
            >
              <Layers className="size-4" /> Recall this topic
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function TopicPath({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const [open, setOpen] = useState<string | null>(null);
  const mounted = useMounted();
  const known = useProgress((s) => s.known);
  const next = mounted ? S.topics.find((t) => S.questions.some((q) => q.topic === t.id && !known[qKey(subject, q.id)]))?.id : S.topics[0]?.id;

  return (
    <div className="flex flex-col gap-10 pb-16">
      <section aria-labelledby="path-head" style={hueVars(S.hue)}>
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-(--u) px-5 py-4 text-white" style={{ boxShadow: "0 4px 0 var(--ledge)" }}>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Important topics · as given in class</p>
            <h2 id="path-head" className="text-xl font-extrabold">
              {S.topics.length} topics, {S.questions.length} answers
            </h2>
            <p className="text-sm opacity-95">Tap a topic, study its answers, then mark the ones you can write.</p>
          </div>
          <Link href={`/${subject}/papers`} className="flex h-11 shrink-0 items-center gap-2 rounded-xl border-2 border-white/40 px-3 text-xs font-extrabold uppercase tracking-wide hover:bg-white/10">
            <BookOpen className="size-5" />
            <span className="hidden sm:inline">Papers</span>
          </Link>
        </div>
        <div className="relative mt-16 flex flex-col items-center gap-9">
          {S.topics.map((t, i) => (
            <TopicNode key={t.id} subject={subject} t={t} idx={i} isNext={t.id === next} open={open === t.id} onToggle={() => setOpen((o) => (o === t.id ? null : t.id))} />
          ))}
          <Mascot className="pointer-events-none absolute top-8 right-0 hidden size-28 sm:block" />
          <Mascot mood="think" className="pointer-events-none absolute top-[560px] left-0 hidden size-28 sm:block" />
        </div>
      </section>
      <div className="card flex flex-col items-center gap-3 p-6 text-center">
        <Mascot mood="cheer" />
        <p className="text-lg font-extrabold">That&apos;s every important topic</p>
        <p className="text-sm text-secondary-fg">Now write a model paper against the clock, then skim the revise sheet before the exam.</p>
        <ButtonLink href={`/${subject}/papers`}>Open model papers</ButtonLink>
      </div>
    </div>
  );
}
