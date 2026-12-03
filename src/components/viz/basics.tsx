"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { Box, Controls, Fig, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------ OS as a layer */
export function OsLayers() {
  const layers = [
    { t: "Users", d: "people, other machines", c: "var(--ds-hue-teal)" },
    { t: "Application programs", d: "browser, compiler, editor, games", c: "var(--ds-hue-blue)" },
    { t: "Operating system", d: "process · memory · file · device management, protection", c: "var(--ds-accent)" },
    { t: "Computer hardware", d: "CPU, memory, I/O devices", c: "var(--ds-hue-orange)" },
  ];
  return (
    <Fig title="Where the OS sits" hint="The OS is the intermediary: users never touch the hardware directly; they ask the OS through programs.">
      <div className="flex items-stretch gap-3">
        <div className="flex flex-1 flex-col gap-1.5">
          {layers.map((l, k) => (
            <div key={l.t} className={cn("animate-rise rounded-lg px-3 py-2 text-white", k === 2 && "ring-4 ring-(--ds-accent)/30")} style={{ background: l.c, animationDelay: `${k * 90}ms`, animationFillMode: "backwards" }}>
              <p className="text-sm font-extrabold">{l.t}</p>
              <p className="text-xs font-bold opacity-90">{l.d}</p>
            </div>
          ))}
        </div>
        <div className="flex w-16 flex-col items-center justify-between text-center text-[10px] font-extrabold uppercase text-secondary-fg">
          <span>
            Request <ArrowDown className="mx-auto size-4 animate-float text-primary" />
          </span>
          <span>
            <ArrowUp className="mx-auto size-4 animate-float text-primary" /> Result
          </span>
        </div>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Computer-system organisation */
export function Organisation() {
  const ctrls = [
    { c: "Disk controller", d: ["Disk", "Disk"] },
    { c: "USB controller", d: ["Keyboard", "Mouse", "Printer"] },
    { c: "Graphics adapter", d: ["Monitor"] },
  ];
  return (
    <Fig title="Computer-system organisation" hint="CPU and device controllers share the system bus to reach memory. Each controller has a local buffer; it interrupts the CPU when its I/O is done. Large transfers use DMA.">
      <div className="flex flex-col items-stretch gap-0">
        <div className="grid grid-cols-2 gap-6 px-4">
          <Box on color="var(--ds-accent)">
            CPU
            <span className="block text-[10px] font-bold opacity-90">registers · ALU · control unit · cache</span>
          </Box>
          <Box on color="var(--ds-hue-orange)">
            Main memory
            <span className="block text-[10px] font-bold opacity-90">programs & data being used</span>
          </Box>
        </div>
        <div className="grid grid-cols-2 gap-6 px-4">
          <span className="mx-auto h-4 w-1 bg-border-strong" />
          <span className="mx-auto h-4 w-1 bg-border-strong" />
        </div>
        <div className="relative">
          <div className="bus-stream h-3 rounded-full" />
          <span className="absolute -top-0.5 right-2 rounded bg-elevated px-1 text-[9px] font-extrabold uppercase text-primary">system bus</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {ctrls.map((c, k) => (
            <div key={c.c} className="flex flex-col items-center">
              <span className="h-4 w-1 bg-border-strong" />
              <Box className="w-full" color={pc(k + 1)}>
                {c.c}
              </Box>
              <span className="h-3 w-1 bg-border-strong" />
              <div className="flex flex-wrap justify-center gap-1">
                {c.d.map((d, i) => (
                  <span key={i} className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-extrabold text-secondary-fg">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Multiprogramming vs multiprocessing */
export function Multiprog() {
  const A = "var(--ds-hue-blue)";
  const B = "var(--ds-hue-green)";
  const C = "var(--ds-hue-orange)";
  const row = (cells: [string, string, number][]) => (
    <div className="flex h-8 overflow-hidden rounded-md border-2 border-border">
      {cells.map(([l, c, w], k) => (
        <div key={k} className="grid place-items-center border-r-2 border-background text-[10px] font-extrabold text-white last:border-r-0" style={{ flexGrow: w, flexBasis: 0, background: c }}>
          {l}
        </div>
      ))}
    </div>
  );
  return (
    <Fig title="One CPU switching vs many CPUs at once" hint="Multiprogramming = concurrency (interleaved on one CPU). Multiprocessing = parallelism (truly simultaneous on many CPUs).">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-xs font-extrabold">Multiprogramming · 1 CPU</p>
          <p className="mb-1 text-[10px] font-extrabold uppercase text-secondary-fg">CPU</p>
          {row([
            ["A", A, 2],
            ["B", B, 2],
            ["C", C, 1],
            ["A", A, 2],
            ["B", B, 1],
            ["C", C, 2],
          ])}
          <p className="mt-1.5 text-xs text-secondary-fg">When A waits for I/O, the CPU switches to B instead of sitting idle.</p>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-extrabold">Multiprocessing · 3 CPUs</p>
          <div className="flex flex-col gap-1">
            {[
              ["CPU 1", A, "A"],
              ["CPU 2", B, "B"],
              ["CPU 3", C, "C"],
            ].map(([n, c, l]) => (
              <div key={n} className="flex items-center gap-1.5">
                <span className="w-10 text-[10px] font-extrabold uppercase text-secondary-fg">{n}</span>
                <div className="grid h-6 flex-1 place-items-center rounded-md text-[10px] font-extrabold text-white" style={{ background: c }}>
                  {l} runs the whole time
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ System call: user mode → kernel mode */
const SYS = [
  { lane: "u", box: 0, t: "The program calls open(\"notes.txt\") from the C library (the API)." },
  { lane: "u", box: 1, t: "The library puts the system-call number in a register and executes a trap (software interrupt)." },
  { lane: "k", box: 0, t: "Trap: the mode bit flips 1 → 0, the CPU is now in kernel mode." },
  { lane: "k", box: 1, t: "The kernel uses the number to index the system-call table and finds the open() service routine." },
  { lane: "k", box: 2, t: "The routine checks permissions, opens the file and puts the result (a file descriptor) in a register." },
  { lane: "u", box: 2, t: "Return from trap: mode bit back to 1, the program continues in user mode with the descriptor." },
] as const;

export function SysCall() {
  const [p, ref] = usePlayer(SYS.length, { ms: 1500, start: "start" });
  const s = SYS[p.i]!;
  const user = ["user program: open()", "C library: trap", "resume with result"];
  const kern = ["trap handler", "system-call table", "service routine"];
  const lane = (name: string, bit: number, items: string[], me: "u" | "k") => (
    <div className={cn("rounded-xl border-2 p-2 transition-colors duration-300", s.lane === me ? "border-(--ds-accent) bg-accent-subtle" : "border-border")}>
      <p className="mb-1.5 flex justify-between text-[10px] font-extrabold uppercase text-secondary-fg">
        <span>{name}</span>
        <span className={cn("rounded px-1.5", s.lane === me && "bg-primary text-primary-foreground")}>mode bit = {bit}</span>
      </p>
      <div className="grid grid-cols-3 gap-1.5">
        {items.map((t, k) => (
          <Box key={t} on={s.lane === me && s.box === k}>
            {t}
          </Box>
        ))}
      </div>
    </div>
  );
  return (
    <Fig title="How a system call crosses into the kernel">
      <div ref={ref} className="flex flex-col gap-2">
        {lane("User mode", 1, user, "u")}
        <p className="text-center text-[10px] font-extrabold uppercase tracking-widest text-secondary-fg">⇅ trap / return from trap</p>
        {lane("Kernel mode", 0, kern, "k")}
        <Controls p={p}>
          <strong className="font-extrabold">{p.i + 1}.</strong> {s.t}
        </Controls>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Five-state process model */
const NODES = {
  New: { x: 70, y: 46 },
  Ready: { x: 190, y: 136 },
  Running: { x: 410, y: 136 },
  Waiting: { x: 300, y: 232 },
  Terminated: { x: 530, y: 46 },
} as const;
type N = keyof typeof NODES;
const EDGES: { id: string; from: N; to: N; d: string; label: string; lx: number; ly: number }[] = [
  { id: "admit", from: "New", to: "Ready", d: "M 104 62 L 160 116", label: "admitted", lx: 118, ly: 100 },
  { id: "dispatch", from: "Ready", to: "Running", d: "M 236 124 Q 300 88 364 124", label: "scheduler dispatch", lx: 300, ly: 92 },
  { id: "timeout", from: "Running", to: "Ready", d: "M 364 148 Q 300 184 236 148", label: "interrupt / time-out", lx: 300, ly: 182 },
  { id: "wait", from: "Running", to: "Waiting", d: "M 400 156 L 340 212", label: "I/O or event wait", lx: 410, ly: 196 },
  { id: "wake", from: "Waiting", to: "Ready", d: "M 262 212 L 202 156", label: "I/O or event done", lx: 190, ly: 196 },
  { id: "exit", from: "Running", to: "Terminated", d: "M 444 120 L 500 66", label: "exit", lx: 488, ly: 104 },
];
const TOUR: { at: N; edge?: string; t: string }[] = [
  { at: "New", t: "New: the process is being created (PCB allocated, program loaded)." },
  { at: "Ready", edge: "admit", t: "Admitted: it joins the ready queue, waiting only for the CPU." },
  { at: "Running", edge: "dispatch", t: "Dispatched: the scheduler gives it the CPU; its instructions execute." },
  { at: "Waiting", edge: "wait", t: "It asks for I/O (e.g. reading a file), so it blocks and gives up the CPU." },
  { at: "Ready", edge: "wake", t: "The I/O completes: it goes back to Ready (not straight to Running)." },
  { at: "Running", edge: "dispatch", t: "Dispatched again." },
  { at: "Ready", edge: "timeout", t: "Its time slice ends (timer interrupt): pre-empted back to Ready." },
  { at: "Running", edge: "dispatch", t: "Dispatched once more." },
  { at: "Terminated", edge: "exit", t: "It finishes (exit): the OS reclaims its memory and PCB." },
];

export function ProcessStates() {
  const [p, ref] = usePlayer(TOUR.length, { ms: 1400, start: "start" });
  const s = TOUR[p.i]!;
  const tok = NODES[s.at];
  return (
    <Fig title="Five-state process model">
      <div ref={ref}>
        <svg viewBox="0 0 600 270" className="w-full" role="img" aria-label="New to Ready (admitted), Ready to Running (dispatch), Running to Ready (interrupt), Running to Waiting (I/O wait), Waiting to Ready (I/O done), Running to Terminated (exit)">
          <defs>
            <marker id="ps-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="var(--ds-border-strong)" />
            </marker>
            <marker id="ps-arrow-on" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="var(--ds-accent)" />
            </marker>
          </defs>
          {EDGES.map((e) => {
            const on = e.id === s.edge;
            return (
              <g key={e.id}>
                <path d={e.d} fill="none" stroke={on ? "var(--ds-accent)" : "var(--ds-border-strong)"} strokeWidth={on ? 3.5 : 2} markerEnd={`url(#${on ? "ps-arrow-on" : "ps-arrow"})`} className={on ? "flow-dash" : undefined} />
                <text x={e.lx} y={e.ly} fontSize={10.5} fontWeight={800} textAnchor="middle" fill={on ? "var(--ds-accent)" : "currentColor"} className={on ? "" : "text-secondary-fg"}>
                  {e.label}
                </text>
              </g>
            );
          })}
          {(Object.keys(NODES) as N[]).map((n) => {
            const { x, y } = NODES[n];
            const on = n === s.at;
            return (
              <g key={n}>
                <rect x={x - 46} y={y - 18} width={92} height={36} rx={18} fill={on ? "var(--ds-accent)" : "var(--ds-bg-elevated)"} stroke={on ? "var(--ds-accent)" : "var(--ds-border-strong)"} strokeWidth={2.5} className="transition-colors duration-300" />
                <text x={x} y={y + 4.5} fontSize={13} fontWeight={800} textAnchor="middle" fill={on ? "var(--ds-accent-fg)" : "currentColor"}>
                  {n}
                </text>
              </g>
            );
          })}
          <g style={{ transform: `translate(${tok.x + 40}px, ${tok.y - 20}px)`, transition: "transform 600ms cubic-bezier(0.4,0,0.2,1)" }}>
            <circle r={11} fill="var(--ds-hue-orange)" stroke="var(--ds-bg-elevated)" strokeWidth={2.5} />
            <text y={4} fontSize={10} fontWeight={800} textAnchor="middle" fill="#fff">
              P
            </text>
          </g>
        </svg>
        <Controls p={p}>{s.t}</Controls>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Threads */
function Wave({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 16 60" className="h-14 w-4" aria-hidden>
      <path d="M8 2 C 14 10, 2 18, 8 26 S 14 42, 8 50 L 8 58" fill="none" stroke={c} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M4 52 L8 58 L12 52" fill="none" stroke={c} strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  );
}

export function Threads() {
  const shared = ["code", "data", "files"];
  const own = (k: number) => (
    <div key={k} className="flex flex-col items-center gap-1">
      <span className="w-full rounded-md border-2 px-1 py-0.5 text-center text-[10px] font-extrabold" style={{ borderColor: pc(k) }}>
        registers
      </span>
      <span className="w-full rounded-md border-2 px-1 py-0.5 text-center text-[10px] font-extrabold" style={{ borderColor: pc(k) }}>
        stack
      </span>
      <Wave c={pc(k)} />
    </div>
  );
  const proc = (title: string, n: number) => (
    <div className="flex-1 rounded-xl border-2 border-border p-2">
      <p className="mb-1.5 text-center text-xs font-extrabold">{title}</p>
      <div className="mb-2 grid grid-cols-3 gap-1">
        {shared.map((s) => (
          <span key={s} className="rounded-md bg-accent-subtle px-1 py-1 text-center text-[10px] font-extrabold text-primary">
            {s}
          </span>
        ))}
      </div>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>
        {Array.from({ length: n }, (_, k) => own(k))}
      </div>
    </div>
  );
  return (
    <Fig title="Single-threaded vs multithreaded process" hint="Threads of one process share code, data and open files; each thread has its own registers, program counter and stack.">
      <div className="flex flex-col gap-3 sm:flex-row">
        {proc("Single-threaded", 1)}
        {proc("Multithreaded (3 threads)", 3)}
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Context switch */
const CS_ROWS: { col: 0 | 1 | 2; t: string }[] = [
  { col: 0, t: "P0 is executing." },
  { col: 1, t: "Interrupt or system call → OS saves P0's state (PC, registers) into PCB0." },
  { col: 1, t: "OS reloads P1's state from PCB1. (CPU does no useful work here: pure overhead.)" },
  { col: 2, t: "P1 is executing; P0 is idle." },
  { col: 1, t: "Interrupt or system call → save state into PCB1." },
  { col: 1, t: "Reload state from PCB0." },
  { col: 0, t: "P0 resumes exactly where it stopped." },
];

export function ContextSwitch() {
  const [p, ref] = usePlayer(CS_ROWS.length, { ms: 1300, start: "start" });
  const cols = ["Process P0", "Operating system", "Process P1"];
  return (
    <Fig title="Context switch between two processes" hint="Switch time is overhead (typically microseconds). It depends on memory speed, number of registers and hardware support.">
      <div ref={ref}>
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-extrabold uppercase text-secondary-fg">
          {cols.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <div className="mt-1 flex flex-col gap-1">
          {CS_ROWS.map((r, k) => (
            <div key={k} className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((c) => (
                <div
                  key={c}
                  className={cn(
                    "h-6 rounded-md transition-all duration-300",
                    k > p.i ? "bg-muted/40" : r.col === c ? (c === 1 ? "bg-[repeating-linear-gradient(45deg,var(--ds-border-strong)_0_5px,var(--ds-bg-muted)_5px_10px)]" : "") : "bg-muted/40",
                    k === p.i && r.col === c && "ring-2 ring-(--ds-accent)",
                  )}
                  style={k <= p.i && r.col === c && c !== 1 ? { background: pc(c === 0 ? 0 : 2) } : undefined}
                >
                  {k <= p.i && r.col === c && <span className="text-[10px] font-extrabold leading-6 text-white mix-blend-normal">{c === 1 ? "" : "executing"}</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
        <Controls p={p}>{CS_ROWS[p.i]!.t}</Controls>
      </div>
    </Fig>
  );
}
