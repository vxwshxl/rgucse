"use client";

import { Eye, EyeOff, Layers } from "lucide-react";
import { useState } from "react";
import { QuestionCard } from "./question-card";
import { useTopicProgress } from "./topic-path";
import { ButtonLink } from "./ui/button";
import { getSubject, type SubjectId } from "@/data/subjects";

/** All questions of a topic: answers open for studying, or folded for self-testing. */
export function TopicStudy({ subject, topic }: { subject: SubjectId; topic: string }) {
  const S = getSubject(subject)!;
  const qs = S.questions.filter((q) => q.topic === topic);
  const [show, setShow] = useState(true);
  const { known, total } = useTopicProgress(subject, topic);
  const groups = [
    { marks: 2 as const, title: "Short answers · 2 marks", qs: qs.filter((q) => q.marks === 2) },
    { marks: 5 as const, title: "Long answers · 5 marks", qs: qs.filter((q) => q.marks === 5) },
  ];
  return (
    <>
      <div className="print-hide sticky top-[108px] z-10 -mx-4 mt-6 flex flex-wrap items-center gap-2 bg-background/95 px-4 py-3 backdrop-blur lg:top-0">
        <div className="flex flex-1 items-center gap-3">
          <div className="h-3 w-32 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={known} aria-valuemin={0} aria-valuemax={total} aria-label="Answers learnt">
            <div className="h-full rounded-full bg-gold" style={{ width: `${total ? (known / total) * 100 : 0}%` }} />
          </div>
          <span className="text-xs font-extrabold text-secondary-fg">
            {known}/{total} learnt
          </span>
        </div>
        <button onClick={() => setShow((s) => !s)} aria-pressed={!show} className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted">
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />} {show ? "Self-test (hide answers)" : "Show all answers"}
        </button>
        <ButtonLink href={`/${subject}/recall?topic=${topic}`} size="sm" variant="secondary">
          <Layers className="size-4" /> Recall
        </ButtonLink>
      </div>
      {groups.map((g) => (
        <section key={g.marks} className="mt-6">
          <h2 className="mb-3 text-lg font-extrabold">{g.title}</h2>
          <div className="flex flex-col gap-3">
            {g.qs.map((q, i) => (
              <QuestionCard key={q.id + String(show)} subject={S} q={q} label={String(i + 1)} defaultOpen={show} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
