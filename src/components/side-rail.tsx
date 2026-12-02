"use client";

import { CalendarClock, Crown, FileText, Target } from "lucide-react";
import Link from "next/link";
import { Mascot } from "./mascot";
import { countdownLabel, daysUntil, Stats, useMounted } from "./shell";
import { ButtonLink } from "./ui/button";
import { Select } from "./ui/select";
import { examDay, getSubject, qKey, type SubjectId } from "@/data/subjects";
import { useProgress, useTodayXp } from "@/lib/store";
import { cn } from "@/lib/utils";

export function DailyGoal() {
  const xp = useTodayXp();
  const goal = useProgress((s) => s.goal);
  const setGoal = useProgress((s) => s.setGoal);
  const mounted = useMounted();
  const pct = mounted ? Math.min(100, Math.round((xp / goal) * 100)) : 0;
  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-base font-extrabold">
          <Target className="size-5 text-streak" /> Daily goal
        </h3>
        <Select
          size="sm"
          align="end"
          className="w-28"
          label="Daily XP goal"
          value={String(goal)}
          onChange={(v) => setGoal(Number(v))}
          options={[30, 50, 100, 200].map((g) => ({ value: String(g), label: `${g} XP`, hint: g <= 30 ? "chill" : g >= 200 ? "exam eve" : undefined }))}
        />
      </div>
      <div className="flex items-center gap-3">
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Daily goal progress">
          <div className="h-full rounded-full bg-xp transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm font-extrabold tabular-nums text-secondary-fg">
          {mounted ? xp : 0}/{goal}
        </span>
      </div>
    </div>
  );
}

/** Marks distribution, as written on the board. */
export function SchemeCard({ subject, className }: { subject: SubjectId; className?: string }) {
  const S = getSubject(subject)!;
  const scheme = S.content!.scheme;
  return (
    <div className={cn("card p-5", className)}>
      <h3 className="mb-3 flex items-center justify-between text-base font-extrabold">
        Marks distribution <span className="rounded-full bg-accent-subtle px-2.5 py-0.5 text-xs text-primary">{scheme.total} marks</span>
      </h3>
      <ul className="flex flex-col gap-2">
        {scheme.rows.map((r) => (
          <li key={r.label} className="rounded-xl bg-muted px-3 py-2.5">
            <p className="flex items-center justify-between text-sm font-extrabold">
              <span>{r.label}</span>
              <span className="tabular-nums">
                {r.calc} = {r.marks}
              </span>
            </p>
            {r.note && <p className="text-xs font-bold text-secondary-fg">{r.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CountdownCard({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const mounted = useMounted();
  const days = mounted ? daysUntil(S.date) : null;
  return (
    <div className="card flex gap-4 p-5">
      <Mascot mood={days === 0 ? "cheer" : "think"} className="size-16 shrink-0" />
      <div>
        <h3 className="flex items-center gap-2 text-base font-extrabold">
          <CalendarClock className="size-5 text-primary" /> {S.short} exam · {examDay(S.date)}
        </h3>
        <p className="mb-3 mt-1 text-sm text-secondary-fg">
          {days === null ? " " : days === 0 ? "It's today. Skim the revise sheet and go!" : days < 0 ? "Done. Good luck with the results!" : `${countdownLabel(days)}. Write one model paper end to end.`}
        </p>
        <ButtonLink href={days === 0 ? `/${subject}/revise` : `/${subject}/papers`} size="sm">
          <FileText className="size-4" /> {days === 0 ? "Revise sheet" : "Model papers"}
        </ButtonLink>
      </div>
    </div>
  );
}

export function MasteryCard({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const known = useProgress((s) => s.known);
  const mounted = useMounted();
  const k = (id: string) => mounted && !!known[qKey(subject, id)];
  const done = S.questions.filter((q) => k(q.id)).length;
  return (
    <div className="card p-5">
      <h3 className="mb-1 flex items-center gap-2 text-base font-extrabold">
        <Crown className="size-5 text-gold-ledge dark:text-gold" fill="currentColor" /> Answers you can write
      </h3>
      <p className="mb-3 text-sm text-secondary-fg">
        {done}/{S.questions.length} · gold = 5 marks, blue = 2 marks
      </p>
      <div className="grid grid-cols-10 gap-1">
        {S.questions.map((q) => (
          <Link
            key={q.id}
            href={`/${subject}/topic/${q.topic}#${q.id}`}
            aria-label={`${q.q} (${q.marks} marks)${k(q.id) ? ", learnt" : ""}`}
            className={cn(
              "aspect-square rounded-md",
              k(q.id) ? (q.marks === 5 ? "bg-gold" : "bg-primary") : q.marks === 5 ? "bg-border-strong" : "bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function SideRail({ subject }: { subject: SubjectId }) {
  return (
    <aside className="flex flex-col gap-4">
      <Stats subject={subject} className="hidden justify-end px-2 py-2 lg:flex" />
      <CountdownCard subject={subject} />
      <SchemeCard subject={subject} />
      <DailyGoal />
      <MasteryCard subject={subject} />
    </aside>
  );
}
