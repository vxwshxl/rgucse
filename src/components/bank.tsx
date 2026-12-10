"use client";

import { Eye, EyeOff, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { PrintButton } from "./print-button";
import { plain } from "./rich";
import { QuestionCard } from "./question-card";
import { useMounted } from "./shell";
import { getSubject, qKey, type SubjectId } from "@/data/subjects";
import { useProgress } from "@/lib/store";
import { cn } from "@/lib/utils";

type Marks = "all" | "2" | "5";

const SEARCH_EG: Partial<Record<SubjectId, string>> = { os: "deadlock, paging, raid", ds: "regression, outliers, eda", dc: "osi, crc, hamming", pe: "temperature, react, hallucination", daa: "master, knapsack, dijkstra" };

export function Bank({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const [topic, setTopic] = useState("all");
  const [marks, setMarks] = useState<Marks>("all");
  const [q, setQ] = useState("");
  const [todo, setTodo] = useState(false);
  const [qbOnly, setQbOnly] = useState(false);
  const hasBank = S.questions.some((x) => x.bank);
  const hasPyq = S.questions.some((x) => x.pyq);
  const [pyqOnly, setPyqOnly] = useState(false);
  const [show, setShow] = useState(false);
  const known = useProgress((s) => s.known);
  const mounted = useMounted();

  const items = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return S.questions.filter((x) => {
      if (topic !== "all" && x.topic !== topic) return false;
      if (marks !== "all" && String(x.marks) !== marks) return false;
      if (todo && mounted && known[qKey(subject, x.id)]) return false;
      if (qbOnly && !x.bank) return false;
      if (pyqOnly && !x.pyq) return false;
      if (!terms.length) return true;
      const hay = plain(`${x.bank ? `qb${x.bank} #${x.bank} ` : ""}${x.pyq ? `pyq ${x.pyq} ` : ""}${x.q} ${x.a.def} ${(x.a.points ?? []).map((p) => p[0]).join(" ")} ${S.topicById.get(x.topic)?.title}`).toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [S, topic, marks, q, todo, qbOnly, pyqOnly, known, mounted, subject]);

  const chip = (on: boolean) => cn("h-9 shrink-0 rounded-full border-2 border-border px-3 text-xs font-extrabold", on && "border-(--ds-accent) bg-accent-subtle text-primary");

  return (
    <>
      <div className="print-hide sticky top-[108px] z-10 -mx-4 mt-6 flex flex-col gap-2 bg-background/95 px-4 py-3 backdrop-blur lg:top-0">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border-2 border-border bg-elevated px-3 focus-within:border-(--ds-accent)">
            <Search className="size-4 shrink-0 text-secondary-fg" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search questions, e.g. ${SEARCH_EG[subject] ?? "fayol, barriers, swot"}`} aria-label="Search questions" className="min-w-0 flex-1 bg-transparent text-sm font-bold outline-none placeholder:text-secondary-fg" />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear search" className="text-secondary-fg">
                <X className="size-4" />
              </button>
            )}
          </label>
          <div role="radiogroup" aria-label="Marks" className="flex gap-1 rounded-xl border-2 border-border p-1">
            {(["all", "2", "5"] as const).map((m) => (
              <button key={m} role="radio" aria-checked={marks === m} onClick={() => setMarks(m)} className={cn("h-8 rounded-lg px-3 text-xs font-extrabold text-secondary-fg", marks === m && "bg-accent-subtle text-primary")}>
                {m === "all" ? "All" : `${m} marks`}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto" role="tablist" aria-label="Topics">
            <button role="tab" aria-selected={topic === "all"} onClick={() => setTopic("all")} className={chip(topic === "all")}>
              All topics
            </button>
            {S.topics.map((t) => (
              <button key={t.id} role="tab" aria-selected={topic === t.id} onClick={() => setTopic(t.id)} className={chip(topic === t.id)}>
                {t.title}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-auto text-xs font-extrabold text-secondary-fg">{items.length} questions</span>
          {hasBank && (
            <button onClick={() => setQbOnly((t) => !t)} aria-pressed={qbOnly} className={cn("flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted", qbOnly && "bg-accent-subtle text-primary")}>
              Question bank only
            </button>
          )}
          {hasPyq && (
            <button onClick={() => setPyqOnly((t) => !t)} aria-pressed={pyqOnly} className={cn("flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted", pyqOnly && "bg-accent-subtle text-primary")}>
              Previous-year only
            </button>
          )}
          <button onClick={() => setTodo((t) => !t)} aria-pressed={todo} className={cn("flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted", todo && "bg-accent-subtle text-primary")}>
            Not learnt yet
          </button>
          <button onClick={() => setShow((s) => !s)} aria-pressed={show} className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted">
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {show ? "Hide all" : "Show all"}
          </button>
          <PrintButton />
        </div>
      </div>

      <ol className="mt-2 flex flex-col gap-3">
        {items.map((x, i) => (
          <li key={x.id + String(show)}>
            <QuestionCard subject={S} q={x} label={String(i + 1)} defaultOpen={show} showTopic />
          </li>
        ))}
        {items.length === 0 && <li className="card p-6 text-center text-sm font-bold text-secondary-fg">No question matches. Clear a filter.</li>}
      </ol>
    </>
  );
}
