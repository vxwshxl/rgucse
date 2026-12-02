import { notFound } from "next/navigation";
import { Bank } from "@/components/bank";
import { getSubject, type SubjectId } from "@/data/subjects";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[subject]/bank">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) return {};
  return pageMeta(`${S.name} question bank`, `All ${S.questions.length} important ${S.name} questions (2 and 5 marks) with point-wise answers. Filter by topic and marks, search, and print.`, `/${subject}/bank`);
}

export default async function BankPage({ params }: PageProps<"/[subject]/bank">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) notFound();
  const two = S.questions.filter((q) => q.marks === 2).length;
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:py-10">
      <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">{S.name}</p>
      <h1 className="text-3xl font-extrabold">Question bank</h1>
      <p className="mt-2 text-secondary-fg">
        {two} short (2-mark) and {S.questions.length - two} long (5-mark) questions from the important topics. Every answer opens with a definition, then numbered points.
      </p>
      <Bank subject={subject as SubjectId} />
    </div>
  );
}
