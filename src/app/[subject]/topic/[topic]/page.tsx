import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { plain } from "@/components/rich";
import { TopicStudy } from "@/components/topic-study";
import { getSubject, READY_IDS, subjects, type SubjectId } from "@/data/subjects";
import { abs, ld, pageMeta } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return subjects.filter((s) => READY_IDS.includes(s.id)).flatMap((s) => s.topics.map((t) => ({ subject: s.id, topic: t.id })));
}

export async function generateMetadata({ params }: PageProps<"/[subject]/topic/[topic]">) {
  const { subject, topic } = await params;
  const S = getSubject(subject);
  const T = S?.topicById.get(topic);
  if (!S || !T) return {};
  return pageMeta(`${T.title}: ${S.name} questions and answers`, `${T.title} (${S.name}): 2-mark and 5-mark questions with definition-first, point-wise answers. ${T.blurb}.`, `/${subject}/topic/${topic}`);
}

export default async function TopicPage({ params }: PageProps<"/[subject]/topic/[topic]">) {
  const { subject, topic } = await params;
  const S = getSubject(subject);
  const T = S?.topicById.get(topic);
  if (!S || !T) notFound();
  const i = S.topics.indexOf(T);
  const prev = S.topics[i - 1];
  const next = S.topics[i + 1];
  const qs = S.questions.filter((q) => q.topic === topic);
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qs.map((q) => ({ "@type": "Question", name: plain(q.q), acceptedAnswer: { "@type": "Answer", text: plain(q.a.def) } })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: S.name, item: abs(`/${subject}`) },
      { "@type": "ListItem", position: 2, name: T.title, item: abs(`/${subject}/topic/${topic}`) },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld([faq, crumbs])} />
      <Link href={`/${subject}`} className="print-hide mb-4 inline-flex items-center gap-1 text-sm font-extrabold text-secondary-fg hover:text-primary">
        <ChevronLeft className="size-4" /> {S.name}
      </Link>
      <p className="text-xs font-extrabold uppercase tracking-widest text-secondary-fg">
        Topic {i + 1} of {S.topics.length}
      </p>
      <h1 className="text-3xl font-extrabold">{T.title}</h1>
      <p className="mt-1 text-secondary-fg">{T.blurb}</p>

      <TopicStudy subject={subject as SubjectId} topic={topic} />

      <nav aria-label="Other topics" className="print-hide mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/${subject}/topic/${prev.id}`} className="card flex items-center gap-3 p-4 hover:bg-muted">
            <ChevronLeft className="size-5 text-primary" />
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wide text-secondary-fg">Previous</span>
              <span className="font-extrabold">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/${subject}/topic/${next.id}`} className="card flex items-center justify-end gap-3 p-4 text-right hover:bg-muted">
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wide text-secondary-fg">Next</span>
              <span className="font-extrabold">{next.title}</span>
            </span>
            <ChevronRight className="size-5 text-primary" />
          </Link>
        )}
      </nav>
    </div>
  );
}
