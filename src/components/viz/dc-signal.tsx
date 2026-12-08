"use client";

// Data Communication visuals, signals side: sine-wave parameters, time vs frequency domain, digital signals,
// impairments, channel capacity, kinds of signals and systems, spectral analysis (Fourier), media and propagation.
import { useState } from "react";
import { ACC, AX, ArrowDefs, Axes, GRID, Note, Stat, T, TimeAxis, fmt, lin, steps, wave } from "./dc-kit";
import { Fig, MiniTable, Seg, pc } from "./kit";
import { cn } from "@/lib/utils";

/** Deterministic pseudo-random numbers, so server and client draw the same noise. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const NOISE = (() => {
  const r = rng(7);
  return Array.from({ length: 401 }, () => r() * 2 - 1);
})();

function Slider({ label, value, min, max, step, onChange, show }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; show?: string }) {
  return (
    <label className="print-hide flex items-center gap-3 text-xs font-extrabold">
      <span className="w-36 shrink-0 tabular-nums">
        {label}: {show ?? value}
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="flex-1 accent-(--ds-accent)" />
    </label>
  );
}

/* ================================================================== Sine wave */

export function SineWave() {
  const [A, setA] = useState(4);
  const [f, setF] = useState(2);
  const [ph, setPh] = useState(0);
  const W = 520;
  const H = 200;
  const sx = lin(0, 1, 50, W - 14);
  const sy = lin(-5.5, 5.5, H - 26, 12);
  const T0 = 1 / f;
  const rad = (ph * Math.PI) / 180;
  const y = (t: number) => A * Math.sin(2 * Math.PI * f * t + rad);
  return (
    <Fig title="Sine wave: x(t) = A sin(2πft + φ)" hint="Peak amplitude A = highest value (volts). Frequency f = cycles per second (Hz); period T = 1/f. Phase φ = shift relative to time 0 (0°–360°). Wavelength λ = v/f = v × T is the distance one cycle covers (v = 3 × 10⁸ m/s in air).">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Sine wave with amplitude ${A} V, frequency ${f} Hz, phase ${ph} degrees`}>
        <ArrowDefs id="sw-a" color="var(--ds-hue-orange)" />
        <Axes x0={50} y0={10} x1={W - 14} y1={H - 26} xl="time (s)" yl="amplitude (V)" />
        <line x1={50} x2={W - 14} y1={sy(0)} y2={sy(0)} stroke={GRID} strokeDasharray="3 4" />
        {[-5, 0, 5].map((v) => (
          <text key={v} x={44} y={sy(v) + 3} textAnchor="end" {...T} fontSize={9} className="text-secondary-fg">
            {v}
          </text>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <text key={t} x={sx(t)} y={H - 12} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
            {t}
          </text>
        ))}
        {ph !== 0 && <path d={wave((t) => A * Math.sin(2 * Math.PI * f * t), 0, 1, sx, sy)} fill="none" stroke={AX} strokeWidth={1.5} strokeDasharray="5 4" />}
        <path d={wave(y, 0, 1, sx, sy)} fill="none" stroke={ACC} strokeWidth={3} />
        <line x1={sx(0)} x2={sx(T0)} y1={sy(-5.1)} y2={sy(-5.1)} stroke="var(--ds-hue-orange)" strokeWidth={2} markerStart="url(#sw-a)" markerEnd="url(#sw-a)" />
        <text x={(sx(0) + sx(T0)) / 2} y={sy(-5.1) - 4} textAnchor="middle" {...T} fill="var(--ds-hue-orange)">
          T = {fmt(T0, 3)} s
        </text>
        {(() => {
          const tp = ((0.25 - rad / (2 * Math.PI)) / f + 10 * T0) % T0;
          return (
            <>
              <line x1={sx(tp)} x2={sx(tp)} y1={sy(0)} y2={sy(A)} stroke="var(--ds-hue-pink)" strokeWidth={2} markerEnd="url(#sw-a)" />
              <text x={sx(tp) + 8} y={sy(A * 0.3)} {...T} fill="var(--ds-hue-pink)">
                A = {A} V
              </text>
            </>
          );
        })()}
      </svg>
      <div className="flex flex-col gap-1">
        <Slider label="Amplitude A" value={A} min={1} max={5} step={1} onChange={setA} show={`${A} V`} />
        <Slider label="Frequency f" value={f} min={1} max={6} step={1} onChange={setF} show={`${f} Hz`} />
      </div>
      <Seg className="mt-2" value={String(ph)} onChange={(v) => setPh(Number(v))} label="Phase" options={[0, 90, 180, 270].map((v) => ({ v: String(v), l: `φ = ${v}°` }))} />
      <Note>
        f = {f} Hz → T = 1/f = <strong className="font-extrabold">{fmt(T0, 3)} s</strong>; {f} complete cycles in 1 s.{ph ? ` Phase ${ph}° = shifted by ${ph / 360} of a cycle (dashed = φ = 0°).` : ""} Mains example: f = 50 Hz → T = 1/50 = 0.02 s = 20 ms.
      </Note>
    </Fig>
  );
}

/* ================================================================== Time vs frequency domain */

export function TimeFreq({ comps, unit = "Hz", title }: { comps: { f: number; a: number }[]; unit?: string; title?: string }) {
  const [on, setOn] = useState(() => comps.map(() => true));
  const W = 520;
  const fmax = Math.max(...comps.map((c) => c.f));
  const f0 = Math.min(...comps.map((c) => c.f));
  const span = 2 / f0;
  const amax = comps.reduce((s, c) => s + c.a, 0);
  const sx = lin(0, span, 40, W - 10);
  const sy = lin(-amax, amax, 110, 10);
  const x = (t: number) => comps.reduce((s, c, k) => s + (on[k] ? c.a * Math.sin(2 * Math.PI * c.f * t) : 0), 0);
  const fx = lin(0, fmax * 1.1, 40, W - 20);
  const amaxOne = Math.max(...comps.map((c) => c.a));
  const fy = lin(0, amaxOne, 230, 150);
  const act = comps.filter((_, k) => on[k]);
  const hi = act.length ? Math.max(...act.map((c) => c.f)) : 0;
  const lo = act.length ? Math.min(...act.map((c) => c.f)) : 0;
  return (
    <Fig title={title ?? "Same signal, two views: time domain and frequency domain"} hint="Time domain: amplitude vs time (what an oscilloscope shows). Frequency domain: amplitude of each sine component vs frequency (what a spectrum analyser shows). Bandwidth B = f_highest − f_lowest. Tap a component to switch it off.">
      <svg viewBox={`0 0 ${W} 260`} className="w-full" role="img" aria-label={`Composite signal of ${comps.map((c) => c.f).join(", ")} ${unit}; bandwidth ${hi - lo} ${unit}`}>
        <ArrowDefs id="tf-a" color="var(--ds-hue-orange)" />
        <text x={40} y={10} {...T} className="text-secondary-fg">
          Time domain x(t)
        </text>
        <TimeAxis x0={40} x1={W - 10} y={sy(0)} />
        <path d={wave(x, 0, span, sx, sy, 500)} fill="none" stroke={ACC} strokeWidth={2.5} />
        <text x={40} y={146} {...T} className="text-secondary-fg">
          Frequency domain (spectrum)
        </text>
        <line x1={40} x2={W - 14} y1={230} y2={230} stroke={AX} strokeWidth={2} />
        {comps.map((c, k) => (
          <g key={k} onClick={() => setOn((o) => o.map((v, j) => (j === k ? !v : v)))} className="cursor-pointer">
            <rect x={fx(c.f) - 9} y={fy(c.a)} width={18} height={230 - fy(c.a)} rx={3} fill={pc(k)} opacity={on[k] ? 1 : 0.2} />
            <text x={fx(c.f)} y={246} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
              {c.f}
            </text>
          </g>
        ))}
        {act.length > 1 && (
          <>
            <line x1={fx(lo)} x2={fx(hi)} y1={fy(amaxOne) - 6} y2={fy(amaxOne) - 6} stroke="var(--ds-hue-orange)" strokeWidth={2} markerStart="url(#tf-a)" markerEnd="url(#tf-a)" />
            <text x={(fx(lo) + fx(hi)) / 2} y={fy(amaxOne) - 11} textAnchor="middle" {...T} fill="var(--ds-hue-orange)">
              B = {hi} − {lo} = {hi - lo} {unit}
            </text>
          </>
        )}
        <text x={W - 14} y={258} textAnchor="end" {...T} fontSize={9} className="text-secondary-fg">
          frequency ({unit}) →
        </text>
      </svg>
    </Fig>
  );
}

/* ================================================================== Digital signal, bit rate */

export function DigitalSignal() {
  const [lv, setLv] = useState<2 | 4>(2);
  const bits = "10110001";
  const W = 520;
  const n = lv === 2 ? 8 : 4;
  const cell = (W - 60) / 8;
  const vals = lv === 2 ? bits.split("").map((b) => [Number(b)]) : [0, 2, 4, 6].map((i) => [parseInt(bits.slice(i, i + 2), 2)]);
  const sy = lin(0, lv - 1, 120, 30);
  const cw = (W - 60) / n;
  return (
    <Fig title="Digital signal: 8 bits sent in 1 second" hint="Bit rate = number of bits per second (bps). Bit interval = time for one bit = 1 / bit rate. With L levels each level carries log₂L bits, so 4 levels double the bit rate for the same signal speed.">
      <Seg value={String(lv)} onChange={(v) => setLv(Number(v) as 2 | 4)} label="Levels" options={[{ v: "2", l: "2 levels (1 bit/level)" }, { v: "4", l: "4 levels (2 bits/level)" }]} />
      <svg viewBox={`0 0 ${W} 160`} className="w-full" role="img" aria-label={`Digital signal for ${bits} with ${lv} levels`}>
        <ArrowDefs id="ds-a" color="var(--ds-hue-orange)" />
        <Axes x0={40} y0={20} x1={W - 14} y1={130} xl="time → (1 s)" yl="amplitude" />
        {Array.from({ length: n + 1 }, (_, k) => (
          <line key={k} x1={40 + k * cw} x2={40 + k * cw} y1={24} y2={128} stroke={GRID} strokeDasharray="2 4" />
        ))}
        <path d={steps(vals, 40, cw, sy)} fill="none" stroke={ACC} strokeWidth={3} />
        {(lv === 2 ? bits.split("") : ["10", "11", "00", "01"]).map((b, k) => (
          <text key={k} x={40 + k * cw + cw / 2} y={18} textAnchor="middle" {...T} fontSize={11} fill={ACC}>
            {b}
          </text>
        ))}
        <line x1={40} x2={40 + cell} y1={145} y2={145} stroke="var(--ds-hue-orange)" strokeWidth={2} markerStart="url(#ds-a)" markerEnd="url(#ds-a)" />
        <text x={40 + cell + 6} y={149} {...T} fill="var(--ds-hue-orange)">
          bit interval = 1/8 s
        </text>
      </svg>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Bit rate" value="8 bps" tone="accent" />
        <Stat label="Bit interval" value="0.125 s" />
        <Stat label="Signal elements" value={`${n} / s`} sub={`${lv} levels → ${Math.log2(lv)} bit each`} />
      </div>
    </Fig>
  );
}

/* ================================================================== Analog vs digital */

const AD = [
  { d: "Digital", s: "Digital", how: "Line coding (NRZ, Manchester)", e: "Computer → LAN (Ethernet)" },
  { d: "Digital", s: "Analog", how: "Modulation by a MODEM (ASK, FSK, PSK, QAM)", e: "Internet over a telephone line" },
  { d: "Analog", s: "Digital", how: "Sampling + quantising (PCM) by a codec", e: "Voice in a digital phone network" },
  { d: "Analog", s: "Analog", how: "Modulation (AM, FM, PM)", e: "Radio and TV broadcast" },
];

export function AnalogDigital() {
  const [sel, setSel] = useState(0);
  const W = 520;
  const sx = lin(0, 1, 10, 250);
  const sy = lin(-1.2, 1.2, 110, 20);
  const dx = lin(0, 1, 270, 510);
  const bits = [1, 0, 1, 1, 0, 1, 0, 0];
  return (
    <Fig title="Analog vs digital signals, and the 4 ways to send data" hint="Analog: continuous, infinitely many values (voice, temperature). Digital: discrete, a few values (0 and 1). Either kind of data can travel as either kind of signal: tap a row.">
      <svg viewBox={`0 0 ${W} 130`} className="w-full" role="img" aria-label="Analog sine-like signal beside a digital square signal">
        <text x={10} y={12} {...T} className="text-secondary-fg">
          Analog: continuous
        </text>
        <path d={wave((t) => 0.7 * Math.sin(2 * Math.PI * 2 * t) + 0.3 * Math.sin(2 * Math.PI * 5 * t), 0, 1, sx, sy)} fill="none" stroke="var(--ds-hue-blue)" strokeWidth={3} />
        <text x={270} y={12} {...T} className="text-secondary-fg">
          Digital: discrete (0 / 1)
        </text>
        <path d={steps(bits.map((b) => [b ? 1 : -1]), 270, 30, sy)} fill="none" stroke="var(--ds-hue-green)" strokeWidth={3} />
        <line x1={10} x2={250} y1={sy(0)} y2={sy(0)} stroke={GRID} strokeDasharray="3 4" />
        <line x1={270} x2={510} y1={sy(0)} y2={sy(0)} stroke={GRID} strokeDasharray="3 4" />
        <text x={dx(0.5)} y={126} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
          1 0 1 1 0 1 0 0
        </text>
      </svg>
      <div className="mt-2 overflow-x-auto rounded-lg border-2 border-border">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="bg-muted">
            <tr>
              {["Data", "Signal", "Conversion", "Example"].map((h) => (
                <th key={h} className="px-2 py-1.5 font-extrabold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {AD.map((r, k) => (
              <tr key={k} onClick={() => setSel(k)} className={cn("cursor-pointer border-t-2 border-border", k === sel && "bg-accent-subtle")}>
                <td className="px-2 py-1 font-extrabold">{r.d}</td>
                <td className="px-2 py-1 font-extrabold">{r.s}</td>
                <td className="px-2 py-1">{r.how}</td>
                <td className="px-2 py-1">{r.e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  );
}

/* ================================================================== Attenuation */

export function Attenuation() {
  const [pr, setPr] = useState(5);
  const pt = 10;
  const db = 10 * Math.log10(pt / pr);
  const W = 520;
  const sx = lin(0, 1, 20, W - 20);
  const sy = lin(-1.1, 1.1, 120, 20);
  const k = Math.sqrt(pr / pt);
  const amp = (t: number) => (t < 0.5 ? Math.pow(k, t / 0.5) : Math.pow(k, (t - 0.5) / 0.5));
  return (
    <Fig title="Attenuation: the signal weakens with distance" hint="Attenuation (dB) = 10 log₁₀(P_transmitted / P_received). Every 3 dB of loss halves the power. Amplifiers (analog) or repeaters (digital) restore the strength at intervals.">
      <svg viewBox={`0 0 ${W} 150`} className="w-full" role="img" aria-label={`Signal sent at ${pt} mW arrives at ${pr} mW: loss ${fmt(db)} dB`}>
        <path d={wave((t) => amp(t) * Math.sin(2 * Math.PI * 12 * t), 0, 1, sx, sy, 600)} fill="none" stroke={ACC} strokeWidth={2.5} />
        <path d={wave((t) => amp(t), 0, 0.5, sx, sy)} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={1.5} strokeDasharray="4 4" />
        <path d={wave((t) => amp(t), 0.5, 1, sx, sy)} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={1.5} strokeDasharray="4 4" />
        <rect x={sx(0.5) - 26} y={124} width={52} height={22} rx={6} fill="var(--ds-hue-green)" />
        <text x={sx(0.5)} y={139} textAnchor="middle" {...T} fill="white">
          amplifier
        </text>
        <text x={20} y={142} {...T} className="text-secondary-fg">
          Tx: {pt} mW
        </text>
        <text x={W - 20} y={142} textAnchor="end" {...T} className="text-secondary-fg">
          Rx: {pr} mW
        </text>
      </svg>
      <Slider label="Received power" value={pr} min={1} max={10} step={0.5} onChange={setPr} show={`${pr} mW`} />
      <Note>
        Attenuation = 10 log₁₀({pt} / {pr}) = 10 × {fmt(Math.log10(pt / pr), 4)} = <strong className="font-extrabold">{fmt(db)} dB</strong>
        {pr === 5 ? " → power halved = a 3 dB loss." : "."}
      </Note>
    </Fig>
  );
}

/* ================================================================== Impairments */

type Imp = "att" | "delay" | "noise";
export function Impairments() {
  const [m, setM] = useState<Imp>("noise");
  const W = 520;
  const sx = lin(0, 1, 20, W - 10);
  const sy = lin(-1.4, 1.4, 70, 10);
  const ry = lin(-1.4, 1.4, 150, 90);
  const bits = [1, 0, 1, 1, 0, 0, 1, 0];
  const sq = (t: number) => (bits[Math.min(7, Math.floor(t * 8))] ? 1 : -1);
  // Square wave as harmonics so that delay distortion can shift each one differently.
  const harm = (t: number, delay: boolean) => {
    let s = 0;
    for (let n = 1; n <= 9; n += 2) {
      const d = delay ? 0.012 * n : 0;
      s += (4 / Math.PI / n) * Math.sin(2 * Math.PI * n * 2 * (t - d));
    }
    return s;
  };
  const rx = (t: number) => {
    if (m === "att") return 0.4 * sq(t);
    if (m === "delay") return harm(t, true) * 0.9;
    const i = Math.round(t * 400);
    const spike = Math.abs(t - 0.62) < 0.006 ? 1.3 : 0;
    return sq(t) + 0.28 * NOISE[i]! + spike;
  };
  const tx = m === "delay" ? (t: number) => harm(t, false) * 0.9 : sq;
  const note: Record<Imp, string> = {
    att: "Attenuation: loss of signal strength (energy) with distance, because of resistance of the medium. Measured in dB; fixed with amplifiers / repeaters.",
    delay: "Delay distortion: in guided media, different frequency components travel at different speeds, so they arrive at different times and the shape smears → inter-symbol interference. Fixed with equalisation.",
    noise: "Noise: unwanted signals added on the way. Thermal (random electron motion, everywhere), intermodulation (f₁ + f₂, f₁ − f₂ products), crosstalk (one wire coupling into another), impulse (spikes from lightning or switching: the main cause of burst errors).",
  };
  return (
    <Fig title="Transmission impairments: sent vs received" hint="What is sent is not what arrives. The three impairments: attenuation, delay distortion and noise.">
      <Seg value={m} onChange={setM} label="Impairment" options={[{ v: "att", l: "Attenuation" }, { v: "delay", l: "Delay distortion" }, { v: "noise", l: "Noise" }]} />
      <svg viewBox={`0 0 ${W} 160`} className="w-full" role="img" aria-label={note[m]}>
        <text x={20} y={10} {...T} className="text-secondary-fg">
          Transmitted
        </text>
        <path d={wave(tx, 0, 1, sx, sy, 500)} fill="none" stroke={ACC} strokeWidth={2.5} />
        <text x={20} y={90} {...T} className="text-secondary-fg">
          Received
        </text>
        <line x1={20} x2={W - 10} y1={ry(0)} y2={ry(0)} stroke={GRID} strokeDasharray="3 4" />
        <path d={wave(rx, 0, 1, sx, ry, 400)} fill="none" stroke="var(--ds-hue-red)" strokeWidth={2} />
      </svg>
      <Note>{note[m]}</Note>
    </Fig>
  );
}

/* ================================================================== Channel capacity */

export function Capacity() {
  const [B, setB] = useState(3000);
  const [L, setL] = useState(2);
  const [snrDb, setSnrDb] = useState(35);
  const snr = Math.round(10 ** (snrDb / 10));
  const nyq = 2 * B * Math.log2(L);
  const sh = B * Math.log2(1 + snr);
  const mx = Math.max(nyq, sh, 1);
  return (
    <Fig title="Channel capacity: Nyquist (noiseless) and Shannon (noisy)" hint="Nyquist: C = 2B log₂L for a noiseless channel with L signal levels. Shannon: C = B log₂(1 + SNR), the theoretical maximum for a noisy channel, whatever the number of levels. SNR(dB) = 10 log₁₀ SNR.">
      <div className="flex flex-col gap-1">
        <Slider label="Bandwidth B" value={B} min={1000} max={10000} step={500} onChange={setB} show={`${B} Hz`} />
        <Slider label="Levels L" value={Math.log2(L)} min={1} max={5} step={1} onChange={(v) => setL(2 ** v)} show={`${L}`} />
        <Slider label="SNR" value={snrDb} min={0} max={40} step={1} onChange={setSnrDb} show={`${snrDb} dB (≈ ${snr})`} />
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {[
          { l: "Nyquist", v: nyq, c: "var(--ds-hue-blue)", f: `2 × ${B} × log₂${L} = ${Math.round(nyq).toLocaleString("en-IN")} bps` },
          { l: "Shannon", v: sh, c: "var(--ds-hue-green)", f: `${B} × log₂(1 + ${snr}) = ${Math.round(sh).toLocaleString("en-IN")} bps` },
        ].map((r) => (
          <div key={r.l}>
            <p className="text-xs font-extrabold">
              {r.l}: <span className="tabular-nums">{r.f}</span>
            </p>
            <div className="mt-0.5 h-4 rounded-full bg-muted">
              <div className="h-4 rounded-full transition-all duration-300" style={{ width: `${(r.v / mx) * 100}%`, background: r.c }} />
            </div>
          </div>
        ))}
      </div>
      <Note>{nyq > sh ? "Nyquist asks for more than Shannon allows: with this much noise the levels can’t be told apart, so the real limit is Shannon’s." : "Shannon gives the upper limit; to approach it in practice we need enough signal levels (Nyquist)."} Telephone line example: B = 3000 Hz, SNR = 3162 (35 dB) → C ≈ 34,881 bps ≈ 34.9 kbps.</Note>
    </Fig>
  );
}

/* ================================================================== Kinds of signals */

type Kind = "ct" | "periodic" | "det" | "even" | "energy";
const KINDS: Record<Kind, { l: string; a: [string, (t: number) => number, boolean?]; b: [string, (t: number) => number, boolean?]; n: string }> = {
  ct: { l: "Continuous / discrete", a: ["Continuous-time: defined at every t", (t) => Math.sin(2 * Math.PI * t * 0.5)], b: ["Discrete-time: only at sample instants (n = 0, 1, 2…)", (t) => Math.sin(2 * Math.PI * t * 0.5), true], n: "Continuous: x(t), e.g. a microphone voltage. Discrete: x[n], e.g. a temperature read every 1 s. (Analog vs digital is about the AMPLITUDE: any value vs a few levels.)" },
  periodic: { l: "Periodic / aperiodic", a: ["Periodic: x(t) = x(t + T)", (t) => Math.sin(2 * Math.PI * t * 0.75)], b: ["Aperiodic: never repeats", (t) => Math.exp(-0.6 * t) * Math.sin(2 * Math.PI * t * 1.3) * 1.2], n: "Periodic signals repeat after a fixed period T (sine, square). Aperiodic ones do not (speech, a single pulse)." },
  det: { l: "Deterministic / random", a: ["Deterministic: x(t) = 5 sin(2πt), known for all t", (t) => Math.sin(2 * Math.PI * t * 0.5)], b: ["Random: only described by probability", (t) => NOISE[Math.round((t / 4) * 400)]! * 0.9], n: "Deterministic signals have an exact formula. Random signals (thermal noise, atmospheric noise) can only be described statistically: noise is always random." },
  even: { l: "Even / odd", a: ["Even: x(t) = x(−t), e.g. cos t", (t) => Math.cos((t - 2) * 2)], b: ["Odd: x(t) = −x(−t), e.g. sin t", (t) => Math.sin((t - 2) * 2)], n: "Even signals are mirror-symmetric about the vertical axis (t = 0, centre of the plot). Odd signals are anti-symmetric: flip and negate." },
  energy: { l: "Energy / power", a: ["Energy signal: finite pulse, 0 < E < ∞, P = 0", (t) => (t > 1.2 && t < 2.6 ? 1 : 0)], b: ["Power signal: periodic forever, 0 < P < ∞, E = ∞", (t) => Math.sin(2 * Math.PI * t)], n: "E = ∫|x(t)|² dt. P = lim (1/2T) ∫|x(t)|² dt. A finite-duration pulse is an energy signal; periodic signals are power signals." },
};

function MiniPlot({ fn, x0, y0, w, h, disc, c }: { fn: (t: number) => number; x0: number; y0: number; w: number; h: number; disc?: boolean; c: string }) {
  const sx = lin(0, 4, x0, x0 + w);
  const sy = lin(-1.3, 1.3, y0 + h, y0);
  return (
    <g>
      <line x1={x0} x2={x0 + w} y1={sy(0)} y2={sy(0)} stroke={AX} strokeWidth={1.5} />
      {disc ? (
        Array.from({ length: 17 }, (_, k) => {
          const t = k * 0.25;
          return (
            <g key={k}>
              <line x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(fn(t))} stroke={c} strokeWidth={2} />
              <circle cx={sx(t)} cy={sy(fn(t))} r={3.5} fill={c} />
            </g>
          );
        })
      ) : (
        <path d={wave(fn, 0, 4, sx, sy, 400)} fill="none" stroke={c} strokeWidth={2.5} />
      )}
    </g>
  );
}

export function SignalKinds() {
  const [k, setK] = useState<Kind>("ct");
  const v = KINDS[k];
  return (
    <Fig title="Classification of signals" hint="A signal x(t) is a physical quantity that varies with time (or space) and carries information.">
      <Seg value={k} onChange={setK} label="Classification" options={(Object.keys(KINDS) as Kind[]).map((x) => ({ v: x, l: KINDS[x].l }))} />
      <svg viewBox="0 0 520 140" className="w-full" role="img" aria-label={`${v.a[0]} versus ${v.b[0]}`}>
        <MiniPlot fn={v.a[1]} x0={10} y0={26} w={240} h={100} c="var(--ds-hue-blue)" />
        <MiniPlot fn={v.b[1]} x0={270} y0={26} w={240} h={100} disc={v.b[2]} c="var(--ds-hue-orange)" />
        {k === "even" && (
          <>
            <line x1={130} x2={130} y1={26} y2={126} stroke={GRID} strokeDasharray="3 3" />
            <line x1={390} x2={390} y1={26} y2={126} stroke={GRID} strokeDasharray="3 3" />
          </>
        )}
        <foreignObject x={10} y={0} width={240} height={26}>
          <p className="text-[10px] font-extrabold leading-tight text-(--ds-hue-blue)">{v.a[0]}</p>
        </foreignObject>
        <foreignObject x={270} y={0} width={240} height={26}>
          <p className="text-[10px] font-extrabold leading-tight text-(--ds-hue-orange)">{v.b[0]}</p>
        </foreignObject>
      </svg>
      <Note>{v.n}</Note>
    </Fig>
  );
}

/* ================================================================== Properties of systems */

type Prop = "lin" | "ti" | "causal" | "mem" | "stable" | "inv";
const xin = (t: number) => (t >= 0.5 && t <= 2 ? Math.sin(Math.PI * (t - 0.5) / 1.5) : 0);
const PROPS: Record<Prop, { l: string; yes: [string, (t: number) => number]; no: [string, (t: number) => number]; n: string }> = {
  lin: { l: "Linear", yes: ["y(t) = 3x(t) ✓ linear", (t) => 3 * xin(t)], no: ["y(t) = x²(t) ✗ non-linear", (t) => xin(t) ** 2 * 3], n: "Linear = superposition holds: a·x₁ + b·x₂ → a·y₁ + b·y₂ (additivity + homogeneity). For y = x², doubling the input quadruples the output, so it fails." },
  ti: { l: "Time-invariant", yes: ["y(t) = 2x(t − 0.5) ✓ shift in → same shift out", (t) => 2 * xin(t - 0.5)], no: ["y(t) = t·x(t) ✗ depends on t", (t) => t * xin(t)], n: "Time-invariant: if x(t) → y(t) then x(t − t₀) → y(t − t₀). The system behaves the same at every time. y = t·x(t) changes with t, so it is time-varying." },
  causal: { l: "Causal", yes: ["y(t) = x(t) + x(t − 1) ✓ present + past", (t) => xin(t) + xin(t - 1)], no: ["y(t) = x(t + 1) ✗ needs the future", (t) => xin(t + 1)], n: "Causal: output depends only on present and past inputs (every real-time system). y(t) = x(t + 1) needs a future input, so it is non-causal (only possible offline)." },
  mem: { l: "Memoryless", yes: ["y(t) = 5x(t) ✓ only the present", (t) => 5 * xin(t) * 0.6], no: ["y(t) = x(t) + x(t − 1) ✗ remembers the past", (t) => xin(t) + xin(t - 1)], n: "Memoryless (static): output at t depends only on the input at the same instant t. With memory (dynamic): it also needs past (or future) values." },
  stable: { l: "Stable (BIBO)", yes: ["y(t) = 2x(t) ✓ bounded in → bounded out", (t) => 2 * (t > 0.3 ? 1 : 0)], no: ["y(t) = t·x(t), with x(t) = 1 ✗ grows to ∞", (t) => (t > 0.3 ? t : 0)], n: "BIBO stable: every bounded input |x(t)| < M gives a bounded output |y(t)| < K. For y = t·x(t), the bounded input x = 1 gives y = t, which grows without limit." },
  inv: { l: "Invertible", yes: ["y(t) = 2x(t) ✓ recover x = y/2", (t) => 2 * xin(t)], no: ["y(t) = x²(t) ✗ x = 1 and x = −1 both give 1", (t) => xin(t) ** 2 * 2], n: "Invertible: distinct inputs give distinct outputs, so the input can be recovered from the output (an inverse system exists). y = x² is non-invertible." },
};

export function SystemProps() {
  const [k, setK] = useState<Prop>("lin");
  const v = PROPS[k];
  const W = 520;
  const sx = lin(0, 4, 20, 240);
  const sy = lin(-0.4, 4.2, 120, 30);
  return (
    <Fig title="x(t) → [ System ] → y(t): basic properties" hint="A system is a process or device that transforms an input signal x(t) into an output y(t) = T[x(t)]. Pick a property: blue passes, orange fails.">
      <Seg value={k} onChange={setK} label="Property" options={(Object.keys(PROPS) as Prop[]).map((x) => ({ v: x, l: PROPS[x].l }))} />
      <svg viewBox={`0 0 ${W} 150`} className="w-full" role="img" aria-label={`${v.yes[0]}; ${v.no[0]}`}>
        <text x={20} y={14} {...T} className="text-secondary-fg">
          Input x(t){k === "stable" ? " = 1 (bounded)" : " (one pulse)"}
        </text>
        <path d={wave(k === "stable" ? (t) => (t > 0.3 ? 1 : 0) : xin, 0, 4, sx, sy)} fill="none" stroke={AX} strokeWidth={2.5} />
        <line x1={20} x2={240} y1={sy(0)} y2={sy(0)} stroke={GRID} strokeDasharray="3 4" />
        <path d={wave(v.yes[1], 0, 4, lin(0, 4, 280, 510), sy)} fill="none" stroke="var(--ds-hue-blue)" strokeWidth={2.5} />
        <path d={wave(v.no[1], 0, 4, lin(0, 4, 280, 510), sy)} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={2.5} strokeDasharray="6 3" />
        <line x1={280} x2={510} y1={sy(0)} y2={sy(0)} stroke={GRID} strokeDasharray="3 4" />
        <text x={280} y={14} {...T} className="text-secondary-fg">
          Outputs y(t)
        </text>
        <text x={280} y={140} {...T} fill="var(--ds-hue-blue)" fontSize={9}>
          {v.yes[0]}
        </text>
        <text x={20} y={140} {...T} fill="var(--ds-hue-orange)" fontSize={9}>
          {v.no[0]}
        </text>
      </svg>
      <Note>{v.n}</Note>
    </Fig>
  );
}

/* ================================================================== Spectral analysis: Fourier series of a square wave */

export function Fourier() {
  const [N, setN] = useState(3);
  const W = 520;
  const sx = lin(0, 2, 40, W - 10);
  const sy = lin(-1.4, 1.4, 110, 10);
  const odd = Array.from({ length: N }, (_, k) => 2 * k + 1);
  const x = (t: number) => odd.reduce((s, n) => s + (4 / (Math.PI * n)) * Math.sin(2 * Math.PI * n * t), 0);
  const sq = (t: number) => (t % 1 < 0.5 ? 1 : -1);
  const fx = lin(0, 18, 40, W - 20);
  const fy = lin(0, 1.35, 230, 150);
  return (
    <Fig title="Spectral analysis: a square wave = sum of odd harmonics" hint="Fourier: any periodic signal = sum of sines at f, 3f, 5f… (here 1 Hz). Magnitude spectrum = strength 4/(πn) of each harmonic. More harmonics → sharper edges but more bandwidth: the bandwidth needed to send the signal grows.">
      <svg viewBox={`0 0 ${W} 262`} className="w-full" role="img" aria-label={`Square wave approximated with ${N} odd harmonics`}>
        <text x={40} y={10} {...T} className="text-secondary-fg">
          Time domain: ideal square (dashed) vs sum of {N} harmonic{N > 1 ? "s" : ""}
        </text>
        <path d={wave(sq, 0, 2, sx, sy, 800)} fill="none" stroke={AX} strokeWidth={1.5} strokeDasharray="5 4" />
        <path d={wave(x, 0, 2, sx, sy, 600)} fill="none" stroke={ACC} strokeWidth={2.5} />
        <text x={40} y={142} {...T} className="text-secondary-fg">
          Magnitude spectrum
        </text>
        <line x1={40} x2={W - 14} y1={230} y2={230} stroke={AX} strokeWidth={2} />
        {Array.from({ length: 9 }, (_, k) => 2 * k + 1).map((n, k) => (
          <g key={n}>
            <rect x={fx(n) - 7} y={fy(4 / (Math.PI * n))} width={14} height={230 - fy(4 / (Math.PI * n))} rx={2} fill={pc(k)} opacity={k < N ? 1 : 0.15} />
            <text x={fx(n)} y={244} textAnchor="middle" {...T} fontSize={9} className="text-secondary-fg">
              {n}f
            </text>
          </g>
        ))}
        <text x={W - 14} y={258} textAnchor="end" {...T} fontSize={9} className="text-secondary-fg">
          frequency → · bandwidth used = {2 * N - 1}f − f = {2 * N - 2}f
        </text>
      </svg>
      <Slider label="Harmonics" value={N} min={1} max={9} step={1} onChange={setN} />
    </Fig>
  );
}

/* ================================================================== Guided media */

type Med = "tp" | "coax" | "fiber";
const MEDIA: Record<Med, { l: string; rows: [string, string][] }> = {
  tp: { l: "Twisted pair", rows: [["Build", "Two insulated copper wires twisted together; twisting cancels noise and crosstalk. UTP / STP (shielded)."], ["Bandwidth / speed", "Up to ~100 MHz; 10 Mbps–10 Gbps (Cat 5e/6) over ~100 m"], ["Use", "Telephone lines, Ethernet LANs (RJ-45)"], ["Cost", "Cheapest, flexible; most affected by noise"]] },
  coax: { l: "Coaxial cable", rows: [["Build", "Central copper core, insulator, braided metal shield, outer jacket. The shield blocks interference."], ["Bandwidth / speed", "Up to ~500 MHz–1 GHz; better than twisted pair over longer distances"], ["Use", "Cable TV, CCTV, older Ethernet (10Base2/5)"], ["Cost", "Medium; bulkier"]] },
  fiber: { l: "Optical fibre", rows: [["Build", "Glass core with a cladding of lower refractive index; light pulses travel by total internal reflection."], ["Bandwidth / speed", "Very high (THz); Gbps–Tbps over many km"], ["Use", "Internet backbones, undersea cables, FTTH"], ["Cost", "Expensive to install and join; immune to EMI, very secure, light"]] },
};

export function GuidedMedia() {
  const [m, setM] = useState<Med>("fiber");
  return (
    <Fig title="Guided (wired) media" hint="Guided media direct the signal along a physical path. Order by bandwidth, distance and noise immunity: twisted pair < coaxial < optical fibre.">
      <Seg value={m} onChange={setM} label="Medium" options={(Object.keys(MEDIA) as Med[]).map((x) => ({ v: x, l: MEDIA[x].l }))} />
      <svg viewBox="0 0 520 140" className="w-full" role="img" aria-label={`Structure of ${MEDIA[m].l}`}>
        {m === "tp" && (
          <>
            <path d={wave((t) => Math.sin(2 * Math.PI * 6 * t), 0, 1, lin(0, 1, 30, 490), lin(-1, 1, 100, 40))} fill="none" stroke="var(--ds-hue-orange)" strokeWidth={9} strokeLinecap="round" />
            <path d={wave((t) => -Math.sin(2 * Math.PI * 6 * t), 0, 1, lin(0, 1, 30, 490), lin(-1, 1, 100, 40))} fill="none" stroke="var(--ds-hue-blue)" strokeWidth={9} strokeLinecap="round" />
            <text x={260} y={128} textAnchor="middle" {...T} className="text-secondary-fg">
              two insulated copper wires twisted around each other
            </text>
          </>
        )}
        {m === "coax" && (
          <>
            {[
              { r: 58, c: "var(--ds-hue-purple)", l: "outer jacket" },
              { r: 48, c: "var(--ds-border-strong)", l: "braided shield" },
              { r: 40, c: "var(--ds-hue-yellow)", l: "insulator" },
              { r: 12, c: "var(--ds-hue-orange)", l: "copper core" },
            ].map((x, k) => (
              <g key={x.l}>
                <circle cx={110} cy={70} r={x.r} fill={x.c} stroke="white" strokeWidth={1.5} />
                <line x1={110 + x.r * 0.7} y1={70 - x.r * 0.7} x2={250} y2={22 + k * 30} stroke={AX} strokeWidth={1} />
                <text x={256} y={26 + k * 30} {...T}>
                  {x.l}
                </text>
              </g>
            ))}
          </>
        )}
        {m === "fiber" && (
          <>
            <rect x={20} y={30} width={480} height={80} rx={10} fill="var(--ds-hue-blue)" opacity={0.25} />
            <rect x={20} y={52} width={480} height={36} fill="var(--ds-hue-teal)" opacity={0.45} />
            <path d="M20 70 L80 54 L150 86 L220 54 L290 86 L360 54 L430 86 L500 60" fill="none" stroke="var(--ds-hue-yellow)" strokeWidth={3} className="flow-dash" strokeDasharray="10 4" />
            <text x={26} y={44} {...T}>
              cladding (lower n)
            </text>
            <text x={26} y={102} {...T}>
              cladding
            </text>
            <text x={500} y={74} textAnchor="end" {...T}>
              core
            </text>
            <text x={260} y={128} textAnchor="middle" {...T} className="text-secondary-fg">
              light bounces by total internal reflection at the core–cladding boundary
            </text>
          </>
        )}
      </svg>
      <MiniTable head={["", MEDIA[m].l]} rows={MEDIA[m].rows} />
    </Fig>
  );
}

/* ================================================================== Microwave: terrestrial and satellite */

/** y of the curved ground "M0 175 Q260 120 520 175" at x. */
const ground = (x: number) => {
  const t = x / 520;
  return 175 - 110 * t * (1 - t);
};

export function Microwave() {
  const [m, setM] = useState<"ter" | "sat">("ter");
  return (
    <Fig title={m === "ter" ? "Terrestrial microwave: line-of-sight relay" : "Satellite microwave: uplink and downlink"} hint={m === "ter" ? "Parabolic dishes on tall towers aimed at each other (1–40 GHz). Earth’s curvature limits a hop to ~50 km, so relay towers repeat the signal. Used for long-distance telephone/TV links where cable is hard to lay. Affected by rain and obstacles." : "A geostationary satellite (~36,000 km up) is a relay station: it receives the uplink (e.g. 6 GHz), amplifies it and sends it back on a different downlink (e.g. 4 GHz) to a wide footprint. Used for TV broadcast (DTH), remote areas, GPS. Round-trip delay ≈ 0.25 s."}>
      <Seg value={m} onChange={setM} label="Kind" options={[{ v: "ter", l: "Terrestrial" }, { v: "sat", l: "Satellite" }]} />
      <svg viewBox="0 0 520 190" className="w-full" role="img" aria-label={m === "ter" ? "Microwave towers relaying a beam across curved earth" : "Ground stations linked through a satellite"}>
        <ArrowDefs id="mw-a" color={ACC} />
        <ArrowDefs id="mw-b" color="var(--ds-hue-orange)" />
        <path d="M0 175 Q260 120 520 175 L520 190 L0 190 Z" fill="var(--ds-hue-green)" opacity={0.35} />
        {m === "ter" ? (
          <>
            {[60, 260, 460].map((x, k) => {
              const g = ground(x);
              return (
                <g key={x}>
                  <line x1={x} x2={x} y1={g} y2={g - 70} stroke={AX} strokeWidth={4} />
                  <path d={`M${x - 10} ${g - 76} q10 10 20 0`} fill="none" stroke={pc(k)} strokeWidth={4} />
                  <text x={x} y={g + 16} textAnchor="middle" {...T}>
                    {k === 1 ? "relay" : k === 0 ? "tower A" : "tower B"}
                  </text>
                </g>
              );
            })}
            <line x1={72} y1={ground(60) - 74} x2={248} y2={ground(260) - 74} stroke={ACC} strokeWidth={3} strokeDasharray="8 5" className="flow-dash" markerEnd="url(#mw-a)" />
            <line x1={272} y1={ground(260) - 74} x2={448} y2={ground(460) - 74} stroke={ACC} strokeWidth={3} strokeDasharray="8 5" className="flow-dash" markerEnd="url(#mw-a)" />
            <text x={160} y={ground(160) - 96} textAnchor="middle" {...T} fill={ACC}>
              line of sight ≈ 50 km
            </text>
          </>
        ) : (
          <>
            <rect x={240} y={14} width={40} height={18} rx={3} fill="var(--ds-hue-purple)" />
            <rect x={212} y={18} width={24} height={10} fill="var(--ds-hue-blue)" />
            <rect x={284} y={18} width={24} height={10} fill="var(--ds-hue-blue)" />
            <text x={260} y={48} textAnchor="middle" {...T}>
              GEO satellite (transponder)
            </text>
            <line x1={90} y1={150} x2={240} y2={36} stroke={ACC} strokeWidth={3} strokeDasharray="8 5" className="flow-dash" markerEnd="url(#mw-a)" />
            <line x1={280} y1={36} x2={430} y2={150} stroke="var(--ds-hue-orange)" strokeWidth={3} strokeDasharray="8 5" className="flow-dash" markerEnd="url(#mw-b)" />
            <path d="M270 36 L330 160 L520 160 L520 140 Z" fill="var(--ds-hue-orange)" opacity={0.08} />
            <text x={120} y={100} {...T} fill={ACC}>
              uplink 6 GHz
            </text>
            <text x={400} y={100} textAnchor="end" {...T} fill="var(--ds-hue-orange)">
              downlink 4 GHz
            </text>
            <text x={80} y={168} textAnchor="middle" {...T}>
              earth station
            </text>
            <text x={440} y={168} textAnchor="middle" {...T}>
              receivers (footprint)
            </text>
          </>
        )}
      </svg>
    </Fig>
  );
}

/* ================================================================== Wireless propagation */

type Prop2 = "ground" | "sky" | "los";
export function Propagation() {
  const [m, setM] = useState<Prop2>("sky");
  const note: Record<Prop2, string> = {
    ground: "Ground-wave propagation (below ~2 MHz): low-frequency waves hug the Earth’s curved surface and follow it beyond the horizon. Range depends on power. E.g. AM radio, maritime navigation.",
    sky: "Sky-wave propagation (2–30 MHz): waves go up and are reflected (refracted) back by the ionosphere, hopping long distances with little power. E.g. shortwave radio, amateur radio.",
    los: "Line-of-sight propagation (above ~30 MHz): high-frequency waves go straight, so antennas must see each other (or a satellite). E.g. FM, TV, mobile, microwave, satellite.",
  };
  const on = (k: Prop2) => (m === k ? 1 : 0.18);
  return (
    <Fig title="Wireless propagation modes" hint="Which mode a wave uses depends mainly on its frequency.">
      <Seg value={m} onChange={setM} label="Mode" options={[{ v: "ground", l: "Ground wave" }, { v: "sky", l: "Sky wave" }, { v: "los", l: "Line of sight" }]} />
      <svg viewBox="0 0 520 190" className="w-full" role="img" aria-label={note[m]}>
        <ArrowDefs id="pr-a" color={ACC} />
        <path d="M0 18 Q260 -10 520 18" fill="none" stroke="var(--ds-hue-purple)" strokeWidth={10} opacity={0.35} />
        <text x={260} y={30} textAnchor="middle" {...T} fill="var(--ds-hue-purple)">
          ionosphere
        </text>
        <path d="M0 180 Q260 110 520 180 L520 190 L0 190Z" fill="var(--ds-hue-green)" opacity={0.35} />
        <line x1={50} x2={50} y1={168} y2={128} stroke={AX} strokeWidth={4} />
        <circle cx={50} cy={126} r={5} fill={ACC} />
        <text x={50} y={186} textAnchor="middle" {...T}>
          Tx
        </text>
        <path d="M56 160 Q260 100 470 165" fill="none" stroke={ACC} strokeWidth={3} strokeDasharray="7 5" className={m === "ground" ? "flow-dash" : undefined} opacity={on("ground")} markerEnd="url(#pr-a)" />
        <path d="M54 124 L200 16 L340 140 L440 20 L500 70" fill="none" stroke={ACC} strokeWidth={3} strokeDasharray="7 5" className={m === "sky" ? "flow-dash" : undefined} opacity={on("sky")} markerEnd="url(#pr-a)" />
        <line x1={56} y1={124} x2={300} y2={108} stroke={ACC} strokeWidth={3} strokeDasharray="7 5" className={m === "los" ? "flow-dash" : undefined} opacity={on("los")} markerEnd="url(#pr-a)" />
        <line x1={306} x2={306} y1={130} y2={106} stroke={AX} strokeWidth={4} opacity={on("los")} />
        <text x={306} y={100} textAnchor="middle" {...T} opacity={on("los")}>
          Rx
        </text>
      </svg>
      <Note>{note[m]}</Note>
    </Fig>
  );
}
