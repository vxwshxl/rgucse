// Content model for theory subjects. Strings support **bold** inline.

export type Hue = "green" | "blue" | "purple" | "orange" | "pink" | "teal" | "red" | "yellow";

/** An exam answer, laid out the way it should be written in the answer script. */
export type Answer = {
  /** Opening definition: the line to underline in the exam copy. */
  def: string;
  /** Who the definition is from, if it is a textbook quote. */
  by?: string;
  /** One-line lead-in after the definition. */
  intro?: string;
  /** Headed points: [heading, explanation]. */
  points?: [string, string][];
  /** Plain bullet points (short answers). */
  list?: string[];
  /** Code or pseudo code to copy as written: [caption, code with real line breaks and indentation]. */
  code?: [string, string][];
  /** A flow to draw as boxes and arrows. */
  flow?: string[];
  table?: { head: string[]; rows: string[][] };
  /** An interactive diagram or animation (see components/viz). */
  visual?: string;
  /** Closing line. */
  end?: string;
  /** The whole 2-mark answer in under 50 words, for the all-answers page. */
  short?: string;
};

export type Question = {
  id: string;
  topic: string;
  marks: 2 | 5;
  q: string;
  a: Answer;
  /** Its number in the teacher's question bank, when it comes from one. */
  bank?: number;
  /** Where it was asked in a previous-year paper, e.g. "End-sem 2026 · Q1(a)". */
  pyq?: string;
};

export type Topic = { id: string; title: string; hue: Hue; blurb: string };

/** One section of a model paper. */
export type PaperSection = {
  label: string;
  instruction: string;
  marks: string;
  ids: string[];
};

export type Paper = {
  id: string;
  title: string;
  sections: PaperSection[];
  /** Line above the subject name, eg. "End semester examination · 6th semester". */
  header?: string;
  /** Full marks when the paper differs from the subject's scheme (eg. a mid-sem). */
  total?: number;
};

export type SubjectContent = {
  topics: Topic[];
  questions: Question[];
  papers: Paper[];
  /** Marks scheme as given in class. */
  scheme: { total: number; time: string; rows: { label: string; calc: string; marks: number; note?: string }[] };
  /** The 1-hour plan: per topic, the long answers to learn first (most likely to be asked). */
  crash?: { must: Record<string, string[]> };
};
