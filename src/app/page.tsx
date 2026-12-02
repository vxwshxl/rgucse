import Link from "next/link";
import { FileText, Layers, ListChecks, NotebookPen, Rocket } from "lucide-react";
import { Logo } from "@/components/logo";
import { Mascot } from "@/components/mascot";
import { SoundToggle, Stats, ThemeToggle } from "@/components/shell";
import { SubjectCards } from "@/components/subject-cards";
import { subjects } from "@/data/subjects";
import { abs, ld, SITE } from "@/lib/site";

const FEATURES = [
  { icon: ListChecks, title: "Answers sized to marks", text: "2 marks: definition + 2 points. 5 marks: definition, numbered points, diagram or table, conclusion." },
  { icon: FileText, title: "Model papers", text: "Full sets in the exam format: Q1 compulsory, then choose any two of three. Answers one tap away." },
  { icon: Layers, title: "Flash recall", text: "See the question, say the answer, reveal and grade yourself. Earn XP and keep the streak." },
  { icon: NotebookPen, title: "Revise sheet", text: "Every definition and every point heading on one scroll, for the last half hour before the exam." },
];

export default function Home() {
  const first = subjects.find((s) => s.ready)!;
  const structured = [
    { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: abs("/"), description: SITE.description, inLanguage: "en" },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: subjects.filter((s) => s.ready).map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(`/${s.id}`) })),
    },
  ];
  return (
    <div className="min-h-dvh">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(structured)} />
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-3">
          <Stats className="hidden sm:flex" />
          <div className="hidden w-40 md:block">
            <ThemeToggle compact />
          </div>
          <SoundToggle />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <section className="flex flex-col items-center gap-6 py-10 text-center sm:py-16">
          <Mascot mood="cheer" className="size-28 animate-float sm:size-32" />
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Ace every theory paper, <span className="text-primary">one answer at a time.</span>
          </h1>
          <p className="max-w-xl text-lg text-secondary-fg">
            rguCSE turns the important topics from class into exam-ready answers, model papers and quick recall drills for the end of 5th semester.
          </p>
          <Link
            href={`/${first.id}`}
            className="ledge flex items-center gap-2 rounded-2xl border-2 border-primary bg-accent-subtle px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-primary [--ledge:var(--ds-accent-ledge)]"
          >
            <Rocket className="size-5" /> {first.short} exam? {first.questions.length} answers ready
          </Link>
        </section>

        <h2 className="mb-1 text-xs font-extrabold uppercase tracking-widest text-secondary-fg">End of 5th semester</h2>
        <p className="mb-5 text-2xl font-extrabold">Exam timetable</p>
        <SubjectCards />

        <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="What's inside">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-5">
              <span className="mb-3 grid size-11 place-items-center rounded-xl bg-accent-subtle text-primary">
                <Icon className="size-6" />
              </span>
              <h2 className="text-base font-extrabold">{title}</h2>
              <p className="mt-1 text-sm text-secondary-fg">{text}</p>
            </div>
          ))}
        </section>

        <footer className="mt-16 border-t-2 border-border pt-6 text-center text-sm text-secondary-fg">
          Built by students for theory exams. Progress stays in your browser, with no account needed. Not an official university site.
        </footer>
      </main>
    </div>
  );
}
