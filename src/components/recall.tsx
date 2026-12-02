"use client";

import confetti from "canvas-confetti";
import { Crown, Eye, RotateCcw, X, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AnswerView } from "./answer";
import { Mascot } from "./mascot";
import { MarksBadge, XP_FOR } from "./question-card";
import { Rich } from "./rich";
import { useMounted } from "./shell";
import { Button } from "./ui/button";
import { Select } from "./ui/select";
import { getSubject, qKey, type SubjectId } from "@/data/subjects";
import { playSound } from "@/lib/sound";
import { useProgress } from "@/lib/store";
import { cn, shuffle } from "@/lib/utils";

const ROUND = 10;
type Marks = "all" | "2" | "5";

/** Flash recall: see the question, say the answer, reveal, grade yourself. */
export function Recall({ subject }: { subject: SubjectId }) {
  const S = getSubject(subject)!;
  const params = useSearchParams();
  const router = useRouter();
  const topic = S.topicById.has(params.get("topic") ?? "") ? params.get("topic")! : "all";
  const [marks, setMarks] = useState<Marks>("all");
  const [round, setRound] = useState(0);
  const mounted = useMounted();
  const setTopic = (t: string) => router.replace(t === "all" ? `/${subject}/recall` : `/${subject}/recall?topic=${t}`, { scroll: false });

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5 px-4 py-6 sm:px-6 lg:py-10">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">{S.name}</p>
        <h1 className="text-3xl font-extrabold">Recall</h1>
        <p className="mt-1 text-secondary-fg">Read the question, say the definition and the point headings out loud, then reveal and grade yourself honestly.</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <Select
          label="Topic"
          value={topic}
          onChange={setTopic}
          options={[{ value: "all", label: "All topics", hint: `${S.questions.length}` }, ...S.topics.map((t) => ({ value: t.id, label: t.title, hint: `${S.questions.filter((x) => x.topic === t.id).length}` }))]}
        />
        <div role="radiogroup" aria-label="Marks" className="flex gap-1 rounded-xl border-2 border-border p-1">
          {(["all", "2", "5"] as const).map((m) => (
            <button key={m} role="radio" aria-checked={marks === m} onClick={() => setMarks(m)} className={cn("h-9 flex-1 rounded-lg px-3 text-xs font-extrabold text-secondary-fg", marks === m && "bg-accent-subtle text-primary")}>
              {m === "all" ? "All" : `${m} marks`}
            </button>
          ))}
        </div>
      </div>

      {mounted ? (
        <Round key={`${topic}-${marks}-${round}`} subject={subject} topic={topic} marks={marks} onRestart={() => setRound((r) => r + 1)} />
      ) : (
        <div className="card grid min-h-64 place-items-center p-6">
          <Mascot mood="think" className="size-20 animate-float" />
        </div>
      )}
    </div>
  );
}

/** One round of up to ROUND cards. Re-keyed by the parent for a fresh deck. */
function Round({ subject, topic, marks, onRestart }: { subject: SubjectId; topic: string; marks: Marks; onRestart: () => void }) {
  const S = getSubject(subject)!;
  const setKnown = useProgress((s) => s.setKnown);
  const earnXp = useProgress((s) => s.earnXp);
  const knownMap = useProgress((s) => s.known);

  // Not-yet-learnt questions first, each half shuffled.
  const [deck, setDeck] = useState<string[]>(() => {
    const known = useProgress.getState().known;
    const pool = S.questions.filter((q) => (topic === "all" || q.topic === topic) && (marks === "all" || String(q.marks) === marks));
    const fresh = shuffle(pool.filter((q) => !known[qKey(subject, q.id)]));
    const old = shuffle(pool.filter((q) => known[qKey(subject, q.id)]));
    return [...fresh, ...old].slice(0, ROUND).map((q) => q.id);
  });
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [got, setGot] = useState(0);
  const [again, setAgain] = useState(0);

  const done = deck.length > 0 && i >= deck.length;
  useEffect(() => {
    if (!done) return;
    playSound("complete");
    earnXp(5);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.7 } });
  }, [done, earnXp]);

  const q = deck[i] ? S.byId.get(deck[i]!) : undefined;
  const isKnown = !!q && !!knownMap[qKey(subject, q.id)];
  const firstPass = deck.length - again;

  const grade = (ok: boolean) => {
    if (!q) return;
    if (ok) {
      setKnown(qKey(subject, q.id), true, XP_FOR[q.marks]);
      setGot((g) => g + 1);
      playSound("correct");
    } else {
      // See it again at the end of this round.
      setDeck((d) => [...d, q.id]);
      setAgain((a) => a + 1);
      playSound("wrong");
    }
    setRevealed(false);
    setI((n) => n + 1);
  };

  return (
    <>
      <div className="flex items-center gap-3">
        <Link href={`/${subject}`} aria-label="Quit recall" className="grid size-9 place-items-center rounded-lg text-secondary-fg hover:bg-muted">
          <X className="size-5" />
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={Math.min(i, deck.length)} aria-valuemin={0} aria-valuemax={deck.length} aria-label="Round progress">
          <div className="h-full rounded-full bg-primary transition-[width] duration-300 ease-quick" style={{ width: `${deck.length ? (Math.min(i, deck.length) / deck.length) * 100 : 0}%` }} />
        </div>
        <span className="text-sm font-extrabold tabular-nums text-secondary-fg">
          {Math.min(i, deck.length)}/{deck.length}
        </span>
      </div>

      {deck.length === 0 ? (
        <div className="card p-6 text-center text-sm font-bold text-secondary-fg">No questions for this filter.</div>
      ) : done ? (
        <div className="card flex animate-pop flex-col items-center gap-3 p-8 text-center">
          <Mascot mood="cheer" className="size-28" />
          <h2 className="text-2xl font-extrabold">Round complete!</h2>
          <p className="text-secondary-fg">
            {got} of {firstPass} recalled{again ? `, ${again} needed a second look` : " on the first try"}.
          </p>
          <p className="flex items-center gap-1.5 font-extrabold text-xp">
            <Zap className="size-5" fill="currentColor" /> XP earned for every answer you knew, +5 for finishing
          </p>
          <Button onClick={onRestart} className="mt-2">
            <RotateCcw className="size-4" /> Another round
          </Button>
        </div>
      ) : q ? (
        <article key={`${q.id}-${i}`} className="card animate-rise overflow-hidden">
          <div className="p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <MarksBadge marks={q.marks} />
              <span className="text-xs font-bold text-secondary-fg">{S.topicById.get(q.topic)?.title}</span>
              {isKnown && (
                <span className="flex items-center gap-1 text-xs font-extrabold text-gold-ledge dark:text-gold">
                  <Crown className="size-3.5" fill="currentColor" /> learnt
                </span>
              )}
            </div>
            <h2 className="text-xl font-extrabold leading-snug">
              <Rich text={q.q} />
            </h2>
            {!revealed && (
              <p className="mt-3 text-sm text-secondary-fg">
                {q.marks === 5 ? `Recall: the definition${q.a.flow ? ", the diagram" : ""} and ${q.a.points?.length ?? q.a.table?.rows.length ?? "the"} points.` : "Recall: the one-line definition and two key points."}
              </p>
            )}
          </div>
          {revealed ? (
            <div className="border-t-2 border-border bg-subtle p-5">
              <AnswerView a={q.a} />
            </div>
          ) : null}
          <div className="border-t-2 border-border p-4">
            {revealed ? (
              <div className="grid grid-cols-2 gap-3">
                <Button variant="secondary" size="lg" onClick={() => grade(false)}>
                  Again
                </Button>
                <Button size="lg" onClick={() => grade(true)}>
                  {isKnown ? "Got it" : `Got it · +${XP_FOR[q.marks]}`}
                </Button>
              </div>
            ) : (
              <Button size="lg" className="w-full" onClick={() => setRevealed(true)}>
                <Eye className="size-5" /> Show answer
              </Button>
            )}
          </div>
        </article>
      ) : null}
    </>
  );
}
