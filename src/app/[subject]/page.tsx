import { FileText, Layers } from "lucide-react";
import { notFound } from "next/navigation";
import { CountdownCard, SchemeCard, SideRail } from "@/components/side-rail";
import { TopicPath } from "@/components/topic-path";
import { ButtonLink } from "@/components/ui/button";
import { getSubject, type SubjectId } from "@/data/subjects";
import { abs, ld, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[subject]">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) return {};
  return pageMeta(
    `${S.name}: important questions with answers`,
    `${S.questions.length} important ${S.name} questions with definition-first, point-wise answers for 2 and 5 marks, model papers and a last-minute revise sheet.`,
    `/${subject}`,
  );
}

export default async function LearnPage({ params }: PageProps<"/[subject]">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) notFound();
  const id = subject as SubjectId;
  const course = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: S.name,
    description: `Important questions and answers for ${S.name}.`,
    url: abs(`/${id}`),
    provider: { "@type": "Organization", name: "rguCSE", url: abs("/") },
    educationalLevel: "Undergraduate",
    isAccessibleForFree: true,
    hasPart: S.topics.map((t) => ({ "@type": "LearningResource", name: t.title, url: abs(`/${id}/topic/${t.id}`) })),
  };
  return (
    <div className="mx-auto flex max-w-5xl gap-12 px-4 py-6 sm:px-6 lg:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(course)} />
      <div className="mx-auto w-full max-w-xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">
              5th semester · {S.questions.length} answers
            </p>
            <h1 className="text-3xl font-extrabold">{S.name}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={`/${id}/papers`} size="sm">
              <FileText className="size-4" /> Model papers
            </ButtonLink>
            <ButtonLink href={`/${id}/recall`} variant="secondary" size="sm">
              <Layers className="size-4" /> Recall
            </ButtonLink>
          </div>
        </div>
        <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:hidden">
          <CountdownCard subject={id} />
          <SchemeCard subject={id} />
        </div>
        <TopicPath subject={id} />
      </div>
      <div className="sticky top-6 hidden w-80 shrink-0 self-start xl:block">
        <SideRail subject={id} />
      </div>
    </div>
  );
}
