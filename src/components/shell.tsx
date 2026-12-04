"use client";

import { BookOpenCheck, CalendarDays, Timer, Crown, FileText, Flame, House, Layers, Monitor, Moon, NotebookPen, ScrollText, Sun, Volume2, VolumeX, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Logo } from "./logo";
import { examDay, getSubject, subjects, type SubjectId } from "@/data/subjects";
import { useLiveStreak, useProgress } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Tooltip } from "./ui/tooltip";

const navFor = (s: SubjectId) => [
  { href: `/${s}`, label: "Learn", short: "Learn", icon: House, exact: true },
  { href: `/${s}/one-hour`, label: "1-hour plan", short: "1 hour", icon: Timer },
  { href: `/${s}/bank`, label: "Question bank", short: "Bank", icon: BookOpenCheck },
  { href: `/${s}/answers`, label: "All answers", short: "Answers", icon: ScrollText },
  { href: `/${s}/papers`, label: "Model papers", short: "Papers", icon: FileText },
  { href: `/${s}/recall`, label: "Recall", short: "Recall", icon: Layers },
  { href: `/${s}/revise`, label: "Revise sheet", short: "Revise", icon: NotebookPen },
];

const noop = () => () => {};
/** false during SSR and hydration, true afterwards: gates values read from localStorage or the clock. */
export function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}

/** Whole days from today to an ISO date (0 = today). */
export function daysUntil(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const exam = new Date(y!, m! - 1, d!);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((exam.getTime() - today.getTime()) / 86_400_000);
}

export function countdownLabel(days: number) {
  if (days < 0) return "Done";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

export function ThemeToggle({ compact }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const opts = [
    { v: "light", icon: Sun, label: "Light" },
    { v: "dark", icon: Moon, label: "Dark" },
    { v: "system", icon: Monitor, label: "System" },
  ] as const;
  return (
    <div role="radiogroup" aria-label="Colour theme" className="flex gap-1 rounded-xl border-2 border-border p-1">
      {opts.map(({ v, icon: Icon, label }) => (
        <button
          key={v}
          role="radio"
          aria-checked={mounted && theme === v}
          aria-label={label}
          onClick={() => setTheme(v)}
          className={cn("flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg text-xs font-bold text-secondary-fg", mounted && theme === v && "bg-accent-subtle text-primary")}
        >
          <Icon className="size-4" />
          {!compact && label}
        </button>
      ))}
    </div>
  );
}

export function SoundToggle() {
  const sound = useProgress((s) => s.sound);
  const toggle = useProgress((s) => s.toggleSound);
  const mounted = useMounted();
  const on = !mounted || sound;
  return (
    <button onClick={toggle} aria-label={on ? "Mute sounds" : "Turn sounds on"} className="flex size-11 items-center justify-center rounded-xl text-secondary-fg hover:bg-muted">
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
    </button>
  );
}

export function Stats({ className, subject }: { className?: string; subject?: SubjectId }) {
  const streak = useLiveStreak();
  const xp = useProgress((s) => s.xp);
  const known = useProgress((s) => Object.keys(s.known).filter((k) => !subject || k.startsWith(`${subject}:`)).length);
  const mounted = useMounted();
  return (
    <div className={cn("flex items-center gap-4 text-sm font-extrabold", className)}>
      <Tooltip label="Day streak" side="bottom">
        <span tabIndex={0} aria-label={`Day streak ${mounted ? streak : 0}`} className={cn("flex items-center gap-1.5 rounded-md", mounted && streak ? "text-streak" : "text-locked-fg")}>
          <Flame className="size-5" fill={mounted && streak ? "currentColor" : "none"} /> {mounted ? streak : 0}
        </span>
      </Tooltip>
      <Tooltip label="Total XP" side="bottom">
        <span tabIndex={0} aria-label={`Total XP ${mounted ? xp : 0}`} className="flex items-center gap-1.5 rounded-md text-xp">
          <Zap className="size-5" fill="currentColor" /> {mounted ? xp : 0}
        </span>
      </Tooltip>
      <Tooltip label={subject ? "Answers you can write (this subject)" : "Answers you can write"} side="bottom" align="end">
        <span tabIndex={0} aria-label={`Answers mastered ${mounted ? known : 0}`} className="flex items-center gap-1.5 rounded-md text-gold-ledge dark:text-gold">
          <Crown className="size-5" fill="currentColor" /> {mounted ? known : 0}
        </span>
      </Tooltip>
    </div>
  );
}

/** Ready subjects as a switcher; keeps you on the same section when you switch. */
export function SubjectSwitcher({ current, className }: { current: SubjectId; className?: string }) {
  const path = usePathname();
  const seg = path.split("/")[2];
  const section = seg && ["one-hour", "bank", "answers", "papers", "recall", "revise"].includes(seg) ? `/${seg}` : "";
  const ready = subjects.filter((s) => s.ready);
  return (
    <nav aria-label="Switch subject" className={cn("grid gap-1 rounded-2xl border-2 border-border p-1", className)} style={{ gridTemplateColumns: `repeat(${Math.min(ready.length, 3)}, minmax(0, 1fr))` }}>
      {ready.map((s) => {
        const on = s.id === current;
        return (
          <Link
            key={s.id}
            href={`/${s.id}${section}`}
            aria-current={on ? "page" : undefined}
            className={cn("flex h-10 items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold tracking-wide", on ? "text-white" : "text-secondary-fg hover:bg-muted")}
            style={on ? { background: `var(--ds-hue-${s.hue})` } : undefined}
          >
            <span className="size-2 rounded-full" style={{ background: on ? "white" : `var(--ds-hue-${s.hue})` }} />
            {s.short}
          </Link>
        );
      })}
    </nav>
  );
}

function ExamChip({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const mounted = useMounted();
  const days = mounted ? daysUntil(S.date) : null;
  return (
    <p className="flex items-center gap-2 rounded-xl bg-accent-subtle px-3 py-2 text-xs font-extrabold text-primary">
      <CalendarDays className="size-4 shrink-0" />
      <span className="flex-1">Exam · {examDay(S.date)}</span>
      {days !== null && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] text-primary-foreground">{countdownLabel(days)}</span>}
    </p>
  );
}

export function AppShell({ subject, children }: { subject: SubjectId; children: React.ReactNode }) {
  const path = usePathname();
  const nav = navFor(subject);
  const active = (href: string, exact?: boolean) => (exact ? path === href || path.startsWith(`${href}/topic`) : path.startsWith(href));

  return (
    <div className="flex min-h-dvh">
      <aside className="print-hide sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r-2 border-border px-4 py-6 lg:flex">
        <Link href="/" className="mb-6 px-3" aria-label="rguCSE home">
          <Logo />
        </Link>
        <SubjectSwitcher current={subject} className="mb-3" />
        <ExamChip subject={subject} />
        <nav className="mt-5 flex flex-col gap-1.5" aria-label="Main">
          {nav.map(({ href, label, icon: Icon, exact }) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href, exact) ? "page" : undefined}
              className={cn(
                "flex h-12 items-center gap-4 rounded-xl border-2 border-transparent px-3 text-sm font-extrabold uppercase tracking-wide text-secondary-fg hover:bg-muted",
                active(href, exact) && "border-(--ds-accent) bg-accent-subtle text-primary hover:bg-accent-subtle",
              )}
            >
              <Icon className="size-6" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-2">
          <div className="flex-1">
            <ThemeToggle compact />
          </div>
          <SoundToggle />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="print-hide sticky top-0 z-30 border-b-2 border-border bg-background/95 px-4 py-2 backdrop-blur lg:hidden">
          <div className="flex h-10 items-center justify-between">
            <Link href="/" aria-label="rguCSE home">
              <Logo compact />
            </Link>
            <Stats subject={subject} />
          </div>
          <div className="mt-2">
            <ExamChip subject={subject} />
          </div>
        </header>
        <main className="flex-1 pb-24 lg:pb-0">{children}</main>
        <nav aria-label="Sections" className="print-hide fixed inset-x-0 bottom-0 z-30 flex h-16 items-stretch justify-around border-t-2 border-border bg-background lg:hidden">
          {nav.map(({ href, label, short, icon: Icon, exact }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active(href, exact) ? "page" : undefined}
              className={cn("my-2 flex min-w-11 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 text-[10px] font-bold text-secondary-fg", active(href, exact) && "bg-accent-subtle text-primary")}
            >
              <Icon className="size-6" />
              {short}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
