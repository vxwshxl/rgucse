"use client";

import { Rocket } from "lucide-react";
import Link from "next/link";
import { daysUntil, useMounted } from "./shell";
import { subjects } from "@/data/subjects";

/** The 1-hour plan of the next exam that has content (today's counts until midnight). */
export function NextExamCta() {
  const mounted = useMounted();
  const ready = subjects.filter((s) => s.ready);
  const next = (mounted ? ready.find((s) => daysUntil(s.date) >= 0) : undefined) ?? ready[ready.length - 1]!;
  const days = mounted ? daysUntil(next.date) : null;
  const when = days === 0 ? "today" : days === 1 ? "tomorrow" : null;
  return (
    <Link
      href={`/${next.id}/one-hour`}
      className={`sub-${next.id} ledge flex items-center gap-2 rounded-2xl border-2 border-primary bg-accent-subtle px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-primary [--ledge:var(--ds-accent-ledge)]`}
    >
      <Rocket className="size-5" /> {next.short} exam{when ? ` ${when}` : ""}? Everything in 1 hour
    </Link>
  );
}
