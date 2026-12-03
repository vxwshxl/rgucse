"use client";

import { FileText, Folder, X } from "lucide-react";
import { useState } from "react";
import { Controls, Fig, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------ File attributes & operations */
export function FileAttrs() {
  const attrs = [
    ["Name", "notes.txt", "human-readable name"],
    ["Identifier", "inode #1043", "unique number inside the file system"],
    ["Type", "text (.txt)", "tells the OS how to treat it"],
    ["Location", "blocks 220–223", "where it is on disk"],
    ["Size", "4 KB", "current (and maximum) size"],
    ["Protection", "rw-r--r--", "who can read / write / execute"],
    ["Owner", "vee", "user and group"],
    ["Time & date", "created · modified · accessed", "for security and usage tracking"],
  ];
  const ops = ["create", "open", "write", "read", "reposition (seek)", "truncate", "close", "delete"];
  return (
    <Fig title="A file's attributes, as the OS keeps them (in its FCB / inode)">
      <div className="overflow-hidden rounded-lg border-2 border-border">
        <div className="flex items-center gap-2 bg-muted px-3 py-2 text-sm font-extrabold">
          <FileText className="size-4 text-primary" /> notes.txt · Properties
        </div>
        <dl className="grid text-xs sm:grid-cols-2">
          {attrs.map(([k, v, d]) => (
            <div key={k} className="flex gap-2 border-t-2 border-border px-3 py-1.5">
              <dt className="w-20 shrink-0 font-extrabold text-primary">{k}</dt>
              <dd className="min-w-0">
                <span className="font-mono font-bold">{v}</span>
                <span className="block text-[10px] text-secondary-fg">{d}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mb-1 mt-3 text-[10px] font-extrabold uppercase text-secondary-fg">Operations (each is a system call)</p>
      <div className="flex flex-wrap gap-1">
        {ops.map((o, k) => (
          <span key={o} className="rounded-md px-2 py-1 font-mono text-[11px] font-extrabold text-white" style={{ background: pc(k) }}>
            {o}()
          </span>
        ))}
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Access methods */
type Acc = "seq" | "direct" | "index";
const ACC: Record<Acc, { at: number; t: string; idx?: string }[]> = {
  seq: [
    { at: 0, t: "Open: the file pointer is at record 0." },
    { at: 1, t: "read next → record 0 is read, pointer moves to 1." },
    { at: 2, t: "read next → record 1, pointer moves to 2." },
    { at: 3, t: "read next → record 2. Always in order, like a tape." },
    { at: 0, t: "reset (rewind) → back to record 0. To reach record 7 you must pass 0–6." },
  ],
  direct: [
    { at: 7, t: "read(7): jump straight to record 7 (block = start + 7 × record size)." },
    { at: 2, t: "read(2): jump back to record 2, no need to pass anything." },
    { at: 5, t: "write(5): any record, any order, like a disk. Used by databases." },
  ],
  index: [
    { at: -1, idx: "Ravi", t: "Search the index (small, sorted, kept in memory) for key 'Ravi'." },
    { at: 6, idx: "Ravi", t: "Index entry Ravi → record 6. Jump straight to it." },
    { at: -1, idx: "Asha", t: "Key 'Asha' → index lookup …" },
    { at: 1, idx: "Asha", t: "… → record 1. Index first, then direct access." },
  ],
};
const INDEX: [string, number][] = [
  ["Asha", 1],
  ["Dev", 3],
  ["Ravi", 6],
  ["Zoya", 8],
];

export function Access() {
  const [m, setM] = useState<Acc>("seq");
  return (
    <Fig title="File access methods">
      <Seg
        label="Method"
        value={m}
        onChange={setM}
        options={[
          { v: "seq", l: "Sequential" },
          { v: "direct", l: "Direct" },
          { v: "index", l: "Indexed" },
        ]}
      />
      <AccessRun key={m} m={m} />
    </Fig>
  );
}

function AccessRun({ m }: { m: Acc }) {
  const steps = ACC[m];
  const [p, ref] = usePlayer(steps.length, { ms: 1300, start: "start" });
  const s = steps[p.i]!;
  return (
    <div ref={ref}>
      {m === "index" && (
        <div className="mb-2 flex flex-wrap gap-1">
          {INDEX.map(([k, r]) => (
            <span key={k} className={cn("rounded-md border-2 px-2 py-0.5 font-mono text-[11px] font-extrabold", s.idx === k ? "border-(--ds-accent) bg-accent-subtle text-primary" : "border-border")}>
              {k} → {r}
            </span>
          ))}
        </div>
      )}
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: 10 }, (_, k) => (
          <div key={k} className="flex flex-col items-center gap-0.5">
            <span className={cn("grid h-9 w-full place-items-center rounded-md text-[11px] font-extrabold transition-all duration-300", k === s.at ? "scale-110 bg-primary text-primary-foreground" : "bg-muted text-secondary-fg")}>R{k}</span>
            <span className={cn("text-xs text-primary transition-opacity", k === s.at ? "opacity-100" : "opacity-0")}>▲</span>
          </div>
        ))}
      </div>
      <Controls p={p}>{s.t}</Controls>
    </div>
  );
}

/* ------------------------------------------------------------ Directory structures */
type Node = { id: string; l: string; x: number; y: number; dir?: boolean };
type Tree = { nodes: Node[]; edges: [string, string][]; note: string };
const T = (nodes: Node[], edges: [string, string][], note: string): Tree => ({ nodes, edges, note });
const DIRS: Record<string, Tree> = {
  single: T(
    [
      { id: "r", l: "directory", x: 210, y: 30, dir: true },
      ...["cat", "bo", "a", "test", "data", "mail"].map((l, k) => ({ id: l, l, x: 50 + k * 64, y: 120 })),
    ],
    ["cat", "bo", "a", "test", "data", "mail"].map((l) => ["r", l] as [string, string]),
    "One directory for everyone. Simple, but every file needs a unique name and there is no grouping.",
  ),
  two: T(
    [
      { id: "m", l: "MFD", x: 210, y: 24, dir: true },
      { id: "u1", l: "user1", x: 90, y: 90, dir: true },
      { id: "u2", l: "user2", x: 330, y: 90, dir: true },
      { id: "a1", l: "cat", x: 40, y: 160 },
      { id: "a2", l: "test", x: 100, y: 160 },
      { id: "a3", l: "data", x: 160, y: 160 },
      { id: "b1", l: "test", x: 290, y: 160 },
      { id: "b2", l: "mail", x: 360, y: 160 },
    ],
    [
      ["m", "u1"],
      ["m", "u2"],
      ["u1", "a1"],
      ["u1", "a2"],
      ["u1", "a3"],
      ["u2", "b1"],
      ["u2", "b2"],
    ],
    "Master file directory → one user file directory per user. Two users can both have 'test'. Path = user/file.",
  ),
  tree: T(
    [
      { id: "root", l: "/", x: 210, y: 22, dir: true },
      { id: "bin", l: "bin", x: 80, y: 82, dir: true },
      { id: "home", l: "home", x: 210, y: 82, dir: true },
      { id: "etc", l: "etc", x: 340, y: 82, dir: true },
      { id: "ls", l: "ls", x: 50, y: 150 },
      { id: "cp", l: "cp", x: 110, y: 150 },
      { id: "vee", l: "vee", x: 180, y: 150, dir: true },
      { id: "ana", l: "ana", x: 250, y: 150, dir: true },
      { id: "os", l: "os.pdf", x: 180, y: 210 },
      { id: "pw", l: "passwd", x: 340, y: 150 },
    ],
    [
      ["root", "bin"],
      ["root", "home"],
      ["root", "etc"],
      ["bin", "ls"],
      ["bin", "cp"],
      ["home", "vee"],
      ["home", "ana"],
      ["vee", "os"],
      ["etc", "pw"],
    ],
    "Tree of any depth: subdirectories, absolute paths (/home/vee/os.pdf) and relative paths. Used by most OSs.",
  ),
  graph: T(
    [
      { id: "root", l: "/", x: 210, y: 22, dir: true },
      { id: "vee", l: "vee", x: 110, y: 90, dir: true },
      { id: "ana", l: "ana", x: 310, y: 90, dir: true },
      { id: "n1", l: "notes", x: 60, y: 165 },
      { id: "sh", l: "project", x: 210, y: 165, dir: true },
      { id: "n2", l: "todo", x: 360, y: 165 },
    ],
    [
      ["root", "vee"],
      ["root", "ana"],
      ["vee", "n1"],
      ["vee", "sh"],
      ["ana", "sh"],
      ["ana", "n2"],
    ],
    "Acyclic graph: a shared file or folder ('project') appears in two directories via links, without cycles.",
  ),
};

export function Dirs() {
  const [k, setK] = useState("tree");
  const t = DIRS[k]!;
  const at = (id: string) => t.nodes.find((n) => n.id === id)!;
  return (
    <Fig title="Directory structures" hint={t.note}>
      <Seg
        label="Structure"
        value={k}
        onChange={setK}
        options={[
          { v: "single", l: "Single-level" },
          { v: "two", l: "Two-level" },
          { v: "tree", l: "Tree" },
          { v: "graph", l: "Acyclic graph" },
        ]}
      />
      <svg key={k} viewBox="0 0 420 235" className="mx-auto w-full max-w-md animate-pop" role="img" aria-label={t.note}>
        {t.edges.map(([a, b]) => {
          const A = at(a);
          const B = at(b);
          const shared = k === "graph" && b === "sh";
          return <line key={a + b} x1={A.x} y1={A.y + 12} x2={B.x} y2={B.y - 12} stroke={shared ? "var(--ds-accent)" : "var(--ds-border-strong)"} strokeWidth={shared ? 3 : 2} className={shared ? "flow-dash" : undefined} />;
        })}
        {t.nodes.map((n) => (
          <g key={n.id}>
            <rect x={n.x - 30} y={n.y - 12} width={60} height={24} rx={n.dir ? 6 : 12} fill={n.dir ? "var(--ds-accent)" : "var(--ds-bg-elevated)"} stroke={n.dir ? "var(--ds-accent)" : "var(--ds-border-strong)"} strokeWidth={2} />
            <text x={n.x} y={n.y + 4} fontSize={11} fontWeight={800} textAnchor="middle" fill={n.dir ? "var(--ds-accent-fg)" : "currentColor"}>
              {n.l}
            </text>
          </g>
        ))}
      </svg>
      <p className="flex justify-center gap-3 text-[10px] font-extrabold uppercase text-secondary-fg">
        <span className="flex items-center gap-1">
          <Folder className="size-3.5 text-primary" /> directory
        </span>
        <span className="flex items-center gap-1">
          <FileText className="size-3.5" /> file
        </span>
      </p>
    </Fig>
  );
}

/* ------------------------------------------------------------ Disk-block grid (allocation & free space) */
function Grid({ n = 32, cols = 8, color, label, pulse }: { n?: number; cols?: number; color: (b: number) => string | null; label?: (b: number) => string | null; pulse?: number }) {
  return (
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
      {Array.from({ length: n }, (_, b) => {
        const c = color(b);
        return (
          <div key={b} className={cn("relative flex h-9 flex-col items-center justify-center rounded-md border-2 text-[10px] font-extrabold transition-all duration-300", c ? "border-transparent text-white" : "border-border text-secondary-fg", pulse === b && "z-10 scale-110 ring-2 ring-foreground")} style={c ? { background: c } : undefined}>
            <span>{b}</span>
            {label?.(b) && <span className="text-[8px] leading-none opacity-90">{label(b)}</span>}
          </div>
        );
      })}
    </div>
  );
}

type Alloc = "contig" | "linked" | "indexed";
const JEEP = [9, 16, 1, 10, 25];

export function AllocMethods() {
  const [m, setM] = useState<Alloc>("contig");
  return (
    <Fig title="File allocation on a 32-block disk">
      <Seg
        label="Method"
        value={m}
        onChange={setM}
        options={[
          { v: "contig", l: "Contiguous" },
          { v: "linked", l: "Linked" },
          { v: "indexed", l: "Indexed" },
        ]}
      />
      <AllocRun key={m} m={m} />
    </Fig>
  );
}

function AllocRun({ m }: { m: Alloc }) {
  const chain = m === "contig" ? [19, 20, 21, 22, 23, 24] : m === "linked" ? JEEP : [19, ...JEEP];
  const [p, ref] = usePlayer(chain.length, { ms: 800, start: "start" });
  const seen = new Set(chain.slice(0, p.i + 1));
  const C = "var(--ds-accent)";
  const other = (b: number) => (m === "contig" ? (b < 2 ? pc(1) : b >= 14 && b < 17 ? pc(2) : null) : null);
  const entry = m === "contig" ? "mail · start 19 · length 6" : m === "linked" ? "jeep · start 9 · end 25" : "jeep · index block 19";
  const text =
    m === "contig"
      ? `Block ${chain[p.i]}: the file's blocks sit side by side (19–24), so reading block i is just start + i. Fast, but needs one free run of 6 blocks.`
      : m === "linked"
        ? `Block ${chain[p.i]}${p.i < chain.length - 1 ? ` holds a pointer to block ${chain[p.i + 1]}` : " holds −1 (end of file)"}. Blocks can be anywhere, but to reach the 5th you must follow 4 pointers.`
        : p.i === 0
          ? "Block 19 is the index block: it lists every data block of the file: 9, 16, 1, 10, 25."
          : `Entry ${p.i} of the index → block ${chain[p.i]}. Any block is reachable in one lookup (direct access), at the cost of one extra block for the index.`;
  return (
    <div ref={ref}>
      <p className="mb-2 inline-block rounded-md bg-muted px-2 py-1 font-mono text-[11px] font-extrabold">Directory entry: {entry}</p>
      <Grid
        color={(b) => (seen.has(b) ? (m === "indexed" && b === 19 ? "var(--ds-hue-orange)" : C) : other(b))}
        label={(b) => {
          if (!seen.has(b)) return null;
          if (m === "linked") {
            const k = JEEP.indexOf(b);
            return k < JEEP.length - 1 ? `→${JEEP[k + 1]}` : "end";
          }
          if (m === "indexed" && b === 19) return "index";
          return null;
        }}
        pulse={chain[p.i]}
      />
      {m === "indexed" && (
        <p className="mt-2 flex flex-wrap items-center gap-1 font-mono text-[11px] font-extrabold">
          <span className="rounded-md px-2 py-0.5 text-white" style={{ background: "var(--ds-hue-orange)" }}>
            index block 19
          </span>
          {JEEP.map((b, k) => (
            <span key={b} className={cn("rounded-md px-2 py-0.5", k < p.i ? "bg-primary text-primary-foreground" : "bg-muted")}>
              {b}
            </span>
          ))}
        </p>
      )}
      <Controls p={p}>{text}</Controls>
    </div>
  );
}

/* ------------------------------------------------------------ Free-space management */
type Free = "bits" | "list" | "group" | "count";
const FREE = [2, 3, 4, 5, 8, 9, 10, 11, 12, 13];

export function FreeSpace() {
  const [m, setM] = useState<Free>("bits");
  const isFree = (b: number) => FREE.includes(b);
  const groups = [
    [2, 3, 4, 5],
    [8, 9, 10, 11],
    [12, 13],
  ];
  const info: Record<Free, React.ReactNode> = {
    bits: (
      <>
        <p className="font-mono text-sm font-extrabold tracking-[0.25em]">
          {Array.from({ length: 16 }, (_, b) => (
            <span key={b} className={isFree(b) ? "text-primary" : "text-secondary-fg"}>
              {isFree(b) ? 1 : 0}
            </span>
          ))}
        </p>
        <p className="mt-1">One bit per block: 1 = free, 0 = allocated. Finding the first free block is a quick bit scan; needs n/8 bytes of memory.</p>
      </>
    ),
    list: <p>The first free block (2) is kept in a special pointer; each free block stores the address of the next: 2 → 3 → 4 → 5 → 8 → 9 → … → 13. No extra space, but walking the list is slow.</p>,
    group: <p>The first free block stores the addresses of the next n free blocks (here n = 3: block 2 holds 3, 4, 5); the last of those (5) holds the next group (8, 9, 10…). Many free blocks found at once.</p>,
    count: (
      <>
        <p className="font-mono text-sm font-extrabold">(2, 4) · (8, 6)</p>
        <p className="mt-1">Free blocks often come in runs, so store (first block, count): 4 free from 2, 6 free from 8. Very short list.</p>
      </>
    ),
  };
  return (
    <Fig title="Free-space management · disk of 16 blocks" hint="Fifth technique, space maps (ZFS): free space is tracked per region as a log of allocations and frees, merged when loaded.">
      <Seg
        label="Technique"
        value={m}
        onChange={setM}
        options={[
          { v: "bits", l: "Bit vector" },
          { v: "list", l: "Linked list" },
          { v: "group", l: "Grouping" },
          { v: "count", l: "Counting" },
        ]}
      />
      <Grid
        n={16}
        cols={8}
        color={(b) => (isFree(b) ? (m === "group" ? pc(groups.findIndex((g) => g.includes(b)) + 1) : "var(--ds-hue-green)") : null)}
        label={(b) => {
          if (!isFree(b)) return "used";
          if (m === "bits") return "1";
          if (m === "list") {
            const k = FREE.indexOf(b);
            return k < FREE.length - 1 ? `→${FREE[k + 1]}` : "end";
          }
          if (m === "group" && (b === 2 || b === 5)) return b === 2 ? "3,4,5" : "8,9,10";
          if (m === "count" && (b === 2 || b === 8)) return b === 2 ? "×4" : "×6";
          return null;
        }}
      />
      <div key={m} className="mt-2 animate-rise rounded-lg bg-subtle px-3 py-2 text-sm leading-snug">
        {info[m]}
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ RAID levels */
type Raid = "0" | "1" | "5";
const RAID: Record<Raid, { disks: string[][]; ok: string; bad: string; note: string }> = {
  "0": {
    disks: [
      ["A1", "A4", "A7"],
      ["A2", "A5", "A8"],
      ["A3", "A6", "A9"],
    ],
    note: "Striping: blocks spread across disks, read/written in parallel. Fastest, all capacity usable, NO redundancy.",
    ok: "All disks fine: 3× the speed of one disk.",
    bad: "One disk failed → every file loses a third of its blocks. ALL DATA LOST.",
  },
  "1": {
    disks: [
      ["A1", "A2", "A3"],
      ["A1", "A2", "A3"],
    ],
    note: "Mirroring: every block is written to two disks. Reads can use either. Costs 50% of capacity.",
    ok: "Both disks hold identical copies.",
    bad: "One disk failed → the mirror still has everything. No data lost; replace the disk and copy back.",
  },
  "5": {
    disks: [
      ["A1", "B1", "Cp"],
      ["A2", "Bp", "C1"],
      ["Ap", "B2", "C2"],
    ],
    note: "Block striping with distributed parity: Ap = A1 ⊕ A2. Parity rotates across disks so no single parity disk is a bottleneck. Loses 1 disk of capacity.",
    ok: "Data + parity spread over all disks.",
    bad: "One disk failed → each missing block = XOR of the surviving blocks in its row. Rebuilt, no data lost (survives one failure).",
  },
};

export function RaidLevels() {
  const [lv, setLv] = useState<Raid>("5");
  const [fail, setFail] = useState(false);
  const r = RAID[lv];
  return (
    <Fig title="RAID levels" hint={r.note}>
      <Seg
        label="Level"
        value={lv}
        onChange={(v) => {
          setLv(v);
          setFail(false);
        }}
        options={[
          { v: "0", l: "RAID 0" },
          { v: "1", l: "RAID 1" },
          { v: "5", l: "RAID 5" },
        ]}
      />
      <div className="flex justify-center gap-3">
        {r.disks.map((d, k) => {
          const dead = fail && k === 1;
          return (
            <div key={`${lv}-${k}`} className={cn("relative flex w-20 animate-pop flex-col gap-1 rounded-xl border-2 p-1.5 transition-opacity duration-300", dead ? "border-danger opacity-40" : "border-border")}>
              <p className="text-center text-[10px] font-extrabold uppercase text-secondary-fg">Disk {k + 1}</p>
              {d.map((b) => (
                <span
                  key={b}
                  className={cn("grid h-7 place-items-center rounded-md font-mono text-[11px] font-extrabold", b.endsWith("p") ? "border-2 border-dashed bg-muted text-foreground" : "text-white")}
                  style={b.endsWith("p") ? { borderColor: pc("ABC".indexOf(b[0]!)) } : { background: pc("ABC".indexOf(b[0]!)) }}
                >
                  {b.endsWith("p") ? `${b[0]} parity` : b}
                </span>
              ))}
              {dead && <X className="absolute inset-0 m-auto size-14 text-danger" strokeWidth={3} />}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setFail((f) => !f)} className={cn("print-hide h-9 rounded-lg px-3 text-xs font-extrabold uppercase tracking-wide", fail ? "bg-muted text-secondary-fg" : "bg-danger text-(--ds-danger-fg)")}>
          {fail ? "Repair disk 2" : "Fail disk 2"}
        </button>
        <p className={cn("min-w-0 flex-1 text-sm font-bold", fail ? (lv === "0" ? "text-danger" : "text-success") : "text-secondary-fg")}>{fail ? r.bad : r.ok}</p>
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ I/O buffering timelines */
type Buf = "none" | "single" | "double";
const BUF: Record<Buf, { io: [number, number, string][]; cpu: [number, number, string][]; note: string }> = {
  none: {
    io: [
      [0, 3, "read 1"],
      [5, 8, "read 2"],
      [10, 13, "read 3"],
    ],
    cpu: [
      [3, 5, "use 1"],
      [8, 10, "use 2"],
      [13, 15, "use 3"],
    ],
    note: "No buffer: the process waits for every read and the device waits while the process computes. Nothing overlaps: 15 units.",
  },
  single: {
    io: [
      [0, 3, "read 1"],
      [4, 7, "read 2"],
      [8, 11, "read 3"],
    ],
    cpu: [
      [3, 4, "move"],
      [4, 6, "use 1"],
      [7, 8, "move"],
      [8, 10, "use 2"],
      [11, 12, "move"],
      [12, 14, "use 3"],
    ],
    note: "Single buffer: the OS reads the next block into its buffer while the process works on the previous one. Some overlap: 14 units.",
  },
  double: {
    io: [
      [0, 3, "read 1 → B1"],
      [3, 6, "read 2 → B2"],
      [6, 9, "read 3 → B1"],
    ],
    cpu: [
      [3, 5, "use B1"],
      [6, 8, "use B2"],
      [9, 11, "use B1"],
    ],
    note: "Double buffer: the device fills one buffer while the process empties the other, then they swap. Device never waits: 11 units.",
  },
};

export function Buffering() {
  const [m, setM] = useState<Buf>("double");
  const b = BUF[m];
  const end = 15;
  const lane = (name: string, xs: [number, number, string][], c: string) => (
    <div className="flex items-center gap-2">
      <span className="w-14 shrink-0 text-[10px] font-extrabold uppercase text-secondary-fg">{name}</span>
      <div className="relative h-8 flex-1 rounded-md bg-muted">
        {xs.map(([s, e, l], k) => (
          <span key={`${m}-${k}`} className="absolute inset-y-0 grid animate-pop place-items-center overflow-hidden rounded-md text-[10px] font-extrabold text-white" style={{ left: `${(s / end) * 100}%`, width: `${((e - s) / end) * 100}%`, background: l === "move" ? "var(--ds-border-strong)" : c, animationDelay: `${k * 120}ms`, animationFillMode: "backwards" }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <Fig title="Why buffering speeds up I/O (time →)" hint={b.note}>
      <Seg
        label="Buffering"
        value={m}
        onChange={setM}
        options={[
          { v: "none", l: "No buffer" },
          { v: "single", l: "Single" },
          { v: "double", l: "Double" },
        ]}
      />
      <div className="flex flex-col gap-1.5">
        {lane("Device", b.io, pc(0))}
        {lane("Process", b.cpu, pc(2))}
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------ Disk formatting */
export function Formatting() {
  const tracks = [90, 70, 50];
  const sectors = 8;
  return (
    <Fig title="Low-level (physical) vs logical formatting">
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <div className="text-center">
          <svg viewBox="0 0 200 200" className="mx-auto w-40" role="img" aria-label="A platter divided into tracks and sectors">
            {tracks.map((r, k) => (
              <circle key={r} cx={100} cy={100} r={r} fill={k === 0 ? "var(--ds-accent-subtle)" : "none"} stroke="var(--ds-accent)" strokeWidth={2} />
            ))}
            {Array.from({ length: sectors }, (_, k) => {
              const a = (k / sectors) * Math.PI * 2;
              return <line key={k} x1={100 + 30 * Math.cos(a)} y1={100 + 30 * Math.sin(a)} x2={100 + 90 * Math.cos(a)} y2={100 + 90 * Math.sin(a)} stroke="var(--ds-accent)" strokeWidth={1.5} />;
            })}
            <path d={`M ${100 + 70} 100 A 70 70 0 0 1 ${100 + 70 * Math.cos(Math.PI / 4)} ${100 + 70 * Math.sin(Math.PI / 4)} L ${100 + 90 * Math.cos(Math.PI / 4)} ${100 + 90 * Math.sin(Math.PI / 4)} A 90 90 0 0 0 190 100 Z`} fill="var(--ds-hue-orange)" />
            <circle cx={100} cy={100} r={30} fill="var(--ds-bg-muted)" />
            <text x={100} y={104} fontSize={11} fontWeight={800} textAnchor="middle" fill="currentColor">
              spindle
            </text>
          </svg>
          <p className="mt-1 text-xs font-extrabold">1. Low-level formatting (by manufacturer)</p>
          <p className="text-xs text-secondary-fg">Divides the platter into tracks and sectors. Each sector = header + data (512 B / 4 KB) + trailer (ECC).</p>
        </div>
        <div>
          <div className="flex h-16 overflow-hidden rounded-lg border-2 border-border text-[10px] font-extrabold text-white">
            <span className="grid w-[12%] place-items-center bg-(--ds-hue-red) [writing-mode:vertical-rl]">MBR</span>
            <div className="flex flex-1 flex-col">
              <span className="bg-muted px-1 text-center text-secondary-fg">Partition 1 (C:)</span>
              <div className="flex flex-1">
                <span className="grid flex-1 place-items-center" style={{ background: pc(2) }}>boot</span>
                <span className="grid flex-[1.4] place-items-center" style={{ background: pc(5) }}>FAT / inodes</span>
                <span className="grid flex-1 place-items-center" style={{ background: pc(4) }}>root dir</span>
                <span className="grid flex-[2] place-items-center" style={{ background: pc(1) }}>data blocks</span>
              </div>
            </div>
            <div className="flex w-[22%] flex-col border-l-2 border-background">
              <span className="bg-muted px-1 text-center text-secondary-fg">Part. 2</span>
              <span className="grid flex-1 place-items-center" style={{ background: pc(0) }}>file system</span>
            </div>
          </div>
          <p className="mt-2 text-xs font-extrabold">2. Partitioning + logical formatting (by the OS)</p>
          <p className="text-xs text-secondary-fg">Divides the disk into partitions, then writes a file system on each: boot block, free-space map, FAT/inode table, empty root directory.</p>
        </div>
      </div>
    </Fig>
  );
}
