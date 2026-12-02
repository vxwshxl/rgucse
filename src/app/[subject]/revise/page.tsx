import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { Rich } from "@/components/rich";
import { getSubject } from "@/data/subjects";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[subject]/revise">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) return {};
  return pageMeta(`${S.name} last-minute revision sheet`, `One-page revision for ${S.name}: every definition and the point headings of every 5-mark answer.`, `/${subject}/revise`);
}

/** Everything on one scroll: definitions for the short answers, point headings for the long ones. */
export default async function RevisePage({ params }: PageProps<"/[subject]/revise">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) notFound();
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">{S.name}</p>
          <h1 className="text-3xl font-extrabold">Revise sheet</h1>
          <p className="mt-2 max-w-2xl text-secondary-fg">The last 30 minutes before the exam: read each definition once, and say the point headings of every long answer in order.</p>
        </div>
        <PrintButton />
      </div>

      <div className="mt-6 flex flex-col gap-5">
        {S.topics.map((t, ti) => {
          const qs = S.questions.filter((q) => q.topic === t.id);
          return (
            <section key={t.id} className="card overflow-hidden" aria-labelledby={`rv-${t.id}`}>
              <div className="flex items-center justify-between gap-3 px-5 py-3 text-white" style={{ background: `var(--ds-hue-${t.hue})` }}>
                <h2 id={`rv-${t.id}`} className="text-lg font-extrabold">
                  {ti + 1}. {t.title}
                </h2>
                <Link href={`/${subject}/topic/${t.id}`} className="print-hide text-xs font-extrabold uppercase tracking-wide underline-offset-2 hover:underline">
                  Full answers
                </Link>
              </div>
              <div className="grid gap-5 p-5 md:grid-cols-2">
                <div>
                  <h3 className="mb-2 text-xs font-extrabold uppercase tracking-widest text-secondary-fg">Definitions (2 marks)</h3>
                  <ul className="flex flex-col gap-2.5 text-sm leading-relaxed">
                    {qs
                      .filter((q) => q.marks === 2)
                      .map((q) => (
                        <li key={q.id}>
                          <p className="font-extrabold">
                            <Rich text={q.q} />
                          </p>
                          <p className="text-secondary-fg">
                            <Rich text={q.a.def} />
                          </p>
                        </li>
                      ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 text-xs font-extrabold uppercase tracking-widest text-secondary-fg">Point headings (5 marks)</h3>
                  <ul className="flex flex-col gap-3 text-sm leading-relaxed">
                    {qs
                      .filter((q) => q.marks === 5)
                      .map((q) => {
                        const heads = q.a.points?.map((p) => p[0]) ?? [];
                        const rows = !heads.length && q.a.table ? q.a.table.rows.map((r) => r[0]!) : [];
                        return (
                          <li key={q.id}>
                            <p className="font-extrabold">
                              <Rich text={q.q} />
                            </p>
                            {q.a.by && <p className="text-xs font-bold text-secondary-fg">Definition by {q.a.by}</p>}
                            {q.a.flow && <p className="mt-0.5 font-bold text-primary">{q.a.flow.join(" → ")}</p>}
                            {(heads.length > 0 || rows.length > 0) && (
                              <p className="mt-0.5 text-secondary-fg">
                                {(heads.length ? heads : rows).map((h, i) => (
                                  <span key={h}>
                                    <span className="font-extrabold text-foreground">{i + 1}.</span> {h}
                                    {i < (heads.length ? heads : rows).length - 1 ? " · " : ""}
                                  </span>
                                ))}
                              </p>
                            )}
                          </li>
                        );
                      })}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
