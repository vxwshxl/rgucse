import { notFound } from "next/navigation";
import { AppShell } from "@/components/shell";
import { getSubject, READY_IDS, type SubjectId } from "@/data/subjects";

export const dynamicParams = false;

export function generateStaticParams() {
  return READY_IDS.map((subject) => ({ subject }));
}

export default async function SubjectLayout({ children, params }: LayoutProps<"/[subject]">) {
  const { subject } = await params;
  if (!getSubject(subject)) notFound();
  return (
    <div className={`sub-${subject}`}>
      <AppShell subject={subject as SubjectId}>{children}</AppShell>
    </div>
  );
}
