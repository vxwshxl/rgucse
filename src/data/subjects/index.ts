// The END-of-5th-semester theory exams, in date order. Subjects without content show as "coming soon".
import type { Hue, Question, SubjectContent, Topic } from "../types";
import { daa } from "./daa";
import { dc } from "./dc";
import { ds } from "./ds";
import { os } from "./os";
import { pe } from "./pe";
import { pom } from "./pom";

export type SubjectId = "pom" | "os" | "ds" | "dc" | "pe" | "daa";

type Meta = { id: SubjectId; name: string; short: string; date: string; hue: Hue; content?: SubjectContent };

const META: Meta[] = [
  { id: "pom", name: "Principles of Management", short: "PoM", date: "2026-12-03", hue: "blue", content: pom },
  { id: "os", name: "Operating System", short: "OS", date: "2026-12-04", hue: "purple", content: os },
  { id: "ds", name: "Data Science", short: "DS", date: "2026-12-07", hue: "green", content: ds },
  { id: "dc", name: "Data Communication", short: "DC", date: "2026-12-09", hue: "teal", content: dc },
  { id: "pe", name: "Prompt Engineering", short: "PE", date: "2026-12-10", hue: "pink", content: pe },
  { id: "daa", name: "Design & Analysis of Algorithm", short: "DAA", date: "2026-12-11", hue: "orange", content: daa },
];

export type Subject = Meta & {
  ready: boolean;
  topics: Topic[];
  questions: Question[];
  byId: Map<string, Question>;
  topicById: Map<string, Topic>;
};

export const subjects: Subject[] = META.map((m) => {
  const topics = m.content?.topics ?? [];
  const questions = m.content?.questions ?? [];
  return {
    ...m,
    ready: !!m.content,
    topics,
    questions,
    byId: new Map(questions.map((q) => [q.id, q])),
    topicById: new Map(topics.map((t) => [t.id, t])),
  };
});

export const READY_IDS = subjects.filter((s) => s.ready).map((s) => s.id);

export const getSubject = (id: string) => subjects.find((s) => s.id === id && s.ready);

/** Progress key for a question, so ids never collide across subjects. */
export const qKey = (s: SubjectId, qid: string) => `${s}:${qid}`;

/** "Thu, 3 Dec" from an ISO date, without timezone drift. */
export function examDay(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y!, m! - 1, d!).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}
