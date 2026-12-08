"use client";

// Data Communication visuals, networks side: the communication model, topologies, devices, OSI and TCP/IP,
// transmission modes, and switching (circuit, packet, datagram, virtual circuit, X.25 / Frame Relay / ATM).
import { ChevronRight, Laptop, Monitor, Server, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { ACC, AX, ArrowDefs, GRID, Note, Stat, T, steps, wave } from "./dc-kit";
import { Box, Controls, Fig, Seg, pc, usePlayer } from "./kit";
import { cn } from "@/lib/utils";

/* ================================================================== Communication model */

const MODEL = [
  { t: "Source", d: "Generates the data (the message): a computer, phone or camera. Here: the text “Hi” = bits 01001000 01101001." },
  { t: "Transmitter", d: "Converts the data into a signal that suits the medium (e.g. a MODEM turns bits into voltage or a modulated wave)." },
  { t: "Medium", d: "Carries the signal: twisted pair, coaxial cable, optical fibre or wireless. On the way it is weakened (attenuation) and picks up noise." },
  { t: "Receiver", d: "Takes the signal from the medium and converts it back into data (demodulation / decoding), cleaning up the noise." },
  { t: "Destination", d: "Takes in (absorbs) the data: a computer, phone or TV. It reads “Hi”." },
];

export function DcModel() {
  const [p, ref] = usePlayer(MODEL.length, { ms: 1700, start: "start" });
  const bits = "0100100001101001".slice(0, 8);
  const lv = bits.split("").map((b) => [b === "1" ? 1 : 0]);
  const sy = (v: number) => 62 - v * 40;
  const clean = steps(lv, 20, 60, sy);
  const noisy = wave((t) => {
    const k = Math.min(7, Math.floor(t));
    const b = bits[k] === "1" ? 1 : 0;
    return 0.15 + b * 0.55 + 0.12 * Math.sin(t * 23) + 0.07 * Math.sin(t * 61);
  }, 0, 8, (t) => 20 + t * 60, sy, 400);
  return (
    <Fig title="Simplified data communication system" hint="Five components of data communication: message, sender, receiver, transmission medium and protocol (the rules both sides agree on).">
      <div ref={ref}>
        <div className="flex flex-wrap items-center gap-1.5">
          {MODEL.map((m, k) => (
            <div key={m.t} className="flex items-center gap-1.5">
              <button type="button" onClick={() => p.go(k)}>
                <Box on={k === p.i}>{m.t}</Box>
              </button>
              {k < MODEL.length - 1 && <ChevronRight className="size-4 text-primary" aria-hidden />}
            </div>
          ))}
        </div>
        <svg viewBox="0 0 520 80" className="mt-3 w-full rounded-lg bg-subtle" role="img" aria-label="What the data looks like at this stage">
          {p.i === 0 || p.i === 4 ? (
            <>
              <text x={260} y={36} textAnchor="middle" fontSize={22} fontWeight={800} fill={ACC}>
                “Hi”
              </text>
              <text x={260} y={60} textAnchor="middle" {...T} className="text-secondary-fg">
                data: 01001000 01101001
              </text>
            </>
          ) : (
            <>
              <path d={p.i === 2 ? noisy : clean} fill="none" stroke={p.i === 2 ? "var(--ds-hue-orange)" : ACC} strokeWidth={2.5} />
              {bits.split("").map((b, k) => (
                <text key={k} x={50 + k * 60} y={76} textAnchor="middle" {...T} className="text-secondary-fg">
                  {b}
                </text>
              ))}
              <text x={508} y={14} textAnchor="end" {...T} className="text-secondary-fg">
                {p.i === 1 ? "signal sent" : p.i === 2 ? "weakened + noise" : "signal regenerated"}
              </text>
            </>
          )}
        </svg>
        <Controls p={p}>
          <strong className="font-extrabold">{MODEL[p.i]!.t}:</strong> {MODEL[p.i]!.d}
        </Controls>
      </div>
    </Fig>
  );
}

/* ================================================================== Topologies */

type Topo = "bus" | "star" | "ring" | "mesh" | "hybrid";
const TOPO_NOTE: Record<Topo, { links: string; good: string; bad: string }> = {
  bus: { links: "1 backbone cable + drop lines", good: "Cheap, easy to install, least cable.", bad: "A break in the backbone stops the whole network; collisions grow with traffic." },
  star: { links: "n links (one per device to the hub)", good: "Easy to add devices and find faults; one cable failure affects only one device.", bad: "If the central hub/switch fails, everything stops." },
  ring: { links: "n links (each device to its two neighbours)", good: "Orderly access (token passing), no collisions.", bad: "One broken device or link can break the ring (unless dual ring)." },
  mesh: { links: "n(n − 1)/2 links → 5 devices = 10 links", good: "Most reliable: many paths, dedicated links, secure.", bad: "Most cable and I/O ports: expensive and hard to install." },
  hybrid: { links: "Mix of the above", good: "Flexible: e.g. star LANs joined by a bus backbone.", bad: "Complex to design and manage." },
};

export function Topology() {
  const [t, setT] = useState<Topo>("star");
  const n = 5;
  const C = { x: 260, y: 100 };
  const ring = Array.from({ length: n }, (_, k) => ({ x: C.x + 120 * Math.cos(-Math.PI / 2 + (2 * Math.PI * k) / n), y: C.y + 72 * Math.sin(-Math.PI / 2 + (2 * Math.PI * k) / n) }));
  const busNodes = Array.from({ length: n }, (_, k) => ({ x: 80 + k * 90, y: k % 2 ? 160 : 40 }));
  const lines: [number, number, number, number][] = [];
  let nodes = ring;
  let hub: { x: number; y: number } | null = null;
  if (t === "bus") {
    nodes = busNodes;
    for (const b of busNodes) lines.push([b.x, b.y, b.x, 100]);
    lines.push([50, 100, 470, 100]);
  } else if (t === "star") {
    hub = C;
    for (const a of ring) lines.push([a.x, a.y, C.x, C.y]);
  } else if (t === "ring") {
    ring.forEach((a, k) => {
      const b = ring[(k + 1) % n]!;
      lines.push([a.x, a.y, b.x, b.y]);
    });
  } else if (t === "mesh") {
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) lines.push([ring[i]!.x, ring[i]!.y, ring[j]!.x, ring[j]!.y]);
  } else {
    const h1 = { x: 140, y: 70 };
    const h2 = { x: 380, y: 70 };
    nodes = [
      { x: 70, y: 150 },
      { x: 160, y: 160 },
      { x: 330, y: 160 },
      { x: 420, y: 160 },
      { x: 470, y: 30 },
    ];
    lines.push([40, 110, 480, 110]);
    lines.push([h1.x, h1.y, h1.x, 110], [h2.x, h2.y, h2.x, 110]);
    lines.push([nodes[0]!.x, nodes[0]!.y, h1.x, h1.y], [nodes[1]!.x, nodes[1]!.y, h1.x, h1.y], [nodes[2]!.x, nodes[2]!.y, h2.x, h2.y], [nodes[3]!.x, nodes[3]!.y, h2.x, h2.y], [nodes[4]!.x, nodes[4]!.y, h2.x, h2.y]);
    hub = null;
    return (
      <TopoFrame t={t} setT={setT}>
        {lines.map((l, k) => (
          <line key={k} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={k === 0 ? ACC : AX} strokeWidth={k === 0 ? 4 : 2} />
        ))}
        {[h1, h2].map((h, k) => (
          <g key={k}>
            <rect x={h.x - 22} y={h.y - 13} width={44} height={26} rx={6} fill={ACC} />
            <text x={h.x} y={h.y + 4} textAnchor="middle" {...T} fill="white">
              hub
            </text>
          </g>
        ))}
        {nodes.map((a, k) => (
          <Node key={k} x={a.x} y={a.y} k={k} />
        ))}
        <text x={260} y={104} textAnchor="middle" {...T} className="text-secondary-fg">
          bus backbone joining two stars
        </text>
      </TopoFrame>
    );
  }
  return (
    <TopoFrame t={t} setT={setT}>
      {lines.map((l, k) => (
        <line key={k} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={t === "bus" && k === lines.length - 1 ? ACC : AX} strokeWidth={t === "bus" && k === lines.length - 1 ? 4 : 2} />
      ))}
      {hub && (
        <g>
          <rect x={hub.x - 26} y={hub.y - 14} width={52} height={28} rx={6} fill={ACC} />
          <text x={hub.x} y={hub.y + 4} textAnchor="middle" {...T} fill="white">
            hub/switch
          </text>
        </g>
      )}
      {nodes.map((a, k) => (
        <Node key={k} x={a.x} y={a.y} k={k} />
      ))}
    </TopoFrame>
  );
}

function Node({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={15} fill={pc(k)} />
      <text x={x} y={y + 4} textAnchor="middle" {...T} fill="white">
        {String.fromCharCode(65 + k)}
      </text>
    </g>
  );
}

function TopoFrame({ t, setT, children }: { t: Topo; setT: (v: Topo) => void; children: React.ReactNode }) {
  const n = TOPO_NOTE[t];
  return (
    <Fig title="Network topologies" hint="Topology = the physical or logical arrangement of devices (nodes) and links in a network.">
      <Seg value={t} onChange={setT} label="Topology" options={(["bus", "star", "ring", "mesh", "hybrid"] as Topo[]).map((v) => ({ v, l: v[0]!.toUpperCase() + v.slice(1) }))} />
      <svg viewBox="0 0 520 200" className="w-full" role="img" aria-label={`${t} topology with five devices`}>
        {children}
      </svg>
      <Note>
        <strong className="font-extrabold">Links:</strong> {n.links}. <strong className="font-extrabold text-success">+</strong> {n.good} <strong className="font-extrabold text-danger">−</strong> {n.bad}
      </Note>
    </Fig>
  );
}

/* ================================================================== Hub, switch, router */

type Dev = "hub" | "switch" | "router";
export function Devices() {
  const [d, setD] = useState<Dev>("hub");
  const pcs = [
    { x: 70, y: 40, l: "A" },
    { x: 70, y: 150, l: "B" },
    { x: 450, y: 40, l: "C" },
    { x: 450, y: 150, l: "D" },
  ];
  const dev = { x: 260, y: 95 };
  const lit = (l: string) => (d === "hub" ? true : l === "A" || l === "C");
  const note: Record<Dev, string> = {
    hub: "Hub (layer 1): a multiport repeater. A frame from A is copied to EVERY port (B, C and D). One collision domain, no addressing, half duplex.",
    switch: "Switch (layer 2): learns MAC addresses in its table and forwards A’s frame ONLY to C’s port. Each port is its own collision domain; full duplex.",
    router: "Router (layer 3): joins DIFFERENT networks (192.168.1.0 ↔ 10.0.0.0). It reads the IP address and picks the best path using its routing table.",
  };
  return (
    <Fig title="Hub vs switch vs router: A sends to C" hint="Other components: NIC (network card in each host), repeater (regenerates the signal), bridge (joins two LAN segments), gateway (joins networks with different protocols), MODEM (digital ↔ analog).">
      <Seg value={d} onChange={setD} label="Device" options={[{ v: "hub", l: "Hub" }, { v: "switch", l: "Switch" }, { v: "router", l: "Router" }]} />
      <svg viewBox="0 0 520 190" className="w-full" role="img" aria-label={note[d]}>
        {d === "router" && (
          <>
            <rect x={14} y={8} width={170} height={174} rx={12} fill="none" stroke="var(--ds-hue-blue)" strokeDasharray="6 4" strokeWidth={2} />
            <rect x={336} y={8} width={170} height={174} rx={12} fill="none" stroke="var(--ds-hue-green)" strokeDasharray="6 4" strokeWidth={2} />
            <text x={30} y={100} {...T} fill="var(--ds-hue-blue)">
              192.168.1.0
            </text>
            <text x={490} y={100} textAnchor="end" {...T} fill="var(--ds-hue-green)">
              10.0.0.0
            </text>
          </>
        )}
        {pcs.map((p) => (
          <line key={p.l} x1={p.x} y1={p.y} x2={dev.x} y2={dev.y} stroke={lit(p.l) ? ACC : GRID} strokeWidth={lit(p.l) ? 3 : 2} strokeDasharray={lit(p.l) ? "6 5" : undefined} className={lit(p.l) ? "flow-dash" : undefined} />
        ))}
        <rect x={dev.x - 40} y={dev.y - 18} width={80} height={36} rx={8} fill={ACC} />
        <text x={dev.x} y={dev.y + 4} textAnchor="middle" {...T} fill="white" fontSize={12}>
          {d.toUpperCase()}
        </text>
        {pcs.map((p, k) => (
          <g key={p.l}>
            <rect x={p.x - 22} y={p.y - 16} width={44} height={32} rx={6} fill={p.l === "A" ? "var(--ds-hue-orange)" : lit(p.l) ? pc(k) : "var(--ds-border)"} />
            <text x={p.x} y={p.y + 4} textAnchor="middle" {...T} fill="white" fontSize={12}>
              {p.l}
            </text>
          </g>
        ))}
        {d === "switch" && (
          <g className="text-secondary-fg">
            <text x={260} y={150} textAnchor="middle" {...T} fontSize={9}>
              MAC table: A→port1 · B→port2 · C→port3 · D→port4
            </text>
          </g>
        )}
      </svg>
      <Note>{note[d]}</Note>
    </Fig>
  );
}

/* ================================================================== OSI */

const OSI = [
  { l: "Application", pdu: "Data", h: "AH", f: "Interface for the user’s programs: HTTP, FTP, SMTP, DNS." },
  { l: "Presentation", pdu: "Data", h: "PH", f: "Translation (ASCII ↔ EBCDIC), encryption and compression." },
  { l: "Session", pdu: "Data", h: "SH", f: "Opens, manages and closes the session (dialog); adds sync checkpoints." },
  { l: "Transport", pdu: "Segment", h: "TH", f: "End-to-end delivery: splits into segments, port numbers, flow & error control (TCP/UDP)." },
  { l: "Network", pdu: "Packet", h: "NH", f: "Logical (IP) addressing and routing: finds the best path. IP, ICMP, IGMP; routers." },
  { l: "Data link", pdu: "Frame", h: "DH", f: "Framing, physical (MAC) addressing, flow & error control on one link (adds a trailer, CRC). Switches." },
  { l: "Physical", pdu: "Bits", h: "", f: "Transmits raw bits as signals over the medium: cables, connectors, voltages, data rate. Hubs, repeaters." },
];

export function Osi() {
  const [p, ref] = usePlayer(OSI.length + 1, { ms: 1400, start: "start" });
  const cur = Math.min(p.i, OSI.length - 1);
  const headers = OSI.slice(0, Math.min(p.i + 1, OSI.length)).map((x) => x.h).filter(Boolean).reverse();
  return (
    <Fig title="OSI model: encapsulation down the sender’s stack" hint="Sender: each layer adds its header (data link also a trailer) going DOWN. Receiver: each layer removes its own header going UP (decapsulation). Peer layers talk to each other logically. Mnemonic: All People Seem To Need Data Processing.">
      <div ref={ref} className="grid gap-3 sm:grid-cols-[1fr_1.3fr]">
        <ol className="flex flex-col gap-1">
          {OSI.map((x, k) => (
            <li key={x.l}>
              <button type="button" onClick={() => p.go(k)} className={cn("flex w-full items-center justify-between rounded-lg border-2 px-2.5 py-1 text-left text-xs font-extrabold transition-colors duration-300", k === cur && p.i < OSI.length ? "border-(--ds-accent) bg-primary text-primary-foreground" : k < p.i ? "border-(--ds-accent) bg-accent-subtle text-primary" : "border-border text-secondary-fg")}>
                <span>
                  {7 - k}. {x.l}
                </span>
                <span className="opacity-80">{x.pdu}</span>
              </button>
            </li>
          ))}
          <li className={cn("rounded-lg border-2 border-dashed px-2.5 py-1 text-center text-xs font-extrabold", p.i === OSI.length ? "border-(--ds-accent) text-primary" : "border-border text-secondary-fg")}>Transmission medium → receiver goes back up</li>
        </ol>
        <div className="flex flex-col justify-center gap-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">Data unit now</p>
          <div className="flex flex-wrap items-stretch overflow-hidden rounded-lg border-2 border-border font-mono text-[11px] font-extrabold">
            {p.i >= OSI.length ? (
              <span className="px-2 py-2 tracking-[0.2em] text-primary">0110100101110001…</span>
            ) : (
              <>
                {headers.map((h, k) => (
                  <span key={h} className="px-1.5 py-2 text-white" style={{ background: pc(k) }}>
                    {h}
                  </span>
                ))}
                <span className="flex-1 bg-subtle px-2 py-2">DATA</span>
                {cur >= 5 && <span className="bg-(--ds-hue-red) px-1.5 py-2 text-white">DT</span>}
              </>
            )}
          </div>
        </div>
      </div>
      <Controls p={p}>
        {p.i < OSI.length ? (
          <>
            <strong className="font-extrabold">
              Layer {7 - cur} · {OSI[cur]!.l}:
            </strong>{" "}
            {OSI[cur]!.f}
          </>
        ) : (
          <>
            <strong className="font-extrabold">On the wire:</strong> the frame travels as bits. At the receiver the physical layer rebuilds the frame and each layer strips its header on the way up to the application.
          </>
        )}
      </Controls>
    </Fig>
  );
}

const TCPIP = [
  { l: "Application", osi: [0, 1, 2], pr: "HTTP, FTP, SMTP, DNS, TELNET", c: "var(--ds-hue-blue)" },
  { l: "Transport", osi: [3], pr: "TCP (reliable, connection-oriented), UDP (fast, connectionless)", c: "var(--ds-hue-green)" },
  { l: "Internet (Network)", osi: [4], pr: "IP, ICMP, IGMP, ARP", c: "var(--ds-hue-orange)" },
  { l: "Network access (Data link + Physical)", osi: [5, 6], pr: "Ethernet, Wi-Fi, PPP; cables and signals", c: "var(--ds-hue-pink)" },
];

export function TcpIp() {
  const [sel, setSel] = useState(0);
  const H = 26;
  const G = 4;
  return (
    <Fig title="OSI (7 layers) vs TCP/IP (4 layers)" hint="TCP/IP merges OSI’s top three layers into one Application layer and the bottom two into Network access (some books keep Data link and Physical separate: a 5-layer model).">
      <svg viewBox="0 0 520 234" className="w-full" role="img" aria-label="OSI layers mapped to TCP/IP layers">
        <text x={110} y={12} textAnchor="middle" {...T} className="text-secondary-fg">
          OSI model
        </text>
        <text x={400} y={12} textAnchor="middle" {...T} className="text-secondary-fg">
          TCP/IP model
        </text>
        {OSI.map((x, k) => {
          const owner = TCPIP.findIndex((t) => t.osi.includes(k));
          return (
            <g key={x.l} onClick={() => setSel(owner)} className="cursor-pointer">
              <rect x={20} y={20 + k * (H + G)} width={180} height={H} rx={6} fill={owner === sel ? TCPIP[owner]!.c : "var(--ds-bg-subtle, transparent)"} stroke={TCPIP[owner]!.c} strokeWidth={2} />
              <text x={110} y={37 + k * (H + G)} textAnchor="middle" {...T} fill={owner === sel ? "white" : "currentColor"}>
                {7 - k}. {x.l}
              </text>
            </g>
          );
        })}
        {TCPIP.map((t, k) => {
          const y0 = 20 + t.osi[0]! * (H + G);
          const y1 = 20 + t.osi[t.osi.length - 1]! * (H + G) + H;
          return (
            <g key={t.l} onClick={() => setSel(k)} className="cursor-pointer">
              <path d={`M200 ${y0 + 4} L310 ${y0 + 4} M200 ${y1 - 4} L310 ${y1 - 4}`} stroke={t.c} strokeWidth={1.5} strokeDasharray="4 4" />
              <rect x={310} y={y0} width={190} height={y1 - y0} rx={8} fill={k === sel ? t.c : "transparent"} stroke={t.c} strokeWidth={2} />
              <text x={405} y={(y0 + y1) / 2 + 4} textAnchor="middle" {...T} fill={k === sel ? "white" : "currentColor"} fontSize={t.l.length > 22 ? 9 : 10}>
                {t.l}
              </text>
            </g>
          );
        })}
      </svg>
      <Seg value={String(sel)} onChange={(v) => setSel(Number(v))} label="TCP/IP layer" options={TCPIP.map((t, k) => ({ v: String(k), l: t.l.split(" ")[0]! }))} />
      <Note>
        <strong className="font-extrabold">{TCPIP[sel]!.l}:</strong> {TCPIP[sel]!.pr}.
      </Note>
    </Fig>
  );
}

/* ================================================================== Transmission modes */

type Duplex = "simplex" | "half" | "full";
export function DuplexModes() {
  const [m, setM] = useState<Duplex>("half");
  const [dir, setDir] = useState(0);
  useEffect(() => {
    if (m !== "half") return;
    const id = setInterval(() => setDir((d) => 1 - d), 1500);
    return () => clearInterval(id);
  }, [m]);
  const note: Record<Duplex, string> = {
    simplex: "Simplex: one direction only, always. One device only sends, the other only receives. E.g. keyboard → computer, TV/radio broadcast.",
    half: "Half duplex: both directions, but ONE AT A TIME on the shared channel; devices take turns (t₁ then t₂). E.g. walkie-talkie.",
    full: "Full duplex: both directions AT THE SAME TIME (separate paths or split capacity). E.g. telephone call.",
  };
  const right = m === "simplex" || m === "full" || dir === 0;
  const left = m === "full" || (m === "half" && dir === 1);
  return (
    <Fig title="Direction of data flow" hint="Modes are classified by the direction of exchange: simplex, half duplex and full duplex.">
      <Seg value={m} onChange={setM} label="Mode" options={[{ v: "simplex", l: "Simplex" }, { v: "half", l: "Half duplex" }, { v: "full", l: "Full duplex" }]} />
      <svg viewBox="0 0 520 130" className="w-full" role="img" aria-label={note[m]}>
        <ArrowDefs id="dx-a" color={ACC} />
        <ArrowDefs id="dx-b" color="var(--ds-hue-orange)" />
        <rect x={20} y={35} width={100} height={60} rx={10} fill="var(--ds-hue-blue)" />
        <text x={70} y={70} textAnchor="middle" {...T} fill="white" fontSize={12}>
          Device 1
        </text>
        <rect x={400} y={35} width={100} height={60} rx={10} fill="var(--ds-hue-green)" />
        <text x={450} y={70} textAnchor="middle" {...T} fill="white" fontSize={12}>
          Device 2
        </text>
        <line x1={128} y1={52} x2={390} y2={52} stroke={right ? ACC : GRID} strokeWidth={4} strokeDasharray="8 5" className={right ? "flow-dash" : undefined} markerEnd={right ? "url(#dx-a)" : undefined} />
        <line x1={390} y1={80} x2={128} y2={80} stroke={left ? "var(--ds-hue-orange)" : GRID} strokeWidth={4} strokeDasharray="8 5" className={left ? "flow-dash" : undefined} markerEnd={left ? "url(#dx-b)" : undefined} opacity={m === "simplex" ? 0.25 : 1} />
        <text x={260} y={22} textAnchor="middle" {...T} className="text-secondary-fg">
          {m === "half" ? (dir === 0 ? "time t₁: 1 → 2" : "time t₂: 2 → 1") : m === "full" ? "same time t: both ways" : "only 1 → 2"}
        </text>
        <text x={260} y={112} textAnchor="middle" {...T} className="text-secondary-fg">
          {m === "simplex" ? "e.g. keyboard → CPU, TV broadcast" : m === "half" ? "e.g. walkie-talkie" : "e.g. telephone"}
        </text>
      </svg>
      <Note>{note[m]}</Note>
    </Fig>
  );
}

export function SyncAsync() {
  const [m, setM] = useState<"async" | "sync">("async");
  type Cell = { b: string; k: "idle" | "start" | "stop" | "data" | "syn" };
  const chars = ["01000001", "01000010"];
  const cells: Cell[] = [];
  if (m === "async") {
    for (const c of chars) {
      cells.push({ b: "1", k: "idle" }, { b: "0", k: "start" });
      for (const b of c) cells.push({ b, k: "data" });
      cells.push({ b: "1", k: "stop" });
    }
    cells.push({ b: "1", k: "idle" }, { b: "1", k: "idle" });
  } else {
    for (const b of "01111110") cells.push({ b, k: "syn" });
    for (const c of chars) for (const b of c) cells.push({ b, k: "data" });
    for (const b of "01111110") cells.push({ b, k: "syn" });
  }
  const w = 500 / cells.length;
  const sy = (v: number) => 70 - v * 36;
  const path = steps(cells.map((c) => [c.b === "1" ? 1 : 0]), 10, w, sy);
  const col = (k: Cell["k"]) => (k === "start" ? "var(--ds-hue-green)" : k === "stop" ? "var(--ds-hue-red)" : k === "syn" ? "var(--ds-hue-purple)" : k === "data" ? ACC : "var(--ds-border)");
  return (
    <Fig title="Asynchronous vs synchronous transmission" hint="Async: 8 data bits need 10 bits on the line (start + stop) → 80 % efficiency, gaps of any length. Sync: one clock shared, a long block framed by sync bytes → little overhead, no gaps.">
      <Seg value={m} onChange={setM} label="Timing" options={[{ v: "async", l: "Asynchronous (start/stop bits)" }, { v: "sync", l: "Synchronous (sync bytes, shared clock)" }]} />
      <svg viewBox="0 0 520 100" className="w-full" role="img" aria-label={`${m} transmission of the characters A and B`}>
        {cells.map((c, k) => (
          <rect key={k} x={10 + k * w} y={80} width={w - 0.5} height={14} fill={col(c.k)} opacity={c.k === "idle" ? 0.5 : 0.9} />
        ))}
        <path d={path} fill="none" stroke="currentColor" strokeWidth={2} />
        {m === "sync" && (
          <line x1={10} x2={510} y1={20} y2={20} stroke="var(--ds-hue-purple)" strokeDasharray="2 3" strokeWidth={1.5} />
        )}
        <text x={10} y={14} {...T} className="text-secondary-fg">
          {m === "async" ? "character A … gap … character B" : "clock ticks shared by sender and receiver"}
        </text>
      </svg>
      <div className="mt-1 flex flex-wrap gap-2 text-[11px] font-extrabold">
        {(m === "async" ? (["start", "data", "stop", "idle"] as const) : (["syn", "data"] as const)).map((k) => (
          <span key={k} className="flex items-center gap-1">
            <span className="size-3 rounded-sm" style={{ background: col(k) }} />
            {k === "syn" ? "sync byte" : k === "idle" ? "idle (1s)" : `${k} bit${k === "data" ? "s" : ""}`}
          </span>
        ))}
      </div>
    </Fig>
  );
}

export function SerialParallel() {
  const [p, ref] = usePlayer(9, { ms: 700, start: "start" });
  const byte = "11001010";
  const sent = p.i;
  return (
    <Fig title="Serial vs parallel: sending the byte 11001010" hint="Serial: 1 wire, 8 clock ticks (cheap, good for long distance: USB, Ethernet). Parallel: 8 wires, 1 tick (fast, but skew and crosstalk limit it to short distances: old printer cables, internal buses).">
      <div ref={ref} className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">Serial · 1 wire</p>
          <div className="flex items-center gap-1 rounded-lg border-2 border-border p-1.5">
            <span className="text-[10px] font-extrabold text-secondary-fg">TX</span>
            <div className="flex flex-1 justify-end gap-0.5">
              {byte.split("").map((b, k) => (
                <span key={k} className={cn("grid size-6 place-items-center rounded font-mono text-xs font-extrabold transition-all duration-300", k < sent ? "bg-primary text-primary-foreground" : "bg-muted text-secondary-fg")}>
                  {b}
                </span>
              ))}
            </div>
            <span className="text-[10px] font-extrabold text-secondary-fg">RX</span>
          </div>
          <p className="mt-1 text-xs font-bold tabular-nums">Bits received: {Math.min(sent, 8)}/8 → needs 8 ticks</p>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">Parallel · 8 wires</p>
          <div className="flex flex-col gap-0.5 rounded-lg border-2 border-border p-1.5">
            {byte.split("").map((b, k) => (
              <div key={k} className="flex items-center gap-1">
                <span className="w-6 text-[9px] font-extrabold text-secondary-fg">B{k + 1}</span>
                <div className="h-0.5 flex-1 bg-border" />
                <span className={cn("grid h-4 w-5 place-items-center rounded font-mono text-[10px] font-extrabold transition-all duration-300", sent >= 1 ? "bg-primary text-primary-foreground" : "bg-muted")}>{b}</span>
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs font-bold">All 8 bits arrive on tick 1</p>
        </div>
      </div>
      <Controls p={p}>Clock tick {p.i}: serial has delivered {Math.min(p.i, 8)} bit(s); parallel finished at tick 1.</Controls>
    </Fig>
  );
}

/* ================================================================== Switching */

const NODES = {
  A: { x: 40, y: 100 },
  S1: { x: 150, y: 50 },
  S2: { x: 150, y: 150 },
  S3: { x: 290, y: 50 },
  S4: { x: 290, y: 150 },
  B: { x: 450, y: 100 },
} as const;
type N = keyof typeof NODES;
const EDGES: [N, N][] = [
  ["A", "S1"],
  ["A", "S2"],
  ["S1", "S3"],
  ["S1", "S4"],
  ["S2", "S4"],
  ["S3", "B"],
  ["S4", "B"],
  ["S3", "S4"],
];
const ROUTE_A: N[] = ["A", "S1", "S3", "B"];
const ROUTE_B: N[] = ["A", "S2", "S4", "B"];
const ROUTE_C: N[] = ["A", "S1", "S4", "B"];

function pathLen(r: N[]) {
  let L = 0;
  for (let i = 1; i < r.length; i++) L += Math.hypot(NODES[r[i]!].x - NODES[r[i - 1]!].x, NODES[r[i]!].y - NODES[r[i - 1]!].y);
  return L;
}
function pointOn(r: N[], f: number) {
  const L = pathLen(r) * Math.max(0, Math.min(1, f));
  let acc = 0;
  for (let i = 1; i < r.length; i++) {
    const a = NODES[r[i - 1]!];
    const b = NODES[r[i]!];
    const s = Math.hypot(b.x - a.x, b.y - a.y);
    if (acc + s >= L) {
      const t = (L - acc) / s;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    acc += s;
  }
  return NODES[r[r.length - 1]!];
}
const onRoute = (r: N[], a: N, b: N) => r.some((n, i) => i > 0 && ((r[i - 1] === a && n === b) || (r[i - 1] === b && n === a)));

/** A packet network: packets move along their routes as the player steps. */
function Net({ routes, t, solid, vci }: { routes: { r: N[]; start: number; label: string }[]; t: number; solid?: N[]; vci?: boolean }) {
  return (
    <svg viewBox="0 0 490 200" className="w-full" role="img" aria-label="Network of switches between A and B">
      {EDGES.map(([a, b]) => {
        const hot = solid && onRoute(solid, a, b);
        return <line key={a + b} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} stroke={hot ? ACC : AX} strokeWidth={hot ? 6 : 2} opacity={hot ? 0.9 : 0.6} />;
      })}
      {(Object.keys(NODES) as N[]).map((n) => (
        <g key={n}>
          {n === "A" || n === "B" ? <rect x={NODES[n].x - 20} y={NODES[n].y - 16} width={40} height={32} rx={6} fill="var(--ds-hue-blue)" /> : <circle cx={NODES[n].x} cy={NODES[n].y} r={17} fill="var(--ds-bg-muted, #888)" stroke={AX} strokeWidth={2} />}
          <text x={NODES[n].x} y={NODES[n].y + 4} textAnchor="middle" {...T} fill={n === "A" || n === "B" ? "white" : "currentColor"}>
            {n}
          </text>
          {vci && n !== "A" && n !== "B" && solid?.includes(n) && (
            <text x={NODES[n].x} y={NODES[n].y + (NODES[n].y < 100 ? -24 : 32)} textAnchor="middle" {...T} fontSize={9} fill={ACC}>
              VCI {n === "S1" ? "14→22" : "22→77"}
            </text>
          )}
        </g>
      ))}
      {routes.map((rt, k) => {
        const f = (t - rt.start) / 4;
        if (f < 0) return null;
        const pt = pointOn(rt.r, f);
        return (
          <g key={k} style={{ transition: "transform 600ms" }}>
            <rect x={pt.x - 11} y={pt.y - 9} width={22} height={18} rx={4} fill={pc(k + 2)} stroke="white" strokeWidth={1.5} />
            <text x={pt.x} y={pt.y + 4} textAnchor="middle" {...T} fill="white">
              {rt.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Switching() {
  const [m, setM] = useState<"circuit" | "packet">("circuit");
  const [p, ref] = usePlayer(9, { ms: 800, start: "start" });
  const circuit = m === "circuit";
  const routes = circuit
    ? [
        { r: ROUTE_A, start: 2, label: "1" },
        { r: ROUTE_A, start: 3, label: "2" },
        { r: ROUTE_A, start: 4, label: "3" },
      ]
    : [
        { r: ROUTE_A, start: 0, label: "1" },
        { r: ROUTE_B, start: 1, label: "2" },
        { r: ROUTE_C, start: 2, label: "3" },
      ];
  const phase = circuit ? (p.i < 2 ? "1 · Circuit set-up: a dedicated path A–S1–S3–B is reserved end to end." : p.i < 8 ? "2 · Data transfer: all data flows on the reserved path at a fixed rate, in order, no waiting at switches." : "3 · Circuit teardown: the path is released.") : p.i < 8 ? "Store-and-forward: each packet carries the destination address and is routed independently; links are shared, no set-up." : "All packets arrived (and may need re-ordering at B).";
  return (
    <Fig title="Circuit switching vs packet switching" hint="Circuit switching (telephone): reserved resources, set-up delay, wasted capacity when idle. Packet switching (Internet): shared links, efficient, but variable delay and possible loss.">
      <Seg value={m} onChange={setM} label="Switching" options={[{ v: "circuit", l: "Circuit switching" }, { v: "packet", l: "Packet switching" }]} />
      <div ref={ref}>
        <Net routes={routes} t={p.i} solid={circuit && p.i >= 1 && p.i < 8 ? ROUTE_A : undefined} />
        <Controls p={p}>{phase}</Controls>
      </div>
    </Fig>
  );
}

export function DatagramVc() {
  const [m, setM] = useState<"dg" | "vc">("dg");
  const [p, ref] = usePlayer(8, { ms: 800, start: "start" });
  const dg = m === "dg";
  const routes = dg
    ? [
        { r: ROUTE_B, start: 0, label: "1" },
        { r: ROUTE_A, start: 0.6, label: "2" },
        { r: ROUTE_C, start: 1.2, label: "3" },
      ]
    : [
        { r: ROUTE_A, start: 1, label: "1" },
        { r: ROUTE_A, start: 2, label: "2" },
        { r: ROUTE_A, start: 3, label: "3" },
      ];
  return (
    <Fig title="Datagram vs virtual-circuit packet switching" hint={dg ? "Datagram: no set-up; every packet has the full destination address; each router decides independently, so packets can take different routes and arrive OUT OF ORDER (2, 1, 3). E.g. IP." : "Virtual circuit: a logical path is set up first; packets carry a short VCI label, follow the SAME route and arrive IN ORDER. E.g. X.25, Frame Relay, ATM."}>
      <Seg value={m} onChange={setM} label="Type" options={[{ v: "dg", l: "Datagram" }, { v: "vc", l: "Virtual circuit" }]} />
      <div ref={ref}>
        <Net routes={routes} t={p.i} solid={dg ? undefined : ROUTE_A} vci={!dg} />
        <Controls p={p}>{dg ? (p.i < 5 ? "Packets 1, 2, 3 leave A and are routed separately…" : "Arrival order at B: 2, 1, 3 → B must re-order them.") : p.i < 1 ? "Set-up phase: the virtual circuit A–S1–S3–B is created and VCIs are stored in each switch table." : "Data phase: every packet follows the same path; arrival order 1, 2, 3."}</Controls>
      </div>
    </Fig>
  );
}

type Wan = "x25" | "fr" | "atm";
const WAN: Record<Wan, { title: string; parts: { l: string; w: number; c: string }[]; facts: string[] }> = {
  x25: {
    title: "X.25 packet inside an LAPB frame",
    parts: [
      { l: "Flag", w: 1, c: "var(--ds-hue-purple)" },
      { l: "Addr", w: 1, c: "var(--ds-hue-blue)" },
      { l: "Ctrl", w: 1, c: "var(--ds-hue-blue)" },
      { l: "Packet hdr (GFI · LCN · type)", w: 3, c: "var(--ds-hue-orange)" },
      { l: "User data (≤128 B)", w: 4, c: "var(--ds-hue-green)" },
      { l: "FCS", w: 1, c: "var(--ds-hue-red)" },
      { l: "Flag", w: 1, c: "var(--ds-hue-purple)" },
    ],
    facts: ["1970s ITU-T standard for public packet networks over noisy analog lines (~64 kbps).", "3 layers: physical (X.21), frame (LAPB), packet.", "Error and flow control at EVERY hop (store, check, ack): reliable but slow.", "Uses virtual circuits identified by an LCN."],
  },
  fr: {
    title: "Frame Relay frame",
    parts: [
      { l: "Flag", w: 1, c: "var(--ds-hue-purple)" },
      { l: "Address (DLCI · FECN · BECN · DE)", w: 3, c: "var(--ds-hue-blue)" },
      { l: "Information (variable, up to ~4096 B)", w: 6, c: "var(--ds-hue-green)" },
      { l: "FCS", w: 1, c: "var(--ds-hue-red)" },
      { l: "Flag", w: 1, c: "var(--ds-hue-purple)" },
    ],
    facts: ["Faster successor to X.25 for reliable digital/fibre lines (up to ~44.7 Mbps).", "Only physical + data link layers.", "Bad frames are just DROPPED: no hop-by-hop ack; end systems recover.", "Virtual circuits identified by DLCI; FECN/BECN signal congestion."],
  },
  atm: {
    title: "ATM cell: fixed 53 bytes",
    parts: [
      { l: "Header 5 B (VPI · VCI · PT · CLP · HEC)", w: 3, c: "var(--ds-hue-blue)" },
      { l: "Payload 48 B", w: 9, c: "var(--ds-hue-green)" },
    ],
    facts: ["Asynchronous Transfer Mode: small FIXED-size cells switched in hardware → very fast (155 Mbps, 622 Mbps).", "Low, predictable delay: suits voice, video and data together.", "Virtual paths (VPI) group virtual circuits (VCI).", "Layers: physical, ATM layer, ATM adaptation layer (AAL)."],
  },
};

export function WanTech() {
  const [m, setM] = useState<Wan>("x25");
  const w = WAN[m];
  const tot = w.parts.reduce((s, x) => s + x.w, 0);
  return (
    <Fig title="X.25, Frame Relay and ATM" hint="All three are virtual-circuit packet-switched WAN technologies; each newer one trusts the line more and does less checking inside the network, so it is faster.">
      <Seg value={m} onChange={setM} label="Technology" options={[{ v: "x25", l: "X.25" }, { v: "fr", l: "Frame Relay" }, { v: "atm", l: "ATM" }]} />
      <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-secondary-fg">{w.title}</p>
      <div className="flex overflow-hidden rounded-lg border-2 border-border">
        {w.parts.map((x, k) => (
          <div key={k} className="flex min-h-12 items-center justify-center border-r border-white/40 px-1 text-center text-[10px] font-extrabold leading-tight text-white" style={{ width: `${(x.w / tot) * 100}%`, background: x.c }}>
            {x.l}
          </div>
        ))}
      </div>
      <ul className="mt-2 flex flex-col gap-1 text-sm">
        {w.facts.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <Stat label="X.25" value="64 kbps" sub="hop-by-hop checks" tone={m === "x25" ? "accent" : undefined} />
        <Stat label="Frame Relay" value="≤45 Mbps" sub="drops bad frames" tone={m === "fr" ? "accent" : undefined} />
        <Stat label="ATM" value="155+ Mbps" sub="53-byte cells" tone={m === "atm" ? "accent" : undefined} />
      </div>
    </Fig>
  );
}

/* ================================================================== Network classification by area */

const AREAS = [
  { t: "PAN", r: "≈ 10 m", e: "Bluetooth phone ↔ smartwatch, USB", c: "var(--ds-hue-pink)", s: 0.12 },
  { t: "LAN", r: "room / building / campus (≤ 1 km)", e: "School computer lab, office network; 100 Mbps–Gbps", c: "var(--ds-hue-green)", s: 0.3 },
  { t: "MAN", r: "a city (≈ 5–50 km)", e: "Cable-TV network, city-wide government network", c: "var(--ds-hue-orange)", s: 0.58 },
  { t: "WAN", r: "countries / the world", e: "The Internet, bank-branch networks; via fibre and satellites", c: "var(--ds-hue-blue)", s: 0.96 },
];

export function NetAreas() {
  const [sel, setSel] = useState(1);
  const icons = [Smartphone, Laptop, Monitor, Server];
  return (
    <Fig title="Networks by geographical coverage" hint="As coverage grows, speed usually falls, cost and delay rise, and ownership moves from one person (PAN) to one organisation (LAN) to a provider/government (MAN) to many owners (WAN).">
      <svg viewBox="0 0 520 210" className="w-full" role="img" aria-label="Nested circles: PAN inside LAN inside MAN inside WAN">
        {[...AREAS].reverse().map((a) => {
          const k = AREAS.indexOf(a);
          return (
            <g key={a.t} onClick={() => setSel(k)} className="cursor-pointer">
              <ellipse cx={260} cy={105} rx={250 * a.s} ry={100 * a.s} fill={a.c} opacity={k === sel ? 0.45 : 0.15} stroke={a.c} strokeWidth={k === sel ? 3 : 1.5} />
              <text x={260 + 250 * a.s - 10} y={105 + 4} textAnchor="end" {...T} fontSize={12} fill={a.c}>
                {a.t}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-1.5">
        {AREAS.map((a, k) => {
          const I = icons[k]!;
          return (
            <button key={a.t} type="button" onClick={() => setSel(k)} className={cn("flex items-center gap-1.5 rounded-lg border-2 px-2.5 py-1 text-xs font-extrabold", k === sel ? "border-(--ds-accent) bg-accent-subtle text-primary" : "border-border text-secondary-fg")}>
              <I className="size-3.5" />
              {a.t}
            </button>
          );
        })}
      </div>
      <Note>
        <strong className="font-extrabold">{AREAS[sel]!.t}</strong> covers {AREAS[sel]!.r}. Example: {AREAS[sel]!.e}.
      </Note>
    </Fig>
  );
}

