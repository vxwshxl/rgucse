import { notFound } from "next/navigation";
import { CrashCourse } from "@/components/crash-course";
import { getSubject, type SubjectId } from "@/data/subjects";
import { pageMeta } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[subject]/one-hour">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S) return {};
  return pageMeta(`${S.name} in 1 hour`, `Everything important for ${S.name} on one page: the most likely 5-mark answers and every 2-mark definition, in a 60-minute plan for 40+ out of 50.`, `/${subject}/one-hour`);
}

export default async function OneHourPage({ params }: PageProps<"/[subject]/one-hour">) {
  const { subject } = await params;
  const S = getSubject(subject);
  if (!S?.content?.crash) notFound();
  return <CrashCourse subject={subject as SubjectId} />;
}
