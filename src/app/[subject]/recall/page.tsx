import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageLoading } from "@/components/page-loading";
import { Recall } from "@/components/recall";
import { getSubject, type SubjectId } from "@/data/subjects";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[subject]/recall">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) return {};
  return { ...pageMeta(`${S.name} flash recall`, `Flashcard recall for ${S.name}: say the answer, reveal, grade yourself.`, `/${subject}/recall`), robots: { index: false } };
}

export default async function RecallPage({ params }: PageProps<"/[subject]/recall">) {
  const { subject } = await params;
  if (!getSubject(subject)) notFound();
  return (
    <Suspense fallback={<PageLoading />}>
      <Recall subject={subject as SubjectId} />
    </Suspense>
  );
}
