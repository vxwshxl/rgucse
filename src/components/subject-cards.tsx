"use client";

import { ArrowRight, BriefcaseBusiness, ChartScatter, Cpu, Crown, Lock, MessageSquareText, RadioTower, SquareTerminal } from "lucide-react";
import Link from "next/link";
import { countdownLabel, daysUntil, useMounted } from "./shell";
import { examDay, qKey, subjects, type SubjectId } from "@/data/subjects";
import { useProgress } from "@/lib/store";
import { cn } from "@/lib/utils";

const ICON: Record<SubjectId, typeof Cpu> = { pom: BriefcaseBusiness, os: SquareTerminal, ds: ChartScatter, dc: RadioTower, pe: MessageSquareText, daa: Cpu };

function Countdown({ date, className }: { date: string; className?: string }) {
  const mounted = useMounted();
  if (!mounted) return null;
  const d = daysUntil(date);
  return <span className={cn("rounded-full px-3 py-1 text-xs font-extrabold", d === 0 ? "bg-white text-black" : "bg-white/20", className)}>{countdownLabel(d)}</span>;
}

export function SubjectCards() {
  const known = useProgress((s) => s.known);
  const mounted = useMounted();
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {subjects.map((s) => {
        const Icon = ICON[s.id];
        const done = mounted ? s.questions.filter((q) => known[qKey(s.id, q.id)]).length : 0;
        const pct = s.questions.length ? Math.round((done / s.questions.length) * 100) : 0;
        const head = (
          <div className={cn("flex flex-col gap-4 p-6 text-white", !s.ready && "opacity-90")} style={{ background: `var(--ds-hue-${s.hue})` }}>
            <div className="flex items-center justify-between">
              <span className="grid size-14 place-items-center rounded-2xl bg-white/20">
                <Icon className="size-8" />
              </span>
              <Countdown date={s.date} />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">{examDay(s.date)}</p>
              <h2 className="text-2xl font-extrabold leading-tight">{s.name}</h2>
            </div>
          </div>
        );
        if (!s.ready)
          return (
            <div key={s.id} className="flex flex-col overflow-hidden rounded-3xl border-2 border-border bg-elevated" style={{ boxShadow: "0 6px 0 var(--ds-locked-ledge)" }}>
              {head}
              <div className="flex flex-1 items-center gap-3 p-6 text-sm font-extrabold uppercase tracking-wide text-locked-fg">
                <Lock className="size-4" /> Coming soon
              </div>
            </div>
          );
        return (
          <Link
            key={s.id}
            href={`/${s.id}`}
            className="group flex flex-col overflow-hidden rounded-3xl border-2 border-border bg-elevated transition-transform duration-200 ease-quick hover:-translate-y-1"
            style={{ boxShadow: `0 6px 0 var(--ds-hue-${s.hue}-ledge)` }}
          >
            {head}
            <div className="flex flex-1 flex-col gap-4 p-6">
              <p className="text-sm text-secondary-fg">
                {s.topics.length} important topics · {s.questions.length} answers · {s.content!.papers.length} model papers
              </p>
              <div className="mt-auto">
                <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
                  <span className="flex items-center gap-1 text-gold-ledge dark:text-gold">
                    <Crown className="size-4" fill="currentColor" /> {done}/{s.questions.length} learnt
                  </span>
                  <span className="text-secondary-fg">{pct}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-muted">
                  <div className="h-full origin-left rounded-full" style={{ transform: `scaleX(${pct / 100})`, background: `var(--ds-hue-${s.hue})` }} />
                </div>
              </div>
              <span className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide" style={{ color: `var(--ds-hue-${s.hue})` }}>
                Start {s.short} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
