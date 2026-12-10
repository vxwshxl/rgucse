"use client";

import { Eye, EyeOff, PenLine } from "lucide-react";
import { useState } from "react";
import { PrintButton } from "./print-button";
import { QuestionCard } from "./question-card";
import { getSubject, type SubjectId } from "@/data/subjects";
import { cn } from "@/lib/utils";

const LETTERS = "abcdefgh";

export function Papers({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const papers = S.content!.papers;
  const [pid, setPid] = useState(papers[0]!.id);
  const [show, setShow] = useState(false);
  const paper = papers.find((p) => p.id === pid)!;
  const scheme = S.content!.scheme;

  return (
    <>
      <div className="print-hide sticky top-[108px] z-10 -mx-4 mt-6 flex flex-wrap items-center gap-2 bg-background/95 px-4 py-3 backdrop-blur lg:top-0">
        <div role="tablist" aria-label="Model papers" className="flex flex-1 gap-1 rounded-2xl border-2 border-border p-1">
          {papers.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={pid === p.id}
              onClick={() => {
                setPid(p.id);
                setShow(false);
              }}
              className={cn("h-10 flex-1 rounded-xl text-xs font-extrabold uppercase tracking-wide text-secondary-fg hover:bg-muted", pid === p.id && "bg-primary text-primary-foreground hover:bg-primary")}
            >
              Set {p.id.toUpperCase()}
            </button>
          ))}
        </div>
        <button onClick={() => setShow((s) => !s)} aria-pressed={show} className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted">
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {show ? "Hide answers" : "Show answers"}
        </button>
        <PrintButton />
      </div>

      <section className="card mt-4 p-5 text-center" aria-label="Paper header">
        <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">{paper.header ?? "End semester examination · 5th semester · model paper"}</p>
        <h2 className="mt-1 text-2xl font-extrabold">{S.name}</h2>
        <p className="mt-1 text-sm font-bold text-secondary-fg">
          {paper.title} · Full marks: {paper.total ?? scheme.total}
        </p>
        <p className="mt-3 text-xs font-bold text-secondary-fg">The figures in the margin indicate full marks for the questions. Question 1 is compulsory.</p>
      </section>

      <div className="mt-4 flex flex-col gap-6">
        {paper.sections.map((sec) => (
          <section key={sec.label} aria-labelledby={`${paper.id}-${sec.label}`}>
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-border pb-2">
              <h3 id={`${paper.id}-${sec.label}`} className="text-lg font-extrabold">
                {sec.label}. <span className="text-base font-bold text-secondary-fg">{sec.instruction}</span>
              </h3>
              <span className="rounded-full bg-accent-subtle px-2.5 py-0.5 text-xs font-extrabold text-primary tabular-nums">{sec.marks}</span>
            </div>
            <div className="flex flex-col gap-3">
              {sec.ids.map((id, i) => {
                const q = S.byId.get(id)!;
                return <QuestionCard key={`${paper.id}-${id}-${show}`} subject={S} q={q} label={`(${LETTERS[i]})`} defaultOpen={show} showTopic />;
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="card mt-8 flex gap-3 p-5">
        <PenLine className="mt-0.5 size-5 shrink-0 text-primary" />
        <div className="text-sm">
          <p className="font-extrabold">Practise it like the real paper</p>
          <p className="mt-1 text-secondary-fg">
            Keep answers hidden, write Q1 plus any two parts of Q2–Q5 on paper, then open each answer and tick what you missed. Mark the ones you got fully right with “I can write this”.
          </p>
        </div>
      </div>
    </>
  );
}
