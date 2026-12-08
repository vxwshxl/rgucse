"use client";

// Data Communication visuals, encoding side: line coding, analog (AM/FM/PM), pulse (PAM/PWM/PPM) and digital
// (ASK/FSK/PSK/QAM) modulation, FDM/WDM, TDM, and spread spectrum (FHSS/DSSS).
import { useState } from "react";
import { ACC, AX, ArrowDefs, Bits, GRID, Note, Stat, T, fmt, lin, steps, wave } from "./dc-kit";
import { Controls, Fig, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ================================================================== Line coding */

type Code = "uni" | "nrzl" | "nrzi" | "man" | "dman" | "ami";
const CODES: Record<Code, { l: string; rule: string }> = {
  uni: { l: "Unipolar NRZ", rule: "1 → +V, 0 → 0 V for the whole bit. Simple, but has a DC component and no self-clocking." },
  nrzl: { l: "NRZ-L", rule: "Level decides the bit: 0 → +V, 1 → −V (some books use the reverse). Long runs of the same bit give no transitions → receiver loses sync." },
  nrzi: { l: "NRZ-I", rule: "Invert on 1: a 1 flips the level, a 0 keeps it. Long runs of 0s still give no transitions." },
  man: { l: "Manchester", rule: "Transition in the MIDDLE of every bit (IEEE 802.3): 0 = high→low, 1 = low→high. Self-clocking; used in 10 Mbps Ethernet; needs double bandwidth." },
  dman: { l: "Diff. Manchester", rule: "Always a mid-bit transition (for the clock); a 0 ALSO has a transition at the START of the bit, a 1 does not. Used in Token Ring." },
  ami: { l: "AMI (bipolar)", rule: "0 → 0 V; each 1 alternates +V, −V. No DC component; a violation of the alternation reveals an error." },
};

function encode(bits: string, c: Code): number[][] {
  const out: number[][] = [];
  let lv = 1;
  let ami = 1;
  for (const ch of bits) {
    const b = ch === "1";
    if (c === "uni") out.push([b ? 1 : 0]);
    else if (c === "nrzl") out.push([b ? -1 : 1]);
    else if (c === "nrzi") {
      if (b) lv = -lv;
      out.push([lv]);
    } else if (c === "man") out.push(b ? [-1, 1] : [1, -1]);
    else if (c === "dman") {
      const start = b ? lv : -lv;
      out.push([start, -start]);
      lv = -start;
    } else {
      if (b) {
        out.push([ami]);
        ami = -ami;
      } else out.push([0]);
    }
  }
  return out;
}

export function LineCoding() {
  const [c, setC] = useState<Code>("man");
  const [bits, setBits] = useState("01001110");
  const W = 520;
  const cell = (W - 40) / bits.length;
  const sy = lin(-1.3, 1.3, 120, 20);
  const lv = encode(bits, c);
  return (
    <Fig title="Line coding: digital data → digital signal" hint="Tap the bits to change them. Line coding converts a bit sequence into a digital signal; a good scheme has transitions for synchronisation (self-clocking), no DC component, low bandwidth and some error detection.">
      <Seg value={c} onChange={setC} label="Scheme" options={(Object.keys(CODES) as Code[]).map((x) => ({ v: x, l: CODES[x].l }))} />
      <Bits bits={bits} label="Data" mark={() => true} onFlip={(i) => setBits((s) => s.slice(0, i) + (s[i] === "1" ? "0" : "1") + s.slice(i + 1))} />
      <svg viewBox={`0 0 ${W} 140`} className="mt-2 w-full" role="img" aria-label={`${CODES[c].l} waveform for ${bits}`}>
        {Array.from({ length: bits.length + 1 }, (_, k) => (
          <line key={k} x1={30 + k * cell} x2={30 + k * cell} y1={14} y2={128} stroke={GRID} strokeDasharray="2 4" />
        ))}
        {[1, 0, -1].map((v) => (
          <g key={v} className="text-secondary-fg">
            <line x1={30} x2={W - 10} y1={sy(v)} y2={sy(v)} stroke={v === 0 ? AX : GRID} strokeWidth={v === 0 ? 1.5 : 1} strokeDasharray={v === 0 ? undefined : "2 6"} />
            <text x={24} y={sy(v) + 3} textAnchor="end" {...T} fontSize={9}>
              {v === 1 ? "+V" : v === 0 ? "0" : "−V"}
            </text>
          </g>
        ))}
        {bits.split("").map((b, k) => (
          <text key={k} x={30 + k * cell + cell / 2} y={12} textAnchor="middle" {...T} fill={ACC}>
            {b}
          </text>
        ))}
        <path d={steps(lv, 30, cell, sy)} fill="none" stroke={ACC} strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <Note>
        <strong className="font-extrabold">{CODES[c].l}:</strong> {CODES[c].rule}
      </Note>
    </Fig>
  );
}

/* ================================================================== Analog modulation */

type Am = "am" | "fm" | "pm";
export function AnalogMod() {
  const [m, setM] = useState<Am>("am");
  const W = 520;
  const fc = 10;
  const msg = (t: number) => Math.sin(2 * Math.PI * t);
  const sx = lin(0, 2, 30, W - 10);
  const row = (k: number) => lin(-1.7, 1.7, 30 + k * 62 + 52, 30 + k * 62);
  const mod = (t: number) => (m === "am" ? (1 + 0.6 * msg(t)) * Math.cos(2 * Math.PI * fc * t) : m === "fm" ? Math.cos(2 * Math.PI * fc * t - 5 * Math.cos(2 * Math.PI * t)) : Math.cos(2 * Math.PI * fc * t + 2.2 * msg(t)));
  const note: Record<Am, string> = {
    am: "AM: the carrier’s AMPLITUDE follows the message (the envelope, dashed, is the message); frequency and phase stay fixed. Simple, but noise affects amplitude. Bandwidth = 2 × message bandwidth (530–1700 kHz radio).",
    fm: "FM: the carrier’s FREQUENCY follows the message: waves crowd together where the message is high and spread out where it is low; amplitude is constant, so it resists noise. Bandwidth ≈ 2(Δf + f_m) (88–108 MHz radio).",
    pm: "PM: the carrier’s PHASE shifts with the message value; amplitude constant. Looks like FM, but the frequency change follows the RATE of change of the message. Used in some digital and mobile systems.",
  };
  return (
    <Fig title="Analog modulation: message × carrier" hint="Modulation changes one property of a high-frequency carrier (amplitude, frequency or phase) according to the low-frequency message, so it can travel far by antenna and share the medium.">
      <Seg value={m} onChange={setM} label="Modulation" options={[{ v: "am", l: "AM" }, { v: "fm", l: "FM" }, { v: "pm", l: "PM" }]} />
      <svg viewBox={`0 0 ${W} 220`} className="w-full" role="img" aria-label={note[m]}>
        {["Message m(t)", "Carrier", `${m.toUpperCase()} signal`].map((l, k) => (
          <text key={l} x={30} y={26 + k * 62} {...T} className="text-secondary-fg">
            {l}
          </text>
        ))}
        <path d={wave(msg, 0, 2, sx, row(0))} fill="none" stroke="var(--ds-hue-blue)" strokeWidth={2.5} />
        <path d={wave((t) => Math.cos(2 * Math.PI * fc * t), 0, 2, sx, row(1), 600)} fill="none" stroke={AX} strokeWidth={1.8} />
        <path d={wave(mod, 0, 2, sx, row(2), 900)} fill="none" stroke={ACC} strokeWidth={2} />
        {m === "am" && (
          <>
            <path d={wave((t) => 1 + 0.6 * msg(t), 0, 2, sx, row(2))} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={1.5} strokeDasharray="4 3" />
            <path d={wave((t) => -(1 + 0.6 * msg(t)), 0, 2, sx, row(2))} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={1.5} strokeDasharray="4 3" />
          </>
        )}
      </svg>
      <Note>{note[m]}</Note>
    </Fig>
  );
}

/* ================================================================== Pulse modulation */

type Pm = "pam" | "pwm" | "ppm";
export function PulseMod() {
  const [m, setM] = useState<Pm>("pam");
  const W = 520;
  const N = 12;
  const msg = (t: number) => 0.55 + 0.38 * Math.sin(2 * Math.PI * t);
  const sx = lin(0, 1, 30, W - 10);
  const sy = lin(0, 1.05, 150, 20);
  const Ts = 1 / N;
  const note: Record<Pm, string> = {
    pam: "PAM: the HEIGHT (amplitude) of each regularly spaced pulse equals the message sample; width and position fixed. First step of PCM; sensitive to noise.",
    pwm: "PWM (PDM): every pulse has the same height, but its WIDTH (duration) is proportional to the sample value. More noise-immune; used in motor and LED control.",
    ppm: "PPM: same height and width; the POSITION (delay) of each pulse within its slot shifts with the sample value. Best noise immunity of the three.",
  };
  return (
    <Fig title="Pulse modulation: sampling the message" hint="The message is sampled at regular intervals Ts (sampling theorem: fs ≥ 2 f_max) and each sample changes one property of a pulse train.">
      <Seg value={m} onChange={setM} label="Pulse modulation" options={[{ v: "pam", l: "PAM" }, { v: "pwm", l: "PWM" }, { v: "ppm", l: "PPM" }]} />
      <svg viewBox={`0 0 ${W} 170`} className="w-full" role="img" aria-label={note[m]}>
        <line x1={30} x2={W - 10} y1={sy(0)} y2={sy(0)} stroke={AX} strokeWidth={2} />
        {Array.from({ length: N }, (_, k) => {
          const t = (k + 0.5) * Ts;
          const v = msg(t);
          const x0 = sx(k * Ts);
          const slot = sx(Ts) - sx(0);
          let x = x0 + slot * 0.3;
          let w = slot * 0.35;
          let h = v;
          if (m === "pwm") {
            w = slot * 0.85 * v;
            x = x0 + slot * 0.08;
            h = 0.9;
          }
          if (m === "ppm") {
            w = slot * 0.16;
            x = x0 + slot * 0.75 * v;
            h = 0.9;
          }
          return <rect key={k} x={x} y={sy(h)} width={w} height={sy(0) - sy(h)} fill={pc(k % 2 ? 0 : 2)} opacity={0.9} rx={1.5} />;
        })}
        <path d={wave(msg, 0, 1, sx, sy)} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={2.5} strokeDasharray="6 4" />
        <text x={W - 12} y={16} textAnchor="end" {...T} fill="var(--ds-hue-orange)">
          message m(t) (dashed)
        </text>
        <text x={W - 12} y={166} textAnchor="end" {...T} fontSize={9} className="text-secondary-fg">
          time →
        </text>
      </svg>
      <Note>{note[m]}</Note>
    </Fig>
  );
}

/* ================================================================== Digital modulation + QAM */

type Dm = "ask" | "fsk" | "psk" | "qam";
const GRAY = ["00", "01", "11", "10"];

export function DigitalMod() {
  const [m, setM] = useState<Dm>("ask");
  const [pt, setPt] = useState<[number, number]>([3, 2]);
  const bits = "10110";
  const W = 520;
  const cell = (W - 40) / bits.length;
  const sx = (t: number) => 30 + t * cell;
  const sy = lin(-1.3, 1.3, 130, 30);
  const sig = (t: number) => {
    const b = bits[Math.min(bits.length - 1, Math.floor(t))] === "1";
    if (m === "ask") return (b ? 1 : 0.15) * Math.sin(2 * Math.PI * 3 * t);
    if (m === "fsk") return Math.sin(2 * Math.PI * (b ? 4 : 2) * t);
    return Math.sin(2 * Math.PI * 3 * t + (b ? 0 : Math.PI));
  };
  const note: Record<Dm, string> = {
    ask: "ASK: bit 1 → carrier ON at full amplitude, bit 0 → low/zero amplitude (on–off keying). Simple, but very sensitive to noise. Used in optical fibre.",
    fsk: "FSK: bit 1 → higher frequency f₁, bit 0 → lower frequency f₀; amplitude constant. Less noise-sensitive, needs more bandwidth. Used in old modems, caller ID.",
    psk: "PSK (BPSK): bit 1 → phase 0°, bit 0 → phase 180° (the wave flips at each bit change). Robust against noise; QPSK uses 4 phases for 2 bits/symbol.",
    qam: "QAM: combines ASK and PSK, changing amplitude AND phase. 16-QAM has 16 points → log₂16 = 4 bits per symbol. Bit rate = baud × 4 (e.g. 1000 baud → 4000 bps). Used in Wi-Fi, cable modems, 4G/5G.",
  };
  return (
    <Fig title="Digital modulation: bits 10110 on a carrier" hint="Digital-to-analog conversion: a MODEM changes the amplitude (ASK), frequency (FSK), phase (PSK) or amplitude + phase (QAM) of a carrier.">
      <Seg value={m} onChange={setM} label="Scheme" options={[{ v: "ask", l: "ASK" }, { v: "fsk", l: "FSK" }, { v: "psk", l: "PSK" }, { v: "qam", l: "QAM" }]} />
      {m !== "qam" ? (
        <svg viewBox={`0 0 ${W} 140`} className="w-full" role="img" aria-label={note[m]}>
          {Array.from({ length: bits.length + 1 }, (_, k) => (
            <line key={k} x1={sx(k)} x2={sx(k)} y1={20} y2={136} stroke={GRID} strokeDasharray="2 4" />
          ))}
          {bits.split("").map((b, k) => (
            <text key={k} x={sx(k + 0.5)} y={16} textAnchor="middle" {...T} fontSize={12} fill={ACC}>
              {b}
            </text>
          ))}
          <line x1={30} x2={W - 10} y1={sy(0)} y2={sy(0)} stroke={GRID} />
          <path d={wave(sig, 0, bits.length, sx, sy, 900)} fill="none" stroke={ACC} strokeWidth={2.5} />
        </svg>
      ) : (
        <div className="grid items-center gap-3 sm:grid-cols-[220px_1fr]">
          <svg viewBox="0 0 220 220" className="w-full max-w-[220px]" role="img" aria-label="16-QAM constellation">
            <line x1={10} x2={210} y1={110} y2={110} stroke={AX} />
            <line x1={110} x2={110} y1={10} y2={210} stroke={AX} />
            <text x={206} y={104} textAnchor="end" {...T} fontSize={9}>
              I
            </text>
            <text x={116} y={18} {...T} fontSize={9}>
              Q
            </text>
            {[0, 1, 2, 3].map((i) =>
              [0, 1, 2, 3].map((q) => {
                const x = 35 + i * 50;
                const y = 185 - q * 50;
                const on = pt[0] === i && pt[1] === q;
                return (
                  <g key={`${i}${q}`} onClick={() => setPt([i, q])} className="cursor-pointer">
                    <circle cx={x} cy={y} r={on ? 10 : 7} fill={on ? ACC : "var(--ds-hue-blue)"} />
                    <text x={x} y={y + 19} textAnchor="middle" {...T} fontSize={8} className="text-secondary-fg">
                      {GRAY[i]}
                      {GRAY[q]}
                    </text>
                  </g>
                );
              }),
            )}
            {(() => {
              const x = 35 + pt[0] * 50;
              const y = 185 - pt[1] * 50;
              return <line x1={110} y1={110} x2={x} y2={y} stroke="var(--ds-hue-orange)" strokeWidth={2} strokeDasharray="4 3" />;
            })()}
          </svg>
          <div className="flex flex-col gap-2">
            {(() => {
              const I = (pt[0] - 1.5) * 2;
              const Q = (pt[1] - 1.5) * 2;
              return (
                <>
                  <Stat label="Symbol" value={`${GRAY[pt[0]]}${GRAY[pt[1]]}`} tone="accent" sub="tap a point" />
                  <div className="grid grid-cols-2 gap-2">
                    <Stat label="Amplitude" value={fmt(Math.hypot(I, Q), 2)} />
                    <Stat label="Phase" value={`${fmt((((Math.atan2(Q, I) * 180) / Math.PI) + 360) % 360, 1)}°`} />
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
      <Note>{note[m]}</Note>
    </Fig>
  );
}

/* ================================================================== FDM and WDM */

export function Fdm() {
  const [m, setM] = useState<"fdm" | "wdm">("fdm");
  const W = 520;
  const chans = 5;
  const bw = 100;
  const gb = 10;
  const total = chans * bw + (chans - 1) * gb;
  const fx = lin(0, total, 30, W - 20);
  return (
    <Fig title={m === "fdm" ? "Frequency-division multiplexing" : "Wavelength-division multiplexing (fibre)"} hint={m === "fdm" ? "FDM (analog): each signal is modulated onto its own carrier frequency, so they sit side by side in the link’s bandwidth, separated by guard bands. All channels transmit at the same time. Used in radio/TV broadcast, cable TV, 1G mobile." : "WDM: FDM for light. Each signal uses a different wavelength (colour); a prism/grating combines them into one fibre and another separates them at the far end. Gives fibre enormous capacity (DWDM: 80+ channels)."}>
      <Seg value={m} onChange={setM} label="Type" options={[{ v: "fdm", l: "FDM" }, { v: "wdm", l: "WDM" }]} />
      {m === "fdm" ? (
        <>
          <svg viewBox={`0 0 ${W} 150`} className="w-full" role="img" aria-label="Five 100 kHz channels with four 10 kHz guard bands, total 540 kHz">
            <ArrowDefs id="fdm-a" color="var(--ds-hue-orange)" />
            <line x1={30} x2={W - 14} y1={110} y2={110} stroke={AX} strokeWidth={2} />
            {Array.from({ length: chans }, (_, k) => {
              const f0 = k * (bw + gb);
              return (
                <g key={k}>
                  <path d={`M${fx(f0)} 110 L${fx(f0 + 12)} 40 L${fx(f0 + bw - 12)} 40 L${fx(f0 + bw)} 110 Z`} fill={pc(k)} opacity={0.85} />
                  <text x={fx(f0 + bw / 2)} y={80} textAnchor="middle" {...T} fill="white" fontSize={11}>
                    Ch {k + 1}
                  </text>
                  <text x={fx(f0 + bw / 2)} y={34} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
                    100 kHz
                  </text>
                  {k < chans - 1 && (
                    <text x={fx(f0 + bw + gb / 2)} y={124} textAnchor="middle" {...T} fontSize={8} fill="var(--ds-hue-red)">
                      guard
                    </text>
                  )}
                </g>
              );
            })}
            <line x1={fx(0)} x2={fx(total)} y1={140} y2={140} stroke="var(--ds-hue-orange)" strokeWidth={2} markerStart="url(#fdm-a)" markerEnd="url(#fdm-a)" />
            <text x={fx(total / 2)} y={136} textAnchor="middle" {...T} fill="var(--ds-hue-orange)">
              link bandwidth = 5 × 100 + 4 × 10 = 540 kHz
            </text>
          </svg>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs font-extrabold">
            {["Signals 1–5", "Modulate each on f₁…f₅", "Combine (MUX)", "One link", "Band-pass filters (DEMUX)", "Demodulate"].map((s, k, a) => (
              <span key={s} className="flex items-center gap-1.5">
                <span className="rounded-lg border-2 border-border px-2 py-1">{s}</span>
                {k < a.length - 1 && <span className="text-primary">→</span>}
              </span>
            ))}
          </div>
        </>
      ) : (
        <svg viewBox={`0 0 ${W} 150`} className="w-full" role="img" aria-label="Three colours combined by a prism into one fibre and split again">
          {["var(--ds-hue-red)", "var(--ds-hue-green)", "var(--ds-hue-blue)"].map((c, k) => (
            <g key={c}>
              <line x1={20} y1={30 + k * 45} x2={140} y2={75} stroke={c} strokeWidth={4} />
              <line x1={380} y1={75} x2={500} y2={30 + k * 45} stroke={c} strokeWidth={4} />
              <text x={20} y={24 + k * 45} {...T} fill={c}>
                λ{k + 1}
              </text>
              <text x={500} y={24 + k * 45} textAnchor="end" {...T} fill={c}>
                λ{k + 1}
              </text>
            </g>
          ))}
          <polygon points="140,45 170,105 110,105" fill="var(--ds-hue-purple)" opacity={0.5} transform="translate(0,-15)" />
          <polygon points="380,45 410,105 350,105" fill="var(--ds-hue-purple)" opacity={0.5} transform="translate(0,-15)" />
          <rect x={160} y={68} width={200} height={14} rx={7} fill="var(--ds-hue-teal)" opacity={0.4} />
          <line x1={160} y1={75} x2={360} y2={75} stroke="white" strokeWidth={4} strokeDasharray="10 4" className="flow-dash" />
          <text x={260} y={102} textAnchor="middle" {...T}>
            single optical fibre: λ1 + λ2 + λ3
          </text>
          <text x={140} y={130} textAnchor="middle" {...T} className="text-secondary-fg">
            MUX (prism)
          </text>
          <text x={380} y={130} textAnchor="middle" {...T} className="text-secondary-fg">
            DEMUX (prism)
          </text>
        </svg>
      )}
    </Fig>
  );
}

/* ================================================================== TDM */

const SRC = { A: [1, 1, 1], B: [1, 0, 0], C: [0, 1, 0], D: [1, 1, 1] } as const;
type S = keyof typeof SRC;

export function Tdm() {
  const [m, setM] = useState<"sync" | "stat">("sync");
  const names = Object.keys(SRC) as S[];
  const slots: { s: S | null; k: number }[] = [];
  for (let f = 0; f < 3; f++)
    for (const s of names) {
      const has = SRC[s][f] === 1;
      if (m === "sync") slots.push({ s: has ? s : null, k: f });
      else if (has) slots.push({ s, k: f });
    }
  const [p, ref] = usePlayer(slots.length + 1, { ms: 500, start: "start" });
  const used = slots.filter((x) => x.s).length;
  return (
    <Fig title="Time-division multiplexing" hint="TDM (digital): the whole link bandwidth is shared in TIME; each source gets a time slot in turn (round robin). Numerical: 4 sources × 1 kbps, 1 bit per slot → link 4 kbps; frame = 1 ms; each slot = 250 µs.">
      <Seg value={m} onChange={setM} label="TDM" options={[{ v: "sync", l: "Synchronous TDM" }, { v: "stat", l: "Statistical TDM" }]} />
      <div ref={ref} className="grid gap-3 sm:grid-cols-[auto_1fr]">
        <div className="flex flex-col gap-1">
          {names.map((s, k) => (
            <div key={s} className="flex items-center gap-1">
              <span className="w-5 text-xs font-extrabold" style={{ color: pc(k) }}>
                {s}
              </span>
              {SRC[s].map((h, f) => (
                <span key={f} className={cn("grid h-6 w-7 place-items-center rounded text-[10px] font-extrabold", h ? "text-white" : "border-2 border-dashed border-border text-secondary-fg")} style={h ? { background: pc(k) } : undefined}>
                  {h ? `${s}${f + 1}` : "–"}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="min-w-0">
          <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">Link (one slot per tick)</p>
          <div className="flex flex-wrap gap-0.5">
            {slots.map((x, k) => (
              <span key={k} className={cn("grid h-8 min-w-9 place-items-center rounded px-1 text-[10px] font-extrabold transition-all duration-300", k >= p.i ? "opacity-15" : "", x.s ? "text-white" : "border-2 border-dashed border-danger text-danger", m === "sync" && k % 4 === 0 && "ml-1.5")} style={x.s ? { background: pc(names.indexOf(x.s)) } : undefined}>
                {x.s ? (m === "stat" ? `${x.s}:${x.s}${x.k + 1}` : `${x.s}${x.k + 1}`) : "empty"}
              </span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Stat label="Slots sent" value={slots.length} />
            <Stat label="Slots wasted" value={slots.length - used} tone={slots.length - used ? "bad" : "good"} />
          </div>
        </div>
      </div>
      <Controls p={p}>{m === "sync" ? "Synchronous TDM: every source gets its slot in every frame (A B C D) even with nothing to send → empty slots waste capacity. Frames separated by sync bits." : "Statistical (asynchronous) TDM: slots are given only to sources that have data, so none are wasted; each slot carries the source ADDRESS (A:, B:…) so the demux knows where it belongs."}</Controls>
    </Fig>
  );
}

/* ================================================================== Spread spectrum */

const HOPS = [3, 6, 1, 7, 4, 0, 5, 2];
const BARKER = "10110111000";

export function Spread() {
  const [m, setM] = useState<"fh" | "ds">("fh");
  return (
    <Fig title={m === "fh" ? "FHSS: frequency hopping" : "DSSS: direct sequence"} hint="Spread spectrum spreads a narrow signal over a much WIDER band using a pseudo-random code known to sender and receiver. Benefits: resists jamming and interference, hard to intercept (secure), many users share the band. Used in Wi-Fi, Bluetooth, GPS, CDMA.">
      <Seg value={m} onChange={setM} label="Technique" options={[{ v: "fh", l: "FHSS" }, { v: "ds", l: "DSSS" }]} />
      {m === "fh" ? (
        <>
          <svg viewBox="0 0 520 200" className="w-full" role="img" aria-label="Frequency hopping pattern over 8 channels">
            {Array.from({ length: 8 }, (_, f) => (
              <g key={f}>
                <text x={36} y={180 - f * 21} textAnchor="end" {...T} fontSize={9} className="text-secondary-fg">
                  f{f + 1}
                </text>
                {HOPS.map((_, t) => (
                  <rect key={t} x={44 + t * 58} y={166 - f * 21} width={56} height={19} rx={3} fill={GRID} opacity={0.35} />
                ))}
              </g>
            ))}
            {HOPS.map((f, t) => (
              <g key={t}>
                <rect x={44 + t * 58} y={166 - f * 21} width={56} height={19} rx={3} fill={pc(t)} />
                {t > 0 && <line x1={44 + t * 58} y1={176 - HOPS[t - 1]! * 21} x2={44 + t * 58} y2={176 - f * 21} stroke={AX} strokeDasharray="3 3" />}
              </g>
            ))}
            <text x={280} y={198} textAnchor="middle" {...T} className="text-secondary-fg">
              time slots (hop period) → · pseudo-random sequence 4 7 2 8 5 1 6 3
            </text>
          </svg>
          <Note>FHSS: the carrier jumps from frequency to frequency in a pseudo-random order; the receiver hops in step. Interference on one frequency only hits a short piece of the data. Bluetooth hops 1600 times/s over 79 channels.</Note>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-1.5 overflow-x-auto">
            {(() => {
              const data = "10";
              const chips = BARKER + BARKER;
              const spread = data
                .split("")
                .flatMap((b) => BARKER.split("").map((c) => String(Number(b) ^ Number(c) ^ 1)))
                .join("");
              return (
                <>
                  <Bits bits={data.split("").map((b) => b.repeat(11)).join("")} label="Data" mark={(i) => i < 11} tone="warn" />
                  <Bits bits={chips} label="Chips" mark={() => false} />
                  <Bits bits={spread} label="Sent" mark={() => true} />
                </>
              );
            })()}
          </div>
          <Note>DSSS: each data bit is replaced by an n-chip code (here the 11-chip Barker code 10110111000 used by 802.11b). Bit 1 sends the code, bit 0 sends its inverse (XNOR). The signal occupies ~11× the bandwidth; the receiver correlates with the same code to recover the bit even if some chips are corrupted.</Note>
        </>
      )}
    </Fig>
  );
}
