import { notFound } from "next/navigation";
import { Papers } from "@/components/papers";
import { SchemeCard } from "@/components/side-rail";
import { getSubject, type SubjectId } from "@/data/subjects";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[subject]/papers">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) return {};
  return pageMeta(`${S.name} model question papers with answers`, `${S.content!.papers.length} model question papers for ${S.name} in the exam format (Q1 compulsory 2×5, then 5-mark questions), with full answers.`, `/${subject}/papers`);
}

export default async function PapersPage({ params }: PageProps<"/[subject]/papers">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) notFound();
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:py-10">
      <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">{S.name}</p>
      <h1 className="text-3xl font-extrabold">Model papers</h1>
      <p className="mt-2 text-secondary-fg">
        {S.content!.papers.length} sets in the exam format. Between them they cover every 5-mark question in the bank.
      </p>
      <SchemeCard subject={subject as SubjectId} className="print-hide mt-4" />
      <Papers subject={subject as SubjectId} />
    </div>
  );
}
