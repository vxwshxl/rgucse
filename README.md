# rguCSE

Theory exam prep for the end of 5th semester CSE, in the same game-like UI as [rguLAB](https://rgulab.vercel.app). There is no backend: progress (XP, streak, answers learnt) lives in the browser's `localStorage`.

| Date | Subject | Status |
|------|---------|--------|
| Dec 3 | Principles of Management | Ready: 10 topics, 96 answers, 4 model papers |
| Dec 4 | Operating System | Coming soon |
| Dec 7 | Data Science | Coming soon |
| Dec 9 | Data Communication | Coming soon |
| Dec 10 | Prompt Engineering | Coming soon |
| Dec 11 | Design & Analysis of Algorithm | Coming soon |

Each ready subject has:

- **Learn**: the important topics from class as a path; each topic page lists its 2-mark and 5-mark questions with answers.
- **Question bank**: every question, filterable by topic and marks, searchable and printable.
- **Model papers**: full sets in the exam format (Q1 compulsory 2 × 5; Q2–Q5 answer any two of three, 5 marks each).
- **Recall**: flashcards that put unlearnt questions first and bring "Again" cards back at the end of the round.
- **Revise sheet**: every definition and every 5-mark point heading on one page.

Answers are written to the marks: 2 marks is a definition plus 2 points; 5 marks is a definition, 6–8 headed points, a diagram or table where it earns marks, and a conclusion.

## Run it

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build && pnpm start
```

## Add a subject

1. Write `src/data/subjects/<id>.ts` exporting a `SubjectContent` (see `src/data/types.ts` and `pom.ts`).
2. Attach it as `content` on the subject's row in `src/data/subjects/index.ts`.

Routes, the sitemap and the home timetable pick it up automatically.

Not an official university site.
