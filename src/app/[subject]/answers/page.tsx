import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlocks } from "@/components/answer";
import { PrintButton } from "@/components/print-button";
import { MarksBadge, PyqChip } from "@/components/question-card";
import { Rich } from "@/components/rich";
import { Visual } from "@/components/viz";
import { getSubject } from "@/data/subjects";
import type { Answer, Question } from "@/data/types";
import { pageMeta } from "@/lib/site";

/** The teacher's question bank in its own order; a subject without one lists every question, topic by topic. */
function listFor(S: NonNullable<ReturnType<typeof getSubject>>) {
  const bank = S.questions.filter((q) => q.bank).sort((a, b) => a.bank! - b.bank!);
  if (bank.length) return { qs: bank, fromBank: true };
  // Previous-year questions are listed first in the data, so keep its order.
  if (S.questions.some((q) => q.pyq)) return { qs: S.questions, fromBank: false };
  const order = new Map(S.topics.map((t, i) => [t.id, i]));
  return { qs: [...S.questions].sort((a, b) => order.get(a.topic)! - order.get(b.topic)!), fromBank: false };
}

const words = (s?: string) => (s ? s.split(/\s+/).filter(Boolean).length : 0);
function readWords(q: Question) {
  const a = q.a;
  if (q.marks === 2) return a.short ? words(a.short) : words(a.def) + (a.list ?? []).reduce((n, x) => n + words(x), 0) + (a.table ? [...a.table.head, ...a.table.rows.flat()].reduce((n, c) => n + words(c), 0) : 0);
  return words(a.def) + (a.points ?? []).reduce((n, [h, t]) => n + words(h) + words(t), 0) + (a.table ? [...a.table.head, ...a.table.rows.flat()].reduce((n, c) => n + words(c), 0) : 0) + (a.flow?.length ?? 0);
}

export async function generateMetadata({ params }: PageProps<"/[subject]/answers">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) return {};
  const { qs } = listFor(S);
  return pageMeta(`${S.name}: all ${qs.length} answers`, `Every ${S.name} question-bank question with its answer open: short 2-mark answers, 5-mark answers as a definition, numbered points, tables and diagrams.`, `/${subject}/answers`);
}

function AnswerTable({ t }: { t: NonNullable<Answer["table"]> }) {
  return (
    <div className="overflow-x-auto rounded-lg border-2 border-border">
      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
        <thead className="bg-muted">
          <tr>
            {t.head.map((h, i) => (
              <th key={i} className="px-2.5 py-1.5 font-extrabold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i} className="border-t-2 border-border align-top">
              {r.map((c, j) => (
                <td key={j} className={j === 0 && t.head.length > 2 ? "px-2.5 py-1.5 font-bold" : "px-2.5 py-1.5"}>
                  <Rich text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A 2-mark answer: the under-50-word version if there is one, else the definition and its points. */
function Short({ a }: { a: Answer }) {
  if (a.short)
    return (
      <div className="flex flex-col gap-2.5">
        <p className="rounded-lg border-l-4 border-(--ds-accent) bg-accent-subtle px-3 py-2 text-[15px] leading-relaxed">
          <Rich text={a.short} />
        </p>
        {a.visual && <Visual id={a.visual} />}
      </div>
    );
  return (
    <div className="flex flex-col gap-2.5 text-[15px] leading-relaxed">
      <p className="rounded-lg border-l-4 border-(--ds-accent) bg-accent-subtle px-3 py-2">
        <Rich text={a.def} />
      </p>
      {a.list && (
        <ul className="flex flex-col gap-1.5">
          {a.list.map((x) => (
            <li key={x} className="flex gap-2">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <Rich text={x} />
              </span>
            </li>
          ))}
        </ul>
      )}
      <CodeBlocks code={a.code} />
      {a.table && <AnswerTable t={a.table} />}
      {a.visual && <Visual id={a.visual} />}
    </div>
  );
}

function Long({ a }: { a: Answer }) {
  return (
    <div className="flex flex-col gap-2.5 text-[15px] leading-relaxed">
      <p className="rounded-lg border-l-4 border-(--ds-accent) bg-accent-subtle px-3 py-2">
        <Rich text={a.def} />
        {a.by && <span className="text-sm font-bold text-secondary-fg"> ({a.by})</span>}
      </p>
      {a.intro && (
        <p>
          <Rich text={a.intro} />
        </p>
      )}
      <CodeBlocks code={a.code} />
      {a.visual && <Visual id={a.visual} />}
      {a.flow && (
        <p className="text-sm font-extrabold text-primary">
          <span className="mr-1 text-[11px] uppercase tracking-widest text-secondary-fg">Draw:</span>
          {a.flow.join(" → ")}
        </p>
      )}
      {a.points && (
        <ol className="flex flex-col gap-1.5">
          {a.points.map(([h, t], i) => (
            <li key={h} className="flex gap-2.5">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-primary text-xs font-extrabold text-primary-foreground">{i + 1}</span>
              <p className="min-w-0">
                <strong className="font-extrabold">{h}:</strong> <Rich text={t} />
              </p>
            </li>
          ))}
        </ol>
      )}
      {a.table && <AnswerTable t={a.table} />}
      {a.end && (
        <p className="border-t-2 border-dashed border-border pt-2.5">
          <strong className="font-extrabold">Conclusion:</strong> <Rich text={a.end} />
        </p>
      )}
    </div>
  );
}

/** Every question with its answer already open, in the question bank's order: a straight read before the exam. */
export default async function AnswersPage({ params }: PageProps<"/[subject]/answers">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) notFound();
  const { qs, fromBank } = listFor(S);
  const two = qs.filter((q) => q.marks === 2).length;
  const pyqs = qs.filter((q) => q.pyq).length;
  const mins = Math.round(qs.reduce((n, q) => n + readWords(q), 0) / 220);
  const topic = new Map(S.topics.map((t) => [t.id, t]));
  const num = (q: Question, i: number) => (fromBank ? q.bank! : i + 1);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">{S.name}</p>
          <h1 className="text-3xl font-extrabold">All answers</h1>
          <p className="mt-2 max-w-2xl text-secondary-fg">
            {fromBank ? `All ${qs.length} question-bank questions, in the bank's order` : pyqs ? `All ${qs.length} questions: the ${pyqs} previous-year questions first, in paper order, then the rest` : `All ${qs.length} questions, topic by topic`}, answers open. {two} short (2-mark) answers, point-wise; {qs.length - two} long (5-mark) answers as a definition, numbered points and a conclusion, with every table, graph and diagram included. About <strong className="text-foreground">{mins} minutes</strong> to read straight through.
          </p>
        </div>
        <PrintButton />
      </div>

      <nav aria-label="Jump to a question" className="print-hide mt-5 flex flex-wrap gap-1.5">
        {qs.map((q, i) => (
          <a
            key={q.id}
            href={`#a-${num(q, i)}`}
            className={
              q.marks === 2
                ? "grid size-9 place-items-center rounded-lg border-2 border-border text-xs font-extrabold text-secondary-fg hover:bg-muted"
                : "grid size-9 place-items-center rounded-lg border-2 border-(--ds-accent) text-xs font-extrabold text-primary hover:bg-accent-subtle"
            }
          >
            {num(q, i)}
          </a>
        ))}
      </nav>

      <div className="mt-6 flex flex-col gap-4">
        {qs.map((q, i) => {
          const t = topic.get(q.topic);
          return (
            <article key={q.id} id={`a-${num(q, i)}`} className="card scroll-mt-28 p-4 sm:p-5 lg:scroll-mt-6" style={{ breakInside: "avoid" }}>
              <header className="mb-3 flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-sm font-extrabold tabular-nums">{num(q, i)}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-extrabold leading-snug sm:text-lg">
                    <Rich text={q.q} />
                  </h2>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-secondary-fg">
                    <MarksBadge marks={q.marks} />
                    {q.pyq && <PyqChip label={q.pyq} />}
                    {t && <span>{t.title}</span>}
                  </p>
                </div>
              </header>
              {q.marks === 2 ? (
                <Short a={q.a} />
              ) : (
                <Long a={q.a} />
              )}
              <Link
                href={`/${subject}/topic/${q.topic}#${q.id}`}
                className="print-hide mt-3 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wide text-primary underline-offset-2 hover:underline"
              >
                Open in topic <ArrowRight className="size-3.5" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
