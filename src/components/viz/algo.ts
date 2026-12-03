// Pure OS algorithms behind the simulators. No React, so the worked numbers in the answers can be checked in Node.

/* ------------------------------------------------------------ CPU scheduling */
export type Proc = { id: string; at: number; bt: number; pr?: number };
export type Slice = { id: string; s: number; e: number };
export type SchedAlgo = "fcfs" | "sjf" | "srtf" | "rr" | "prio";

export function schedule(ps: Proc[], algo: SchedAlgo, q = 4): Slice[] {
  const rem = new Map(ps.map((p) => [p.id, p.bt]));
  const done = new Set<string>();
  const out: Slice[] = [];
  const push = (id: string, s: number, e: number) => {
    const last = out[out.length - 1];
    if (last && last.id === id && last.e === s && algo !== "rr") last.e = e;
    else out.push({ id, s, e });
  };
  let t = 0;
  if (algo === "rr") {
    const order = [...ps].sort((a, b) => a.at - b.at);
    const queue: string[] = [];
    let k = 0;
    const admit = (upTo: number) => {
      while (k < order.length && order[k]!.at <= upTo) queue.push(order[k++]!.id);
    };
    admit(0);
    while (done.size < ps.length) {
      if (!queue.length) {
        const nx = order[k]!.at;
        push("idle", t, nx);
        t = nx;
        admit(t);
        continue;
      }
      const id = queue.shift()!;
      const run = Math.min(q, rem.get(id)!);
      push(id, t, t + run);
      t += run;
      rem.set(id, rem.get(id)! - run);
      admit(t); // new arrivals join before the pre-empted process goes back
      if (rem.get(id)! > 0) queue.push(id);
      else done.add(id);
    }
    return out;
  }
  const key = (p: Proc) => (algo === "fcfs" ? p.at : algo === "prio" ? (p.pr ?? 0) : rem.get(p.id)!);
  while (done.size < ps.length) {
    const ready = ps.filter((p) => p.at <= t && !done.has(p.id));
    if (!ready.length) {
      const nx = Math.min(...ps.filter((p) => !done.has(p.id)).map((p) => p.at));
      push("idle", t, nx);
      t = nx;
      continue;
    }
    const p = ready.reduce((a, b) => (key(b) < key(a) || (key(b) === key(a) && b.at < a.at) ? b : a));
    let end = t + rem.get(p.id)!;
    if (algo === "srtf") {
      const next = ps.filter((x) => x.at > t && x.at < end).map((x) => x.at);
      if (next.length) end = Math.min(...next);
    }
    push(p.id, t, end);
    rem.set(p.id, rem.get(p.id)! - (end - t));
    if (rem.get(p.id) === 0) done.add(p.id);
    t = end;
  }
  return out;
}

export type ProcStats = Proc & { ct: number; tat: number; wt: number; rt: number };

export function stats(ps: Proc[], slices: Slice[]): ProcStats[] {
  return ps.map((p) => {
    const mine = slices.filter((s) => s.id === p.id);
    const ct = Math.max(...mine.map((s) => s.e));
    const tat = ct - p.at;
    return { ...p, ct, tat, wt: tat - p.bt, rt: Math.min(...mine.map((s) => s.s)) - p.at };
  });
}

export const avg = (xs: number[]) => Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 100) / 100;

/* ------------------------------------------------------------ Page replacement */
export type PRAlgo = "fifo" | "lru" | "opt";
export type PRStep = { ref: number; frames: (number | null)[]; fault: boolean; slot: number | null };

export function pageReplace(refs: number[], n: number, algo: PRAlgo): PRStep[] {
  const frames: (number | null)[] = Array(n).fill(null);
  const loaded: number[] = Array(n).fill(0); // when each slot was filled (FIFO)
  const used: number[] = Array(n).fill(0); // last use (LRU)
  return refs.map((ref, t) => {
    const hit = frames.indexOf(ref);
    if (hit >= 0) {
      used[hit] = t;
      return { ref, frames: [...frames], fault: false, slot: hit };
    }
    let slot = frames.indexOf(null);
    if (slot < 0) {
      if (algo === "fifo") slot = loaded.indexOf(Math.min(...loaded));
      else if (algo === "lru") slot = used.indexOf(Math.min(...used));
      else {
        const nextUse = frames.map((f) => {
          const k = refs.indexOf(f!, t + 1);
          return k < 0 ? Infinity : k;
        });
        slot = nextUse.indexOf(Math.max(...nextUse));
      }
    }
    frames[slot] = ref;
    loaded[slot] = t;
    used[slot] = t;
    return { ref, frames: [...frames], fault: true, slot };
  });
}

/* ------------------------------------------------------------ Disk scheduling */
export type DiskAlgo = "fcfs" | "sstf" | "scan" | "cscan";

/** The head's path (starting at `head`) and the total cylinders moved. */
export function diskPath(queue: number[], head: number, algo: DiskAlgo, max = 199): { path: number[]; total: number } {
  let path: number[] = [head];
  if (algo === "fcfs") path.push(...queue);
  else if (algo === "sstf") {
    const left = [...queue];
    let at = head;
    while (left.length) {
      const k = left.reduce((b, x, i) => (Math.abs(x - at) < Math.abs(left[b]! - at) ? i : b), 0);
      at = left.splice(k, 1)[0]!;
      path.push(at);
    }
  } else if (algo === "scan") {
    // Moving towards 0 first, as in the textbook example.
    const down = queue.filter((x) => x <= head).sort((a, b) => b - a);
    const up = queue.filter((x) => x > head).sort((a, b) => a - b);
    path = [head, ...down, 0, ...up];
  } else {
    // C-SCAN moving towards the high end, then a jump back to 0.
    const up = queue.filter((x) => x >= head).sort((a, b) => a - b);
    const low = queue.filter((x) => x < head).sort((a, b) => a - b);
    path = [head, ...up, max, 0, ...low];
  }
  const total = path.slice(1).reduce((s, x, i) => s + Math.abs(x - path[i]!), 0);
  return { path, total };
}

/* ------------------------------------------------------------ Banker's algorithm */
export type BankerStep = { p: number; need: number[]; work: number[]; ok: boolean; after: number[] };

export function bankers(alloc: number[][], max: number[][], avail: number[]) {
  const need = max.map((m, i) => m.map((x, j) => x - alloc[i]![j]!));
  const finish = alloc.map(() => false);
  let work = [...avail];
  const steps: BankerStep[] = [];
  const seq: number[] = [];
  let progress = true;
  while (progress) {
    progress = false;
    for (let i = 0; i < alloc.length; i++) {
      if (finish[i]) continue;
      const ok = need[i]!.every((x, j) => x <= work[j]!);
      const after = ok ? work.map((w, j) => w + alloc[i]![j]!) : work;
      steps.push({ p: i, need: need[i]!, work, ok, after });
      if (ok) {
        work = after;
        finish[i] = true;
        seq.push(i);
        progress = true;
      }
    }
  }
  return { need, steps, seq, safe: finish.every(Boolean) };
}

/* ------------------------------------------------------------ Contiguous allocation */
export type FitAlgo = "first" | "best" | "worst";
export type FitStep = { proc: number; block: number | null; free: number[] };

export function fit(blocks: number[], procs: number[], algo: FitAlgo): FitStep[] {
  const free = [...blocks];
  return procs.map((size, proc) => {
    const ok = free.map((f, i) => [f, i] as const).filter(([f]) => f >= size);
    let block: number | null = null;
    if (ok.length) {
      if (algo === "first") block = ok[0]![1];
      else if (algo === "best") block = ok.reduce((a, b) => (b[0] < a[0] ? b : a))[1];
      else block = ok.reduce((a, b) => (b[0] > a[0] ? b : a))[1];
      free[block] = free[block]! - size;
    }
    return { proc, block, free: [...free] };
  });
}
