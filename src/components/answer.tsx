import { ArrowRight, Quote } from "lucide-react";
import { Rich } from "./rich";
import { Visual } from "./viz";
import type { Answer } from "@/data/types";
import { cn } from "@/lib/utils";

/** Pseudo code / C code exactly as it should be written: monospaced, indentation kept, scrolls sideways on phones. */
export function CodeBlocks({ code }: { code?: [string, string][] }) {
  if (!code?.length) return null;
  return code.map(([title, text]) => (
    <figure key={title} aria-label={title}>
      <figcaption className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-secondary-fg">{title}</figcaption>
      <pre className="overflow-x-auto rounded-lg border-2 border-border bg-muted px-4 py-3 font-mono text-[13px] font-semibold leading-relaxed">
        <code>{text}</code>
      </pre>
    </figure>
  ));
}

/** An answer laid out the way it should go in the answer script: definition, points, diagram, conclusion. */
export function AnswerView({ a, compact }: { a: Answer; compact?: boolean }) {
  return (
    <div className={cn("flex flex-col leading-relaxed", compact ? "gap-2.5 text-sm" : "gap-4 text-[15px]")}>
      <div className={cn("rounded-xl border-l-4 border-(--ds-accent) bg-accent-subtle", compact ? "px-3 py-2" : "px-4 py-3")}>
        <p className="mb-1 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-primary">
          <Quote className="size-3.5" /> Definition
        </p>
        <p>
          <Rich text={a.def} />
        </p>
        {a.by && <p className="mt-1 text-sm font-bold text-secondary-fg">— {a.by}</p>}
      </div>

      {a.intro && (
        <p>
          <Rich text={a.intro} />
        </p>
      )}

      <CodeBlocks code={a.code} />

      {a.visual && <Visual id={a.visual} />}

      {a.flow && (
        <figure aria-label="Diagram">
          <figcaption className="mb-2 text-[11px] font-extrabold uppercase tracking-widest text-secondary-fg">Diagram (draw this)</figcaption>
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
            {a.flow.map((f, i) => (
              <li key={f} className="flex items-center gap-1.5">
                <span className="rounded-lg border-2 border-(--ds-accent) bg-elevated px-2.5 py-1 text-sm font-extrabold">{f}</span>
                {i < a.flow!.length - 1 && <ArrowRight className="size-4 shrink-0 text-primary" aria-hidden />}
              </li>
            ))}
          </ol>
        </figure>
      )}

      {a.points && (
        <ol className={cn("flex flex-col", compact ? "gap-1.5" : "gap-2.5")}>
          {a.points.map(([h, t], i) => (
            <li key={h} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-primary text-xs font-extrabold text-primary-foreground">{i + 1}</span>
              <p>
                <strong className="font-extrabold">{h}:</strong> <Rich text={t} />
              </p>
            </li>
          ))}
        </ol>
      )}

      {a.table && (
        <div className="overflow-x-auto rounded-xl border-2 border-border">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead className="bg-muted">
              <tr>
                {a.table.head.map((h, i) => (
                  <th key={i} className="px-3 py-2 font-extrabold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {a.table.rows.map((r, i) => (
                <tr key={i} className="border-t-2 border-border align-top">
                  {r.map((c, j) => (
                    <td key={j} className={j === 0 && a.table!.head.length > 2 ? "px-3 py-2 font-bold" : "px-3 py-2"}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {a.list && (
        <ul className="flex flex-col gap-1.5">
          {a.list.map((x) => (
            <li key={x} className="flex gap-2">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <Rich text={x} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {a.end && (
        <p className="border-t-2 border-dashed border-border pt-3">
          <strong className="font-extrabold">Conclusion:</strong> <Rich text={a.end} />
        </p>
      )}
    </div>
  );
}
