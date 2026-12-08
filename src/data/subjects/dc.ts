// Data Communication (CSE022C504, B.Tech 5th semester): 50 practice questions built from the class notes
// (Modules I, II, IV) and the syllabus (Module III, switching, information theory, HDLC / flow control from the COs).
// Q1–16 are 2-mark questions (definition + 2–3 points, a small table where it is a "differentiate").
// Q17–50 are 5-mark questions (definition, headed points, a table or worked steps, a closing line).
// Every answer has a visual: an interactive diagram, graph or worked-example animation (see components/viz/dc-*.tsx).
import type { Answer, Question, SubjectContent, Topic } from "../types";

const topics: Topic[] = [
  { id: "intro", title: "Data Communication & Networks", hue: "teal", blurb: "Components, network types (PAN–WAN), topologies, devices" },
  { id: "layers", title: "OSI & TCP/IP Models", hue: "blue", blurb: "Layered architecture, 7 OSI layers, TCP/IP comparison" },
  { id: "modes", title: "Transmission Modes", hue: "purple", blurb: "Simplex / half / full duplex, sync vs async, serial vs parallel" },
  { id: "signals", title: "Analog & Digital Signals", hue: "orange", blurb: "Sine wave, phase, wavelength, time & frequency domain, bandwidth, bit rate" },
  { id: "impair", title: "Impairments & Channel Capacity", hue: "red", blurb: "Attenuation, delay distortion, noise; Nyquist and Shannon" },
  { id: "sigsys", title: "Signals, Systems & Spectral Analysis", hue: "pink", blurb: "Signal classes, system properties, spectrum, bandwidth" },
  { id: "media", title: "Transmission Media & Propagation", hue: "green", blurb: "Twisted pair, coax, fibre, microwave, satellite, ground/sky/LoS" },
  { id: "mod", title: "Encoding & Modulation", hue: "yellow", blurb: "Line coding, AM/FM/PM, PAM/PWM, ASK/FSK/PSK/QAM" },
  { id: "mux", title: "Multiplexing & Spread Spectrum", hue: "teal", blurb: "FDM, WDM, TDM, FHSS, DSSS" },
  { id: "switch", title: "Switching", hue: "blue", blurb: "Circuit vs packet, datagram vs virtual circuit, X.25, Frame Relay, ATM" },
  { id: "info", title: "Information Theory & Source Coding", hue: "purple", blurb: "Information, entropy, Huffman coding" },
  { id: "error", title: "Error Detection & Correction", hue: "red", blurb: "Parity, CRC, checksum, Hamming distance & code, block/cyclic/convolution codes" },
  { id: "dll", title: "Data Link Control", hue: "orange", blurb: "Flow control: Stop-and-Wait, Go-Back-N, Selective Repeat; HDLC" },
];

const S = (bank: number, topic: string, q: string, a: Answer): Question => ({ id: `qb${bank}`, topic, marks: 2, q, a, bank });
const L = (bank: number, topic: string, q: string, a: Answer): Question => ({ id: `qb${bank}`, topic, marks: 5, q, a, bank });

const DC_DEF = "**Data communication** is the **exchange of data (in the form of 0s and 1s) between two devices through a transmission medium** such as a wire cable or a wireless link.";
const OSI_DEF = "The **OSI (Open Systems Interconnection) model** is a **seven-layer reference model** developed by **ISO** that describes how data moves from an application on one computer to an application on another, so that any two different systems can communicate regardless of their underlying architecture.";
const SIGNAL_DEF = "A **signal** is a **physical quantity (electrical, electronic or optical) that carries information** and varies with time or space; mathematically it is written as **x(t)**.";
const MOD_DEF = "**Modulation** is the process of **varying a property (amplitude, frequency or phase) of a high-frequency carrier signal in accordance with the message (modulating) signal**.";
const MUX_DEF = "**Multiplexing** is the technique of **sending multiple signals simultaneously over a single shared link**: a multiplexer (MUX) combines them at the sender and a demultiplexer (DEMUX) separates them at the receiver.";
const ERR_DEF = "**Error detection and correction** add **redundant bits** to the data so the receiver can **find out (detect)** whether bits were changed in transmission and, in some codes, **fix (correct)** them. They are implemented at the **data link layer** (or transport layer).";
const SWITCH_DEF = "**Switching** is the method of **connecting a sender to a receiver through intermediate nodes (switches)** in a network, so that not every pair of devices needs a dedicated link.";

const questions: Question[] = [
  /* ================================================================ DATA COMMUNICATION & NETWORKS */
  S(1, "intro", "Define data communication. Name its five basic components.", {
    def: DC_DEF,
    visual: "dc-model",
    list: [
      "**Message:** the information to be sent (text, numbers, audio, video). **Sender:** the device that sends it (computer, phone).",
      "**Receiver:** the device that receives it. **Transmission medium:** the physical path (twisted pair, fibre, radio waves).",
      "**Protocol:** the set of rules that governs the communication; without it two devices are connected but cannot understand each other.",
    ],
  }),
  S(2, "intro", "What is a network topology? Name any four topologies.", {
    def: "**Network topology** is the **physical or logical arrangement of devices (nodes) and the links connecting them** in a network.",
    visual: "topology",
    list: [
      "**Bus:** all devices on one backbone cable. **Star:** every device linked to a central hub/switch.",
      "**Ring:** each device linked to its two neighbours in a closed loop. **Mesh:** every device linked to every other; n devices need **n(n − 1)/2** links.",
      "**Hybrid:** a combination of two or more topologies (e.g. star LANs on a bus backbone).",
    ],
  }),
  S(3, "intro", "Differentiate between a hub, a switch and a router.", {
    def: "Hubs, switches and routers are **network connecting devices** that work at different OSI layers and forward data with increasing intelligence.",
    visual: "devices",
    table: {
      head: ["Hub", "Switch", "Router"],
      rows: [
        ["Physical layer (1)", "Data link layer (2)", "Network layer (3)"],
        ["Broadcasts to all ports", "Sends only to the destination port (MAC table)", "Forwards between different networks (IP address, routing table)"],
        ["One collision domain; no addressing", "Each port its own collision domain", "Separates broadcast domains; chooses best path"],
      ],
    },
  }),

  L(17, "intro", "With a neat block diagram, explain the components of a data communication system.", {
    def: DC_DEF,
    intro: "Its effectiveness depends on **delivery** (to the correct destination), **accuracy** (without errors), **timeliness** (on time) and **jitter** (even delay). A simplified data communication system has five blocks:",
    visual: "dc-model",
    flow: ["Source", "Transmitter", "Communication medium", "Receiver", "Destination"],
    points: [
      ["Source", "Where the data originates. Typically a computer, but it can be any electronic equipment such as a telephone or video camera that generates data for transmission."],
      ["Transmitter", "Data cannot be sent in its native form, so it must be converted into **signals** that suit the medium. This conversion is performed by a transmitter such as a **MODEM** (modulator-demodulator)."],
      ["Communication medium", "The path that carries the signal: twisted-pair cable, coaxial cable, optical fibre or a wireless system. The signal coming out of the medium is **different from the one sent** (attenuated, distorted, noisy), so the received data may not be the same as it was sent."],
      ["Receiver", "Receives the signal from the medium and **converts it back into the original data format** before forwarding it to the destination."],
      ["Destination", "Where the data is finally absorbed (used): a computer system, telephone, television, etc."],
      ["Protocol (the rules)", "In the five-component view (message, sender, receiver, medium, protocol), the **protocol** is the agreed set of rules for format, timing and error handling that lets the two ends understand each other."],
    ],
    table: {
      head: ["Block", "Role", "Example"],
      rows: [
        ["Source", "Generates data", "Computer, camera"],
        ["Transmitter", "Data → signal", "MODEM, NIC"],
        ["Medium", "Carries signal", "Fibre, Wi-Fi"],
        ["Receiver", "Signal → data", "MODEM, NIC"],
        ["Destination", "Uses data", "Computer, TV"],
      ],
    },
    end: "Every data communication system, from a keyboard cable to the Internet, follows this source → transmitter → medium → receiver → destination chain.",
  }),
  L(18, "intro", "Classify computer networks on the basis of geographical coverage. Explain PAN, LAN, MAN and WAN with examples.", {
    def: "A **computer network** is a set of devices (nodes) connected by links to share data and resources. Networks are commonly **classified by their geographical coverage** into PAN, LAN, MAN and WAN.",
    visual: "net-areas",
    points: [
      ["Personal Area Network (PAN)", "Covers a very small area around one person, roughly **up to 10 metres**. Uses Bluetooth, USB or infrared. Low cost and easy to set up. *Example: a Bluetooth connection between a smartphone and a smartwatch.*"],
      ["Local Area Network (LAN)", "Covers a **limited area**: one room, a building or a campus. It is **privately owned and managed** and has a high data rate, from **100 Mbps to several Gbps**, with low error rates. *Example: a school computer lab, an office network (Ethernet, Wi-Fi).*"],
      ["Metropolitan Area Network (MAN)", "Connects **multiple LANs across a city** (about 5–50 km). Usually managed by a service provider or government organisation. Faster than a WAN but slower than a LAN. *Example: a cable-TV network connecting different parts of a city.*"],
      ["Wide Area Network (WAN)", "Covers **very large areas: countries or the whole world**. Connected through fibre-optic cables or satellites, owned by many organisations. Lower speed, higher delay and cost. *Example: the Internet (the largest WAN), bank-branch networks.*"],
    ],
    table: {
      head: ["Basis", "PAN", "LAN", "MAN", "WAN"],
      rows: [
        ["Range", "≈ 10 m", "Building / campus", "City", "Country / world"],
        ["Ownership", "Individual", "Private", "Provider / govt.", "Many (public)"],
        ["Speed", "Low–medium", "Very high", "High", "Lower"],
        ["Example", "Bluetooth", "Computer lab", "Cable TV", "Internet"],
      ],
    },
    end: "As coverage increases from PAN to WAN, cost, delay and complexity increase while speed and ease of management generally decrease.",
  }),

  /* ================================================================ OSI & TCP/IP */
  S(4, "layers", "What is a layered network architecture? Give two advantages of it.", {
    def: "A **layered architecture** divides the network communication task into **multiple layers**; each layer performs a specific function, uses the services of the layer below and provides services to the layer above.",
    visual: "osi",
    list: [
      "**Simplifies design:** a complex task is broken into small, manageable parts; **troubleshooting is easier** as faults are isolated to one layer.",
      "**Independent development and upgrading** of each layer, and **interoperability** between hardware and software from different vendors.",
    ],
  }),
  L(19, "layers", "Explain the OSI reference model with a neat diagram, describing the functions of each layer.", {
    def: OSI_DEF,
    intro: "It is a **reference (conceptual) model**, not a protocol; it helps in understanding and designing flexible, robust and interoperable network architectures. Data is **encapsulated** (a header added) going down the sender's stack and **decapsulated** going up at the receiver.",
    visual: "osi",
    points: [
      ["7. Application layer", "The only layer that **directly interacts with the user's data**. Software such as web browsers and e-mail clients rely on it to start communication. Protocols: **HTTP, FTP, SMTP, DNS**."],
      ["6. Presentation layer", "Prepares data for the application layer: **translation** between different encoding methods (ASCII ↔ EBCDIC), **encryption/decryption** and **compression**, so the receiver's application can understand it."],
      ["5. Session layer", "**Opens, manages and closes the communication session** between two devices; keeps it open long enough to transfer all data and adds checkpoints (synchronisation) so a failed transfer can resume."],
      ["4. Transport layer", "**End-to-end (process-to-process) delivery**: breaks data into **segments**, adds port numbers, reassembles them at the receiver, and provides **flow control and error control**. Protocols: **TCP and UDP**."],
      ["3. Network layer", "Moves **packets** between **different networks**: logical (**IP**) addressing and **routing** (finding the best physical path). Protocols: **IP, ICMP, IGMP**; device: router."],
      ["2. Data link layer", "Node-to-node delivery on the **same network**: divides packets into **frames**, adds physical (**MAC**) addresses, and does flow and error control within the link (trailer with CRC). Device: switch."],
      ["1. Physical layer", "Transmits the **raw bit stream (0s and 1s)** as signals over the medium; defines cables, connectors, voltage levels and data rate; both devices must agree on the signal convention. Devices: hub, repeater."],
    ],
    table: {
      head: ["Layer", "Data unit", "Key function", "Example"],
      rows: [
        ["Application", "Data", "User services", "HTTP, FTP"],
        ["Presentation", "Data", "Translate, encrypt, compress", "SSL, JPEG"],
        ["Session", "Data", "Dialog control", "RPC, NetBIOS"],
        ["Transport", "Segment", "End-to-end, ports", "TCP, UDP"],
        ["Network", "Packet", "Routing, IP address", "IP, router"],
        ["Data link", "Frame", "MAC, framing, error control", "Ethernet, switch"],
        ["Physical", "Bits", "Signals on the medium", "Cable, hub"],
      ],
    },
    end: "The OSI model's clear division of functions (All People Seem To Need Data Processing) makes networks easier to design, teach and troubleshoot.",
  }),
  L(20, "layers", "Explain the TCP/IP model. Compare it with the OSI model.", {
    def: "The **TCP/IP model** is the **practical protocol suite on which the Internet is built**, named after its two main protocols, **TCP (Transmission Control Protocol)** and **IP (Internet Protocol)**. It was developed by the US Department of Defense (DoD) before the OSI model.",
    visual: "tcpip",
    points: [
      ["Network access layer (Physical + Data link)", "Defines how bits are sent over the physical network: cables, signals, framing and MAC addressing. *Ethernet, Wi-Fi, PPP.* (Some books split it into Physical and Data link, giving a **5-layer** model.)"],
      ["Internet (network) layer", "Packs data into **IP datagrams**, handles **logical addressing and routing** across networks. *IP, ICMP, IGMP, ARP.*"],
      ["Transport layer", "End-to-end communication between processes. **TCP**: reliable, connection-oriented, in-order, with flow and error control. **UDP**: fast, connectionless, no guarantee."],
      ["Application layer", "Combines the functions of the OSI **application, presentation and session** layers. *HTTP, FTP, SMTP, DNS, TELNET.*"],
    ],
    table: {
      head: ["Basis", "OSI model", "TCP/IP model"],
      rows: [
        ["Layers", "7", "4 (or 5)"],
        ["Developed by", "ISO (reference model)", "US DoD (practical, used on the Internet)"],
        ["Approach", "Model first, protocols later", "Protocols first, model describes them"],
        ["Session & presentation", "Separate layers", "Merged into the application layer"],
        ["Transport", "Connection-oriented", "TCP (connection-oriented) and UDP (connectionless)"],
        ["Use", "Teaching, troubleshooting", "Real Internet communication"],
      ],
    },
    end: "OSI is the cleaner teaching model; TCP/IP is the model that actually runs the Internet, and its layers map neatly onto OSI's.",
  }),

  /* ================================================================ TRANSMISSION MODES */
  S(5, "modes", "Differentiate between serial and parallel transmission.", {
    def: "Transmission modes **based on the number of bits sent simultaneously**: **serial** sends one bit at a time over one wire; **parallel** sends a group of bits at once over multiple wires.",
    visual: "serial-parallel",
    table: {
      head: ["Serial", "Parallel"],
      rows: [
        ["1 wire; bits one after another", "n wires (e.g. 8); one bit per wire per clock"],
        ["Slower, but cheaper and better for long distances (no skew)", "Faster over short distances; costly; skew and crosstalk on long wires"],
        ["**Eg:** USB, Ethernet, modems", "**Eg:** old printer cables, internal computer buses"],
      ],
    },
  }),
  L(21, "modes", "Explain simplex, half-duplex and full-duplex transmission modes with diagrams and examples.", {
    def: "**Transmission mode** (based on the **direction of exchange of information**) defines the direction in which data flows between two connected devices: **simplex, half duplex or full duplex**.",
    visual: "duplex",
    points: [
      ["Simplex", "Communication occurs **only in one direction**: one device is always the transmitter and the other is always the receiver. The full channel capacity is used in that one direction. *Example: keyboard → computer, TV and radio broadcasting, a monitor.*"],
      ["Half duplex", "Communication can occur **in both directions, but only one device can transmit at a time**. It supports bidirectional communication using a **single shared channel**, where the devices take turns (direction at time t₁, then t₂). *Example: walkie-talkie, CB radio.*"],
      ["Full duplex", "Communication takes place **in both directions at the same time**, using separate channels (or split capacity) for both directions. Both devices can transmit and receive simultaneously without waiting for each other. *Example: telephone conversation, mobile phones.*"],
    ],
    table: {
      head: ["Basis", "Simplex", "Half duplex", "Full duplex"],
      rows: [
        ["Direction", "One way only", "Both ways, one at a time", "Both ways at once"],
        ["Channel use", "Full capacity one way", "Shared, alternate", "Separate / split"],
        ["Performance", "Lowest", "Medium", "Best"],
        ["Example", "Keyboard, TV", "Walkie-talkie", "Telephone"],
      ],
    },
    end: "The choice of mode depends on whether the application needs one-way delivery, turn-taking, or simultaneous two-way conversation.",
  }),
  L(22, "modes", "Differentiate between synchronous and asynchronous transmission with neat diagrams.", {
    def: "Transmission is classified **based on synchronisation (timing)** between sender and receiver: **asynchronous** sends one character at a time framed by start and stop bits; **synchronous** sends a continuous stream of bits/blocks using a **shared clock**.",
    visual: "sync-async",
    points: [
      ["Asynchronous transmission", "Data is sent **one character at a time**, each framed by a **start bit (0)** and **stop bit(s) (1)**. There is **no shared clock**; timing is self-contained per character, and **gaps between characters can be irregular**. Simpler and cheaper, but has overhead and lower efficiency. *Example: keyboard to computer communication.*"],
      ["Synchronous transmission", "Data is sent as a **continuous stream of bits/blocks** with **no start/stop bits per character**. Sender and receiver are synchronised using a **shared clock** signal or timing embedded in the data; data is grouped into **frames with sync bytes/patterns** at the start of each frame. More efficient and faster. *Example: file transfer between systems.*"],
      ["Efficiency", "Async: every 8 data bits need at least 10 bits on the line (1 start + 1 stop) → **at most 80 % efficiency**. Sync: a few sync bytes for a block of thousands of bits → close to 100 %."],
      ["Isochronous (extra)", "A variant of synchronous transmission that guarantees data arrives at a **fixed rate**, needed for real-time audio/video."],
    ],
    table: {
      head: ["Basis", "Asynchronous", "Synchronous"],
      rows: [
        ["Unit", "One character (byte)", "Block / frame of many bytes"],
        ["Framing", "Start and stop bit per character", "Sync bytes / flags per frame"],
        ["Clock", "No shared clock", "Shared or embedded clock"],
        ["Gaps", "Irregular gaps allowed", "No gaps; continuous"],
        ["Speed / efficiency", "Slower, more overhead", "Faster, less overhead"],
        ["Cost", "Simple, cheap", "Complex, costlier"],
        ["Example", "Keyboard → computer", "File transfer, LAN"],
      ],
    },
    end: "Asynchronous transmission suits slow, irregular data from humans; synchronous transmission suits fast, bulk data between machines.",
  }),

  /* ================================================================ SIGNALS */
  S(6, "signals", "Define the period and frequency of a signal. Find the period of a 50 Hz signal.", {
    def: "**Frequency (f)** is the **number of cycles a periodic signal completes in one second**, measured in hertz (Hz). **Period (T)** is the **time taken to complete one cycle**, in seconds. They are inverses: **T = 1/f**.",
    visual: "sine",
    list: [
      "Given f = 50 Hz → **T = 1/f = 1/50 = 0.02 s = 20 ms**.",
      "Hence the signal repeats after every **20 ms** (and completes 50 cycles every second).",
    ],
  }),
  S(7, "signals", "What is the bandwidth of a signal? A periodic signal is composed of five sine waves of 100, 300, 500, 700 and 900 Hz. Find its bandwidth.", {
    def: "**Bandwidth** is the **range of frequencies over which most of the signal's energy is contained**. For a signal extending from f_L to f_H: **B = f_H − f_L** (f_H = highest, f_L = lowest frequency).",
    visual: "bw-5",
    list: [
      "f_H = 900 Hz, f_L = 100 Hz.",
      "**B = 900 − 100 = 800 Hz.** The spectrum has five spikes (at 100, 300, 500, 700, 900 Hz).",
    ],
  }),
  S(8, "signals", "Define bit rate and bit interval. A digital signal sends 8 bits in one second: find both.", {
    def: "**Bit interval** is the **time required to send one single bit**. **Bit rate** is the **number of bits sent in one second**, expressed in **bits per second (bps)**. Bit interval = 1 / bit rate.",
    visual: "digital-signal",
    list: [
      "Bit rate = 8 bits / 1 s = **8 bps**.",
      "Bit interval = 1 / 8 = **0.125 s** (125 ms per bit).",
    ],
  }),
  L(23, "signals", "What is a periodic analog signal? Explain the sine wave and its parameters: amplitude, frequency, period, phase and wavelength.", {
    def: "A **periodic analog signal** is a **continuous-time signal that repeats its pattern after a fixed interval of time** called the period: **x(t) = x(t + T)**, where T is the fundamental period. It can be represented by a sine wave or a combination of sine waves.",
    intro: "The **sine wave** is the most fundamental periodic analog signal: **x(t) = A sin(2πft + φ)**. Examples: radio carrier waves, audio tones, AC mains.",
    visual: "sine",
    points: [
      ["Peak amplitude (A)", "The **highest absolute value** (intensity) of the signal, proportional to the energy it carries; measured in volts."],
      ["Frequency (f)", "The **number of cycles per second**, in hertz (Hz). It shows the rate of change with respect to time: a quick change → high frequency; no change → zero frequency."],
      ["Period (T)", "The **time for one complete cycle**, in seconds. **T = 1/f**. *Eg: f = 50 Hz → T = 1/50 = 0.02 s = 20 ms.*"],
      ["Phase (φ)", "Describes the **position of the waveform relative to time zero** (a reference waveform), in degrees (0°–360°) or radians (0–2π). +φ shifts the wave left, −φ shifts it right; a **phase difference of 180°** means the two waves are completely opposite."],
      ["Wavelength (λ)", "The **physical distance occupied by one complete cycle**, in metres: **λ = v/f = v × T** (v = propagation speed, 3 × 10⁸ m/s in air). *Eg: f = 1 MHz → λ = 3 × 10⁸ / 10⁶ = 300 m.*"],
      ["Advantages / disadvantages", "**+** Easy to analyse mathematically, predictable, widely used in communication. **−** Cannot represent random/non-repetitive events; susceptible to noise and distortion."],
    ],
    table: {
      head: ["Parameter", "Symbol", "Unit", "Relation"],
      rows: [
        ["Amplitude", "A", "volt (V)", "peak value"],
        ["Frequency", "f", "hertz (Hz)", "f = 1/T"],
        ["Period", "T", "second (s)", "T = 1/f"],
        ["Phase", "φ", "degree / radian", "shift from t = 0"],
        ["Wavelength", "λ", "metre (m)", "λ = v/f"],
      ],
    },
    end: "Amplitude, frequency and phase completely describe a sine wave; changing any one of them is the basis of modulation.",
  }),
  L(24, "signals", "Explain the time-domain and frequency-domain representations of a signal. What is a composite signal?", {
    def: "A signal can be represented in the **time domain** (how its amplitude changes with **time**) or in the **frequency domain** (which **frequencies** are present and their amplitudes). Both describe the same signal.",
    visual: "time-freq",
    points: [
      ["Time-domain plot", "Shows **amplitude on the vertical axis vs time on the horizontal axis**; it shows how the signal changes instant by instant (as on an oscilloscope)."],
      ["Frequency-domain plot", "Shows **amplitude (peak value) vs frequency**. A pure sine wave of 1 kHz appears as a **single spike (line) at 1 kHz**. It is more compact and useful when many frequencies are present (as on a spectrum analyser)."],
      ["Composite signal", "A signal made of **many simple sine waves of different frequencies, amplitudes and phases**. A complex signal may contain several frequency components f₁, f₂, f₃… Most real signals (voice, data) are composite."],
      ["Fourier analysis", "By **Fourier analysis**, any composite periodic signal can be decomposed into sine waves with discrete frequencies (fundamental f and harmonics 3f, 5f…); a non-periodic signal has a continuous range of frequencies."],
      ["Bandwidth from the frequency domain", "Bandwidth is read directly from the spectrum: **B = f_highest − f_lowest**."],
    ],
    table: {
      head: ["Basis", "Time domain", "Frequency domain"],
      rows: [
        ["Axes", "Amplitude vs time", "Amplitude vs frequency"],
        ["Pure sine wave", "Continuous wave", "One spike"],
        ["Instrument", "Oscilloscope", "Spectrum analyser"],
        ["Shows", "Shape, period, instant value", "Frequency content, bandwidth"],
      ],
    },
    end: "Time-domain plots show how a signal looks; frequency-domain plots show what it is made of: both are needed to design communication systems.",
  }),
  L(25, "signals", "Differentiate between analog and digital signals. Explain analog and digital data and transmission.", {
    def: "An **analog signal** is **continuous**, having infinitely many values in a range; a **digital signal** is **discrete**, having a limited number of defined values, usually **two levels (0 and 1)**.",
    visual: "analog-digital",
    points: [
      ["Analog & digital data", "**Analog data** takes continuous values (human voice, temperature). **Digital data** takes discrete values (text, integers stored in a computer as 0s and 1s)."],
      ["Analog & digital signals", "Data must be converted into signals for transmission. An analog signal is a smooth waveform (sine); a digital signal is a sequence of high and low voltage levels (square pulses)."],
      ["Characteristics of digital signals", "Discrete values (binary); **square-wave shape**; **less affected by noise**; easy to store and process (used in computers); **high reliability**: signals can be **regenerated** without significant loss of quality."],
      ["Analog transmission", "Transmits analog signals regardless of content; the signal weakens with distance, so **amplifiers** are used, which **also amplify the noise**."],
      ["Digital transmission", "Concerned with the content; **repeaters** recover the 0/1 pattern and regenerate a clean signal, so noise does not accumulate. Cheaper with modern ICs, more secure (encryption), easy integration."],
      ["Four combinations", "Digital data → digital signal (**line coding**); digital data → analog signal (**modem: ASK/FSK/PSK**); analog data → digital signal (**PCM codec**); analog data → analog signal (**AM/FM**)."],
    ],
    table: {
      head: ["Basis", "Analog signal", "Digital signal"],
      rows: [
        ["Values", "Continuous, infinite", "Discrete, finite (0/1)"],
        ["Waveform", "Sine wave", "Square wave"],
        ["Noise", "Easily affected", "Highly immune"],
        ["Boosting", "Amplifier (adds noise)", "Repeater (regenerates)"],
        ["Measured by", "Amplitude, frequency, phase", "Bit rate, bit interval"],
        ["Example", "Voice, AM radio", "Computer data"],
      ],
    },
    end: "Modern networks prefer digital signals and transmission because of their noise immunity and regeneration, but use analog carriers wherever a medium (radio, telephone line) requires it.",
  }),

  /* ================================================================ IMPAIRMENTS & CAPACITY */
  S(9, "impair", "What is attenuation? If the power of a signal drops from 10 mW to 5 mW, find the attenuation in dB.", {
    def: "**Attenuation** is the **reduction (loss) in the strength or power of a signal as it travels through a transmission medium**; it is expressed in decibels: **Attenuation (dB) = 10 log₁₀(P_transmitted / P_received)**.",
    visual: "attenuation",
    list: [
      "Attenuation = 10 log₁₀(10 / 5) = 10 log₁₀ 2 = 10 × 0.301 = **3.01 dB ≈ 3 dB**.",
      "So losing half the power = a **3 dB loss**. Amplifiers or repeaters are used to boost the signal.",
    ],
  }),
  L(26, "impair", "What are transmission impairments? Explain attenuation, delay distortion and the different types of noise.", {
    def: "**Transmission impairments** are the factors that **degrade the quality of a signal as it travels through a communication channel**, so that the received signal differs from the transmitted signal and causes errors, delay or loss of information.",
    visual: "impairments",
    points: [
      ["Attenuation", "Reduction in signal strength with distance. As the distance between transmitter and receiver increases, the signal becomes weaker. **Attenuation (dB) = 10 log₁₀(P_t / P_r)**. **Solution:** amplifiers or repeaters; proper selection of medium; signal regeneration."],
      ["Delay distortion", "Occurs mainly in **guided media** because **different frequency components travel at different speeds**. A composite signal's components reach the receiver at different times, so the **shape of the signal changes**; causes errors and **inter-symbol interference (ISI)**. **Solution:** equalisation, proper channel design, suitable bandwidth."],
      ["Noise", "Any **unwanted electrical or electromagnetic signal that gets added** to the original signal in the channel, mixing with it and the distortion. It has four types:"],
      ["(i) Thermal noise", "Caused by the **random movement of electrons** (thermal agitation) in a conductor; spread across the whole spectrum (white noise). Present in all electronic devices and cannot be removed."],
      ["(ii) Intermodulation noise", "When signals of different frequencies share one medium they interact and produce unwanted frequencies (f₁ + f₂, f₁ − f₂) that may interfere with other signals."],
      ["(iii) Crosstalk", "Interference of one channel with another: signal-carrying wires generate electromagnetic radiation that is induced in nearby conductors. *Eg: hearing another conversation in the background on the telephone.*"],
      ["(iv) Impulse noise", "Irregular, **short-duration spikes** from lightning, power switching, sparks, loose contacts. Causes **burst errors** in digital data."],
    ],
    table: {
      head: ["Impairment", "Cause", "Remedy"],
      rows: [
        ["Attenuation", "Energy loss in medium", "Amplifier / repeater"],
        ["Delay distortion", "Frequencies travel at different speeds", "Equalisation"],
        ["Noise", "Unwanted signals added", "Shielding, filtering, error control"],
      ],
    },
    end: "Impairments limit how far and how fast data can be sent; they set the channel capacity (Shannon) and are why error detection is needed.",
  }),
  L(27, "impair", "What is channel capacity? State the Nyquist and Shannon formulas and solve: (a) a noiseless 3000 Hz channel with 2 and 4 signal levels; (b) a 3000 Hz telephone line with SNR = 3162.", {
    def: "**Channel capacity** is the **maximum data rate (bps) at which data can be transmitted reliably over a communication channel**. It depends on **bandwidth, the number of signal levels and the noise level**.",
    visual: "capacity",
    points: [
      ["Nyquist bit rate (noiseless channel)", "**C = 2B log₂L** bps, where B = bandwidth (Hz) and L = number of signal levels. Doubling the levels adds one bit per signal element, but too many levels become hard to tell apart at the receiver."],
      ["(a) L = 2", "C = 2 × 3000 × log₂2 = 6000 × 1 = **6000 bps**."],
      ["(a) L = 4", "C = 2 × 3000 × log₂4 = 6000 × 2 = **12,000 bps**."],
      ["Shannon capacity (noisy channel)", "**C = B log₂(1 + SNR)** bps, where SNR = signal power / noise power (a ratio, not dB). SNR(dB) = 10 log₁₀ SNR. It is the theoretical **upper limit**: no number of levels can beat it."],
      ["(b) Telephone line", "C = 3000 × log₂(1 + 3162) = 3000 × log₂3163 = 3000 × 11.627 ≈ **34,881 bps ≈ 34.9 kbps**. (SNR 3162 = 35 dB.)"],
      ["Using both together", "Shannon gives the upper limit; Nyquist tells how many levels are needed to approach it. *Eg: if Shannon allows 6 Mbps on 1 MHz, take 4 Mbps: 4M = 2 × 1M × log₂L → L = 4.*"],
    ],
    table: {
      head: ["", "Nyquist", "Shannon"],
      rows: [
        ["Channel", "Noiseless (ideal)", "Noisy (real)"],
        ["Formula", "C = 2B log₂L", "C = B log₂(1 + SNR)"],
        ["Depends on", "Bandwidth, levels", "Bandwidth, SNR"],
        ["Gives", "Bit rate for given levels", "Absolute maximum"],
      ],
    },
    end: "More bandwidth or a better SNR raises capacity; noise, not cleverness of coding, sets the ultimate limit.",
  }),

  /* ================================================================ SIGNALS, SYSTEMS & SPECTRAL ANALYSIS */
  S(10, "sigsys", "Differentiate between energy and power signals with an example of each.", {
    def: "An **energy signal** has **finite total energy (0 < E < ∞)** and zero average power; a **power signal** has **finite non-zero average power (0 < P < ∞)** and infinite total energy.",
    visual: "signal-kinds",
    table: {
      head: ["Energy signal", "Power signal"],
      rows: [
        ["E = ∫|x(t)|² dt is finite", "P = lim (1/2T) ∫₋ₜᵀ |x(t)|² dt is finite"],
        ["Average power = 0", "Energy = ∞"],
        ["**Eg:** a finite-duration pulse", "**Eg:** sinusoidal / periodic signals"],
      ],
    },
  }),
  L(28, "sigsys", "What is a signal? Explain the classification of signals with suitable examples.", {
    def: SIGNAL_DEF,
    intro: "*Eg: voice signal in a telephone, video signal in television, electrical voltage in communication systems, radio waves in wireless communication.*",
    visual: "signal-kinds",
    points: [
      ["Continuous-time vs discrete-time", "**Continuous-time:** defined at every instant of time, x(t). *Eg: a microphone produces a continuously varying electrical signal for speech.* **Discrete-time:** defined only at specific time instants, x[n]. *Eg: temperature reading taken every 1 s.*"],
      ["Analog vs digital", "**Analog:** amplitude can take any value in a range (continuous). **Digital:** amplitude takes only a few discrete values (0 and 1)."],
      ["Periodic vs aperiodic", "**Periodic:** repeats after a fixed interval, **x(t) = x(t + T)** (T = fundamental period). *Eg: sine wave.* **Aperiodic:** does not repeat; does not satisfy x(t) = x(t + T) for any finite T. *Eg: speech, data signals.*"],
      ["Deterministic vs random", "**Deterministic:** behaviour can be described by a mathematical formula and predicted for any time. *Eg: x(t) = 5 sin(2πt).* **Random:** cannot be predicted exactly at any instant; described using probability and statistics. *Eg: thermal noise, atmospheric noise (noise is always random).*"],
      ["Even vs odd", "**Even:** x(t) = x(−t), symmetric about the vertical axis. *Eg: cos t.* **Odd:** x(t) = −x(−t), anti-symmetric. *Eg: sin t.*"],
      ["Energy vs power", "**Energy signal:** finite energy E = ∫|x(t)|² dt, 0 < E < ∞ (finite-duration pulse). **Power signal:** finite non-zero average power, 0 < P < ∞ (periodic signals)."],
    ],
    table: {
      head: ["Basis", "Type 1", "Type 2"],
      rows: [
        ["Time", "Continuous-time x(t)", "Discrete-time x[n]"],
        ["Amplitude", "Analog", "Digital"],
        ["Repetition", "Periodic", "Aperiodic"],
        ["Predictability", "Deterministic", "Random"],
        ["Symmetry", "Even", "Odd"],
        ["Energy", "Energy signal", "Power signal"],
      ],
    },
    end: "Knowing a signal's class decides which mathematical tools (Fourier series or transform, statistics) are used to analyse and transmit it.",
  }),
  L(29, "sigsys", "What is a system? Explain the basic properties of systems: linearity, time invariance, causality, memory, stability and invertibility.", {
    def: "A **system** is a **physical device or mathematical operation that takes an input signal x(t) and processes it to produce a desired output signal y(t)**: **y(t) = T[x(t)]**, where T is the operation performed. *Eg: an amplifier, y(t) = A·x(t).*",
    visual: "system-props",
    flow: ["x(t)", "System T[·]", "y(t)"],
    points: [
      ["Linear vs non-linear", "A system is **linear** if it satisfies **superposition** (additivity + homogeneity): if x₁ → y₁ and x₂ → y₂, then **a·x₁ + b·x₂ → a·y₁ + b·y₂**. *Eg: y(t) = 3x(t) is linear; y(t) = x²(t) is non-linear.*"],
      ["Time-invariant vs time-variant", "**Time-invariant** if a time shift in the input produces the same shift in the output: x(t − t₀) → y(t − t₀); its characteristics do not change with time. *Eg: y(t) = t·x(t) is time-varying because it depends explicitly on t.*"],
      ["Causal vs non-causal", "**Causal** if the output at any time depends only on **present and past** inputs, not future ones. *Eg: y(t) = x(t) + x(t − 1) is causal; y(t) = x(t + 1) is non-causal.*"],
      ["Memoryless vs with memory", "**Memoryless (static)** if the output at any instant depends only on the input at that same instant. *Eg: y(t) = 5x(t).* **With memory** if it depends on past or future inputs. *Eg: y(t) = x(t) + x(t − 2).*"],
      ["Stable vs unstable", "**BIBO stable** if every **bounded input produces a bounded output**: |x(t)| < M ⇒ |y(t)| < K. *Eg: y(t) = t·x(t) is unstable: for x(t) = 1, y(t) = t → ∞.*"],
      ["Invertible vs non-invertible", "**Invertible** if the input can be uniquely recovered from the output. *Eg: y(t) = 2x(t) → x(t) = y(t)/2.* y(t) = x²(t) is non-invertible: x = 1 and x = −1 both give y = 1."],
    ],
    table: {
      head: ["Property", "Example that has it", "Example that fails"],
      rows: [
        ["Linear", "y = 3x(t)", "y = x²(t)"],
        ["Time-invariant", "y = x(t − 2)", "y = t·x(t)"],
        ["Causal", "y = x(t) + x(t − 1)", "y = x(t + 1)"],
        ["Memoryless", "y = 5x(t)", "y = x(t) + x(t − 1)"],
        ["Stable", "y = 2x(t)", "y = t·x(t)"],
        ["Invertible", "y = 2x(t)", "y = x²(t)"],
      ],
    },
    end: "Linear time-invariant (LTI) systems are the most important class, because they can be fully analysed with convolution and Fourier methods.",
  }),
  L(30, "sigsys", "What is spectral analysis of a signal? Explain the magnitude and phase spectrum, the steps of spectral analysis, and its applications.", {
    def: "**Spectral analysis** is the **process of studying the frequency components present in a signal**: it tells how the signal's energy or power is distributed over different frequencies. Its main mathematical tool is the **Fourier Transform**, which converts a signal from the time domain to the frequency domain.",
    intro: "The **spectrum** of a signal is its frequency-domain representation. **Signal bandwidth** = the range of frequencies it occupies: **BW = f_H − f_L**.",
    visual: "fourier",
    points: [
      ["Magnitude spectrum", "Shows the **strength (amplitude)** of each frequency component of the signal."],
      ["Phase spectrum", "Shows the **phase angle** associated with each frequency component."],
      ["Steps in spectral analysis", "**1. Acquire** the signal (sensor, microphone, communication system). **2. Sample** the continuous signal into discrete samples. **3. Apply a window** function to reduce **spectral leakage** (extra frequencies that appear when only a finite part of a signal is analysed). **4. Compute the FFT** (Fast Fourier Transform). **5. Plot** magnitude and phase vs frequency. **6. Interpret**: find dominant frequencies, harmonics, bandwidth and noise."],
      ["Types of bandwidth", "**Baseband:** frequencies from 0 Hz up to the maximum signal frequency. **Passband:** frequencies between a lower and an upper cut-off."],
      ["Importance of bandwidth", "Determines how much information a signal can carry; affects the required channel capacity; higher bandwidth allows higher data rates but needs a wider channel."],
      ["Applications", "Communication systems (analysing transmitted and received signals), wireless (channel interference), audio processing (identifying speech and music frequencies), image processing (spatial frequencies), power systems (harmonics and disturbances), biomedical signals (ECG, EEG), RADAR and SONAR (detecting targets)."],
    ],
    table: {
      head: ["Domain", "Shows", "Tool"],
      rows: [
        ["Time", "Amplitude vs time", "Oscilloscope"],
        ["Frequency (magnitude)", "Strength of each frequency", "FFT, spectrum analyser"],
        ["Frequency (phase)", "Phase of each frequency", "FFT"],
      ],
    },
    end: "Spectral analysis reveals what a signal is made of, which decides the bandwidth a channel must provide and how filters and modulators are designed.",
  }),

  /* ================================================================ TRANSMISSION MEDIA */
  S(12, "media", "Differentiate between guided and unguided transmission media.", {
    def: "**Transmission media** are the physical paths between sender and receiver. **Guided (wired)** media direct signals along a **physical conductor**; **unguided (wireless)** media carry **electromagnetic waves through air/space** without a physical conductor.",
    visual: "guided",
    table: {
      head: ["Guided (wired)", "Unguided (wireless)"],
      rows: [
        ["Signal travels along a cable", "Signal radiates through air / vacuum"],
        ["Less interference, more secure", "Prone to interference, less secure"],
        ["**Eg:** twisted pair, coaxial cable, optical fibre", "**Eg:** radio waves, microwaves, infrared, satellite"],
      ],
    },
  }),
  L(31, "media", "Explain the guided transmission media: twisted-pair cable, coaxial cable and optical fibre, with neat diagrams.", {
    def: "**Guided media** are transmission media that **provide a physical conduit (cable) from one device to another**, so the signal is directed and contained by the physical limits of the medium.",
    visual: "guided",
    points: [
      ["Twisted-pair cable", "Two **insulated copper conductors twisted together**; one carries the signal and the other is the ground reference. Twisting makes noise affect both wires equally, cancelling **noise and crosstalk**. Types: **UTP** (unshielded, common) and **STP** (shielded with a metal foil). Categories Cat 3–Cat 6. *Used in telephone lines and Ethernet LANs (RJ-45).* Cheap and flexible, but limited distance (~100 m) and bandwidth."],
      ["Coaxial cable", "A **central copper conductor** in an **insulating sheath**, enclosed by an **outer conductor of metal foil/braid** (shield), all covered by a **plastic jacket**. The shield protects against interference, so it carries **higher frequencies over longer distances** than twisted pair. *Used in cable TV, CCTV and older Ethernet (10Base2, 10Base5); BNC connectors.* Bulkier and costlier."],
      ["Optical fibre", "A thin **glass or plastic core** surrounded by a **cladding of lower refractive index**, and a protective jacket. Data travels as **light pulses**, kept inside the core by **total internal reflection**. Modes: **multimode** (step-index, graded-index) and **single mode**. *Used in Internet backbones, undersea cables, FTTH.*"],
      ["Advantages of fibre", "Very **high bandwidth**, low attenuation (long distances without repeaters), **immune to electromagnetic interference**, light weight, very secure (hard to tap)."],
      ["Disadvantages of fibre", "Expensive installation and maintenance, fragile, needs skilled joining (splicing), unidirectional light (two fibres for two-way)."],
    ],
    table: {
      head: ["Basis", "Twisted pair", "Coaxial", "Optical fibre"],
      rows: [
        ["Signal", "Electrical", "Electrical", "Light"],
        ["Bandwidth", "Low", "Moderate", "Very high"],
        ["Noise immunity", "Low", "Good", "Excellent (no EMI)"],
        ["Distance", "~100 m", "Few km", "Tens of km+"],
        ["Cost", "Cheapest", "Moderate", "Highest"],
        ["Use", "Telephone, LAN", "Cable TV", "Backbone, Internet"],
      ],
    },
    end: "Twisted pair dominates short LAN runs, coax survives in cable TV, and optical fibre carries the world's long-distance traffic.",
  }),
  L(32, "media", "Explain wireless transmission using terrestrial microwave and satellite microwave, with their advantages and limitations.", {
    def: "**Wireless (unguided) transmission** sends **electromagnetic waves through air or space without a physical conductor**; antennas transmit and receive them. **Microwaves (1–300 GHz)** are highly directional and travel in **line of sight**.",
    visual: "microwave",
    points: [
      ["Terrestrial microwave", "Uses **parabolic dish antennas mounted on tall towers**, focused narrowly on each other. Since microwaves travel in straight lines and the **Earth is curved**, towers must be in line of sight, about **50 km apart**; **relay (repeater) towers** extend the distance. Frequencies: about 2–40 GHz."],
      ["Uses of terrestrial microwave", "Long-distance telephone and TV transmission, links between buildings, cellular backhaul, where laying cable is difficult or costly (rivers, hills)."],
      ["Satellite microwave", "A **communication satellite** acts as a **relay station in space** that links two or more ground stations. A ground station sends on the **uplink** frequency (e.g. 6 GHz); the satellite's **transponder** amplifies it and re-transmits on a different **downlink** frequency (e.g. 4 GHz) to a large area called the **footprint**. Geostationary (GEO) satellites at ~36,000 km appear fixed in the sky."],
      ["Uses of satellite", "TV broadcasting (DTH), long-distance telephone, Internet in remote areas, GPS, weather forecasting, military communication."],
      ["Advantages", "No cabling or right-of-way; covers difficult terrain; satellite covers a huge area with the same cost regardless of distance; supports broadcasting."],
      ["Limitations", "Line of sight needed; **rain fade** (attenuation by rain at high frequencies); interference; satellite has a **propagation delay of ≈ 0.25 s** (round trip), high launch cost, and is less secure."],
    ],
    table: {
      head: ["Basis", "Terrestrial microwave", "Satellite microwave"],
      rows: [
        ["Relay", "Towers on the ground", "Satellite in orbit"],
        ["Range per hop", "≈ 50 km", "Up to 1/3 of the Earth"],
        ["Delay", "Low", "High (~0.25 s)"],
        ["Cost", "Towers & repeaters", "Very high launch cost"],
        ["Use", "Telephone, TV links", "DTH, GPS, remote areas"],
      ],
    },
    end: "Terrestrial microwave suits point-to-point links over land; satellite microwave suits broadcasting and reaching remote, wide areas.",
  }),
  L(33, "media", "Explain the wireless propagation methods: ground-wave, sky-wave and line-of-sight propagation.", {
    def: "**Wireless propagation** is the way **electromagnetic waves travel from the transmitting antenna to the receiving antenna**. Depending mainly on **frequency**, waves propagate by **ground wave, sky wave or line of sight**.",
    visual: "propagation",
    points: [
      ["Ground-wave propagation", "**Low-frequency waves (below ~2 MHz)** travel along the **surface of the Earth**, following its curvature, so they can go **beyond the visible horizon**. The distance covered depends on transmitter power. *Eg: AM radio (medium wave), maritime and navigation signals.*"],
      ["Sky-wave propagation", "**High-frequency waves (2–30 MHz)** are radiated upward into the **ionosphere** (a layer of charged particles 50–400 km up), where they are **reflected (refracted) back to Earth**. Multiple hops allow **very long distances with low power**. Depends on time of day and season. *Eg: shortwave radio, amateur (ham) radio, international broadcasting.*"],
      ["Line-of-sight (LoS) propagation", "**Very high frequencies (above ~30 MHz)** travel in **straight lines** from antenna to antenna; they pass through the ionosphere instead of reflecting. Antennas must be **directional, high and facing each other**, limited by the Earth's curvature. *Eg: FM radio, TV, mobile phones, terrestrial and satellite microwave.*"],
    ],
    table: {
      head: ["Mode", "Frequency", "Path", "Example"],
      rows: [
        ["Ground wave", "< 2 MHz", "Follows Earth's curvature", "AM radio"],
        ["Sky wave", "2–30 MHz", "Reflected by ionosphere", "Shortwave radio"],
        ["Line of sight", "> 30 MHz", "Straight line, antenna to antenna", "FM, TV, satellite"],
      ],
    },
    end: "Lower frequencies bend and bounce to go far; higher frequencies carry more data but must travel in a straight line.",
  }),

  /* ================================================================ ENCODING & MODULATION */
  S(13, "mod", "What is modulation? Why is it needed?", {
    def: MOD_DEF,
    visual: "analog-mod",
    list: [
      "**Practical antenna size:** low-frequency signals would need antennas kilometres long; a high-frequency carrier needs a small antenna.",
      "**Multiplexing:** different signals on different carriers share one medium; also gives **longer range** and **less noise** (e.g. FM).",
    ],
  }),
  L(34, "mod", "What is line coding? Explain unipolar, NRZ-L, NRZ-I, Manchester and Differential Manchester encoding. Draw the waveforms for the data 01001110.", {
    def: "**Line coding** (data encoding) is the process of **converting digital data (a sequence of bits) into a digital signal** for baseband transmission.",
    intro: "A good line code has **self-synchronisation** (enough transitions), **no DC component**, low bandwidth and some **error detection**. Tap the bits in the figure to try other data.",
    visual: "line-coding",
    points: [
      ["Unipolar NRZ", "Only one polarity: **1 → +V, 0 → 0 V**, level held for the whole bit (Non-Return to Zero). Simple, but has a **DC component** and loses synchronisation on long runs."],
      ["NRZ-L (Level)", "Polar: the **level decides the bit**: **0 → +V, 1 → −V** (some books use the opposite). Long strings of 0s or 1s give no transitions, so the receiver can lose its clock."],
      ["NRZ-I (Invert)", "**A 1 inverts the level**; a 0 keeps it. Runs of 1s now have transitions, but runs of 0s still do not."],
      ["Manchester", "Every bit has a **transition in the middle**: **0 = high → low, 1 = low → high** (IEEE 802.3). The mid-bit transition gives **self-clocking** and no DC; needs **twice the bandwidth**. Used in 10 Mbps Ethernet."],
      ["Differential Manchester", "Always a **mid-bit transition** (for the clock); the bit value is shown at the **start of the bit**: **0 → a transition at the start, 1 → no transition**. Used in Token Ring."],
      ["AMI / bipolar (also)", "**0 → 0 V; 1s alternate +V and −V.** No DC component, and a violation of the alternation shows an error."],
    ],
    table: {
      head: ["Scheme", "Rule", "Self-clocking", "DC"],
      rows: [
        ["Unipolar NRZ", "1 = +V, 0 = 0", "No", "Yes"],
        ["NRZ-L", "0 = +V, 1 = −V", "No", "Yes"],
        ["NRZ-I", "1 = invert", "Partly", "Yes"],
        ["Manchester", "Mid-bit: 0 ↓, 1 ↑", "Yes", "No"],
        ["Diff. Manchester", "0 = transition at start", "Yes", "No"],
        ["AMI", "1 alternates ±V", "Partly", "No"],
      ],
    },
    end: "NRZ codes are bandwidth-efficient but lose sync; Manchester codes buy self-clocking at the cost of double bandwidth.",
  }),
  L(35, "mod", "Explain amplitude modulation (AM), frequency modulation (FM) and phase modulation (PM) with waveforms.", {
    def: `${MOD_DEF} In **analog modulation** an analog message modulates an analog carrier **c(t) = A sin(2πf_c t + φ)**.`,
    visual: "analog-mod",
    points: [
      ["Amplitude modulation (AM)", "The **amplitude of the carrier varies** in accordance with the instantaneous amplitude of the message; frequency and phase remain constant. The **envelope** of the modulated wave follows the message. **Bandwidth = 2 × message bandwidth** (B_AM = 2B). *Used in AM radio (530–1700 kHz).* Simple, but **easily affected by noise**."],
      ["Frequency modulation (FM)", "The **frequency of the carrier varies** with the message amplitude; amplitude and phase stay constant. Waves are closer together where the message is high. **Bandwidth ≈ 2(Δf + f_m)** (Carson's rule), about 10 × the message bandwidth. *Used in FM radio (88–108 MHz), TV sound.* **Better noise immunity** and quality."],
      ["Phase modulation (PM)", "The **phase of the carrier varies** in proportion to the message amplitude; amplitude and frequency stay constant (the frequency changes only as a side effect). Simpler hardware than FM in some systems; basis of digital PSK. *Used in some mobile and satellite systems.*"],
      ["Comparison point", "AM changes amplitude → noise appears directly in it; FM and PM keep amplitude constant, so amplitude noise can be clipped off, giving better quality at the cost of more bandwidth."],
    ],
    table: {
      head: ["Basis", "AM", "FM", "PM"],
      rows: [
        ["Varied", "Amplitude", "Frequency", "Phase"],
        ["Constant", "f and φ", "A and φ", "A and f"],
        ["Bandwidth", "2B", "≈ 2(Δf + f_m), larger", "Large"],
        ["Noise immunity", "Poor", "Good", "Good"],
        ["Use", "AM radio", "FM radio, TV sound", "Mobile, satellite"],
      ],
    },
    end: "AM is simple and bandwidth-thrifty; FM and PM trade bandwidth for much better resistance to noise.",
  }),
  L(36, "mod", "Explain pulse modulation systems: Pulse Amplitude Modulation (PAM) and Pulse Width Modulation (PWM).", {
    def: "**Pulse modulation** is a technique in which a **train of pulses acts as the carrier**, and some property of each pulse (amplitude, width or position) is **varied according to the sampled value of the message signal**.",
    intro: "The message is first **sampled** at regular intervals; by the **sampling theorem**, the sampling rate must be at least **twice the highest message frequency (f_s ≥ 2f_max)**.",
    visual: "pulse-mod",
    points: [
      ["Pulse Amplitude Modulation (PAM)", "The **amplitude (height) of each pulse is proportional to the instantaneous sample** of the message; pulse width and position are fixed. It is the **first step of PCM** (pulse code modulation). Simple, but since information is in the amplitude, it is **sensitive to noise**. Types: natural sampling and flat-top sampling."],
      ["Pulse Width Modulation (PWM / PDM)", "All pulses have **constant amplitude**, but the **width (duration) of each pulse varies** with the sample value: a larger sample gives a wider pulse. Better **noise immunity** than PAM (noise affects amplitude, not width), but power varies with width. *Used in motor speed control, LED dimming, class-D audio amplifiers.*"],
      ["Pulse Position Modulation (PPM)", "Amplitude and width are constant; the **position (time delay) of each pulse** within its slot varies with the sample. Best noise performance of the three; derived from PWM."],
      ["Demodulation", "PAM and PWM signals are demodulated with a **low-pass filter** (for PWM, after converting width to amplitude), recovering the original message."],
    ],
    table: {
      head: ["Basis", "PAM", "PWM"],
      rows: [
        ["Varied", "Amplitude of pulse", "Width of pulse"],
        ["Constant", "Width, position", "Amplitude, position"],
        ["Noise immunity", "Poor", "Better"],
        ["Transmitter power", "Varies with amplitude", "Varies with width"],
        ["Use", "First stage of PCM", "Motor control, LED dimming"],
      ],
    },
    end: "Pulse modulation is the bridge from analog messages to digital transmission: sampling first (PAM), then coding (PCM).",
  }),
  L(37, "mod", "Explain the digital modulation techniques ASK, FSK, PSK and QAM with waveforms.", {
    def: "**Digital modulation (digital-to-analog conversion)** is the process of **changing one of the characteristics of an analog carrier (amplitude, frequency or phase) according to the digital data (0s and 1s)**. It is done by a **MODEM** to send digital data over analog media such as telephone lines and radio.",
    visual: "digital-mod",
    points: [
      ["Amplitude Shift Keying (ASK)", "The **amplitude of the carrier is varied** to represent bits: **1 → carrier at full amplitude, 0 → zero (or low) amplitude** (On–Off Keying). Frequency and phase stay constant. Simple and low bandwidth, but **highly susceptible to noise**. *Used in optical fibre.*"],
      ["Frequency Shift Keying (FSK)", "The **frequency of the carrier is varied**: **1 → frequency f₁ (higher), 0 → frequency f₀ (lower)**. Amplitude constant, so it is **less affected by noise**, but needs **more bandwidth**. *Used in old low-speed modems, caller ID, radio teletype.*"],
      ["Phase Shift Keying (PSK)", "The **phase of the carrier is varied**: in **BPSK, 1 → 0°, 0 → 180°**. **QPSK** uses 4 phases (0°, 90°, 180°, 270°) to carry **2 bits per signal element**. More noise-resistant than ASK and more bandwidth-efficient than FSK. *Used in Wi-Fi, satellite, RFID.*"],
      ["Quadrature Amplitude Modulation (QAM)", "**Combines ASK and PSK**: both **amplitude and phase** are varied. Shown as a **constellation diagram**; **16-QAM** has 16 points → **log₂16 = 4 bits per symbol**. Bit rate = baud rate × log₂M (*Eg: 1000 baud × 4 = 4000 bps*). *Used in cable modems, Wi-Fi, 4G/5G, DSL.*"],
    ],
    table: {
      head: ["Scheme", "Varied", "Bits/symbol", "Noise immunity", "Bandwidth"],
      rows: [
        ["ASK", "Amplitude", "1", "Poor", "Low"],
        ["FSK", "Frequency", "1", "Good", "High"],
        ["BPSK / QPSK", "Phase", "1 / 2", "Very good", "Low"],
        ["16-QAM", "Amplitude + phase", "4", "Good", "Most efficient"],
      ],
    },
    end: "Modern high-speed systems use PSK and QAM, because packing more bits into each symbol gives a higher data rate from the same bandwidth.",
  }),

  /* ================================================================ MULTIPLEXING */
  S(14, "mux", "What is multiplexing? Name its types.", {
    def: MUX_DEF,
    visual: "fdm",
    list: [
      "**FDM** (frequency-division, analog): each signal gets a different frequency band. **WDM** (wavelength-division): FDM for light in optical fibre.",
      "**TDM** (time-division, digital): each signal gets a time slot in turn; **synchronous** or **statistical**. (Spread spectrum spreads signals over a wide band.)",
    ],
  }),
  L(38, "mux", "Explain Frequency Division Multiplexing (FDM) and Wavelength Division Multiplexing (WDM) with diagrams. Five channels, each with 100 kHz bandwidth, are multiplexed with 10 kHz guard bands: find the minimum link bandwidth.", {
    def: `${MUX_DEF} It is used when the link's bandwidth (capacity) is greater than what one signal needs.`,
    visual: "fdm",
    points: [
      ["Frequency Division Multiplexing (FDM)", "An **analog** technique: each signal **modulates a different carrier frequency**, so the modulated signals occupy **separate, non-overlapping frequency bands** of the link. All channels transmit **at the same time**."],
      ["Guard bands", "Strips of **unused frequency between channels** that prevent the signals from overlapping and interfering (crosstalk)."],
      ["FDM process", "**Multiplexing:** each source signal modulates its own carrier (f₁, f₂, f₃…), and the modulated signals are combined into one composite signal. **Demultiplexing:** band-pass **filters** separate each band, and each is demodulated back to its original signal."],
      ["Applications of FDM", "AM and FM radio broadcasting, TV broadcasting, cable TV, first-generation (analog) mobile phones, telephone trunk lines."],
      ["Wavelength Division Multiplexing (WDM)", "Conceptually the **same as FDM but for optical signals** in fibre: each signal uses a **different wavelength (colour) of light**. A **prism / diffraction grating** combines the light sources into one fibre (MUX) and splits them at the other end (DEMUX). **DWDM** packs many channels very closely, giving huge fibre capacity."],
      ["Numerical", "Total bandwidth = 5 × 100 kHz + (5 − 1) × 10 kHz = 500 + 40 = **540 kHz** (4 guard bands between 5 channels)."],
    ],
    table: {
      head: ["Basis", "FDM", "WDM"],
      rows: [
        ["Signals", "Electrical (radio frequencies)", "Optical (light wavelengths)"],
        ["Medium", "Cable, radio", "Optical fibre"],
        ["Combine / split", "Modulators, filters", "Prism / grating"],
        ["Use", "Radio, TV, cable TV", "Fibre backbones"],
      ],
    },
    end: "FDM and WDM share the link by frequency: every user is on the air all the time, each in their own band.",
  }),
  L(39, "mux", "Explain Time Division Multiplexing (TDM). Differentiate synchronous and statistical TDM. Compare TDM with FDM.", {
    def: "**Time Division Multiplexing (TDM)** is a **digital multiplexing technique in which the whole bandwidth of the link is shared in time**: each source is given a **time slot** in turn (round robin), and the slots from all sources form a **frame**.",
    visual: "tdm",
    points: [
      ["Synchronous TDM", "Each input gets a **fixed slot in every frame, whether or not it has data**. With n inputs, a frame has n slots (plus framing/sync bits). Simple, but **empty slots waste capacity** when sources are idle. Link rate = n × input rate."],
      ["Statistical (asynchronous) TDM", "Slots are **allocated dynamically only to inputs that have data**, so no slot is wasted. Each slot must carry the **address of its source**. The number of slots per frame is less than the number of inputs; link rate is based on average, not peak, traffic."],
      ["Interleaving", "The MUX takes one data unit from each input in turn (like a rotating switch); the DEMUX at the other end, synchronised with it, delivers each unit to its output."],
      ["Numerical", "4 sources, each 1 kbps, 1 bit per slot: link rate = 4 × 1 kbps = **4 kbps**; frame rate = 1000 frames/s → frame duration = **1 ms**; each slot (bit) = 1 ms / 4 = **250 µs**."],
      ["Applications", "Digital telephone systems (T1/E1 lines), GSM mobile, ISDN, satellite links."],
    ],
    table: {
      head: ["Basis", "FDM", "TDM"],
      rows: [
        ["Shares", "Frequency (bandwidth)", "Time"],
        ["Signal type", "Analog", "Digital"],
        ["Each user gets", "A band, all the time", "Full band, part of the time"],
        ["Needs", "Guard bands, filters", "Synchronisation, sync bits"],
        ["Interference", "Crosstalk between bands", "Little (one at a time)"],
        ["Example", "Radio, cable TV", "T1/E1 lines, GSM"],
      ],
    },
    end: "TDM is the natural multiplexing method for digital data; statistical TDM improves on it by giving slots only to those who need them.",
  }),
  L(40, "mux", "What is spread spectrum? Explain Frequency Hopping (FHSS) and Direct Sequence (DSSS) spread spectrum.", {
    def: "**Spread spectrum** is a technique in which a signal is **spread over a bandwidth much wider than the minimum required**, using a **pseudo-random code (spreading code)** known only to the sender and receiver.",
    intro: "Goal: not efficiency, but **protection**: against jamming, interference and eavesdropping. Each station uses its own code, so many users can share the same wide band (**CDMA**).",
    visual: "spread",
    points: [
      ["Frequency Hopping Spread Spectrum (FHSS)", "The carrier **hops from one frequency to another** in a pseudo-random order. A **pseudo-random code generator** picks the next frequency for each **hop period**; the receiver, knowing the code, hops in step. Interference on one frequency only affects a short part of the data. *Eg: Bluetooth hops 1600 times/s over 79 channels.*"],
      ["Direct Sequence Spread Spectrum (DSSS)", "Each **data bit is replaced by n bits called chips**, using a spreading code (e.g. the 11-chip **Barker sequence 10110111000** in 802.11b). Data is combined (XOR) with the chips, so the signal rate becomes n times faster and occupies n times the bandwidth. The receiver correlates with the same code to recover each bit even if a few chips are corrupted."],
      ["Advantages", "Resistant to **jamming and narrowband interference**; **secure** (looks like noise to others); supports **multiple access** (CDMA); reduces multipath fading."],
      ["Applications", "Wi-Fi (802.11b DSSS), Bluetooth (FHSS), GPS, CDMA mobile, military communication."],
    ],
    table: {
      head: ["Basis", "FHSS", "DSSS"],
      rows: [
        ["Spreading by", "Hopping carrier frequency", "Multiplying bits by a chip code"],
        ["At any instant", "Narrow band (one frequency)", "Whole wide band"],
        ["Code", "Hopping sequence", "Chip sequence (Barker, PN)"],
        ["Example", "Bluetooth", "Wi-Fi 802.11b, GPS, CDMA"],
      ],
    },
    end: "Spread spectrum deliberately wastes bandwidth to gain robustness and privacy, which is why it underlies Wi-Fi, Bluetooth and GPS.",
  }),

  /* ================================================================ SWITCHING */
  L(41, "switch", "What is switching? Explain circuit switching and packet switching with diagrams and compare them.", {
    def: SWITCH_DEF,
    intro: "Switched networks consist of interlinked **switches (nodes)**; the main methods are **circuit switching**, **packet switching** (datagram and virtual circuit) and message switching.",
    visual: "switching",
    points: [
      ["Circuit switching", "A **dedicated physical path** is established between sender and receiver for the entire duration of the communication. It has **three phases**: (1) **circuit set-up**, (2) **data transfer**, (3) **circuit teardown (disconnect)**. Resources (bandwidth, switch ports) are **reserved**. *Example: the traditional telephone network.*"],
      ["Features of circuit switching", "**+** Fixed data rate, data arrives in order, no delay at switches once set up: good for real-time voice. **−** Set-up delay; resources are **wasted when idle** (silence in a call); inefficient for bursty data."],
      ["Packet switching", "Data is divided into small **packets**, each with a header (source, destination, sequence number). Packets are sent **independently** through the network and use **store-and-forward**: each switch stores the packet, checks it and forwards it on the best available link. **No resources are reserved**; links are shared. *Example: the Internet.*"],
      ["Features of packet switching", "**+** Efficient use of bandwidth, robust (re-route around failures), handles bursty data, priorities possible. **−** Variable delay (queuing at switches), packets may arrive out of order or be lost, header overhead."],
      ["Approaches", "Packet switching is done by the **datagram approach** (each packet independent, e.g. IP) or the **virtual-circuit approach** (a logical path set up first, e.g. X.25, Frame Relay, ATM)."],
    ],
    table: {
      head: ["Basis", "Circuit switching", "Packet switching"],
      rows: [
        ["Path", "Dedicated, reserved", "Shared, not reserved"],
        ["Set-up phase", "Required", "Not required (datagram)"],
        ["Data unit", "Continuous stream", "Packets with headers"],
        ["Bandwidth use", "Wasted when idle", "Efficient"],
        ["Delay", "Set-up delay, then constant", "Variable (queuing)"],
        ["Order", "Always in order", "May be out of order"],
        ["Example", "Telephone network", "Internet"],
      ],
    },
    end: "Circuit switching suits continuous, real-time traffic; packet switching suits bursty computer data and is why the Internet scales.",
  }),
  L(42, "switch", "Differentiate between datagram and virtual-circuit packet switching with diagrams.", {
    def: "**Datagram** and **virtual-circuit** switching are the two approaches to **packet switching**: in a datagram network every packet is routed **independently**; in a virtual-circuit network a **logical path is set up first** and all packets follow it.",
    visual: "datagram-vc",
    points: [
      ["Datagram approach", "Each packet (**datagram**) is treated **independently** and carries the **full destination address**. Every router consults its **routing table** for every packet, so packets of the same message may take **different routes** and arrive **out of order**; the receiver reorders them. **No set-up or teardown** phase. Connectionless. *Example: IP in the Internet.*"],
      ["Virtual-circuit approach", "A hybrid of circuit and datagram switching. There are **set-up, data-transfer and teardown phases**. During set-up a **logical path** is chosen and each switch records a **VCI (virtual circuit identifier)** in its table. All packets carry the short VCI (not the full address), **follow the same path** and **arrive in order**. Resources may be reserved. Connection-oriented. *Example: X.25, Frame Relay, ATM.*"],
      ["Reliability", "Datagram: if a router fails, packets are simply re-routed. Virtual circuit: if a switch on the path fails, the circuit breaks and must be set up again."],
      ["Overhead and delay", "Datagram: bigger header (full address), routing decision per packet, but no set-up delay. Virtual circuit: small header, faster forwarding by table lookup, but a set-up delay before data flows."],
    ],
    table: {
      head: ["Basis", "Datagram", "Virtual circuit"],
      rows: [
        ["Connection", "Connectionless", "Connection-oriented"],
        ["Set-up phase", "None", "Set-up and teardown"],
        ["Addressing", "Full destination address", "Short VCI"],
        ["Route", "Each packet independent", "All packets same path"],
        ["Order", "May arrive out of order", "In order"],
        ["Failure", "Re-routed easily", "Circuit must be rebuilt"],
        ["Example", "IP (Internet)", "X.25, Frame Relay, ATM"],
      ],
    },
    end: "Datagram switching favours flexibility and robustness; virtual circuits favour order and predictable performance.",
  }),
  L(43, "switch", "Write short notes on X.25, Frame Relay and ATM.", {
    def: "**X.25, Frame Relay and ATM** are **virtual-circuit, packet-switched WAN technologies**, each successive one designed for faster and more reliable transmission lines and doing less checking inside the network.",
    visual: "wan-tech",
    points: [
      ["X.25", "An **ITU-T standard (1976)** for public packet-switched networks, designed for **noisy analog lines**. It defines **three layers**: physical (X.21), frame (**LAPB**) and packet. Performs **error and flow control at every hop** (each node stores, checks and acknowledges packets): very reliable but **slow (typically up to 64 kbps)**. Uses virtual circuits identified by a **logical channel number (LCN)**."],
      ["Frame Relay", "A faster successor to X.25 for **reliable digital/fibre lines** (up to ~44.7 Mbps). Works only at the **physical and data link layers**. Frames are variable-length; **no hop-by-hop error correction or flow control**: a damaged frame is simply **discarded**, and end systems recover. Virtual circuits are identified by the **DLCI**; **FECN/BECN** bits signal congestion. Suited to bursty LAN-to-LAN traffic."],
      ["ATM (Asynchronous Transfer Mode)", "A **cell-relay** technology using **small, fixed-size cells of 53 bytes (5-byte header + 48-byte payload)**. Fixed size allows **fast hardware switching** and **low, predictable delay**, so it carries voice, video and data together at high speeds (155 Mbps, 622 Mbps). Connections are virtual paths (**VPI**) containing virtual circuits (**VCI**). Layers: physical, ATM, **ATM adaptation layer (AAL)**. Used in backbones and broadband ISDN."],
    ],
    table: {
      head: ["Basis", "X.25", "Frame Relay", "ATM"],
      rows: [
        ["Data unit", "Packet (variable)", "Frame (variable)", "Cell (fixed 53 B)"],
        ["Layers", "3 (physical, frame, packet)", "2 (physical, data link)", "Physical, ATM, AAL"],
        ["Error control", "Every hop", "End systems only", "Header check only (HEC)"],
        ["Speed", "≤ 64 kbps", "Up to ~45 Mbps", "155 Mbps and more"],
        ["VC identifier", "LCN", "DLCI", "VPI / VCI"],
      ],
    },
    end: "As lines became cleaner, WANs moved from cautious X.25 to lean Frame Relay to fast, cell-based ATM.",
  }),

  /* ================================================================ INFORMATION THEORY */
  S(15, "info", "Define information content and entropy. Find the information carried by an event of probability 1/8.", {
    def: "The **information content** of an event with probability p is **I = log₂(1/p) bits**: less likely events carry more information. **Entropy H = Σ pᵢ log₂(1/pᵢ)** is the **average information per symbol** of a source.",
    visual: "info",
    list: [
      "I = log₂(1 / (1/8)) = log₂ 8 = **3 bits**.",
      "A certain event (p = 1) carries 0 bits; entropy is maximum when all symbols are equally likely.",
    ],
  }),
  L(44, "info", "Explain Huffman coding. A source emits symbols A, B, C, D, E with probabilities 0.4, 0.2, 0.2, 0.1, 0.1. Find the Huffman codes, the average code length, the entropy and the coding efficiency.", {
    def: "**Huffman coding** is a **variable-length, prefix-free source coding technique** that assigns **shorter codewords to more probable symbols and longer codewords to less probable symbols**, so the average code length is close to the source entropy (lossless compression).",
    visual: "huffman",
    points: [
      ["Procedure", "(1) List symbols in **decreasing order of probability**. (2) **Combine the two lowest** probabilities into a new node with their sum. (3) Re-order and repeat until one node (probability 1) remains. (4) Assign **0 and 1** to the two branches at each merge. (5) Read each code from the **root to the leaf**."],
      ["Merges", "D(0.1) + E(0.1) = 0.2 → B(0.2) + C(0.2) = 0.4 → DE(0.2) + A(0.4) = 0.6 → 0.6 + 0.4 = 1.0."],
      ["Codes", "**A = 00, B = 10, C = 11, D = 010, E = 011** (no code is a prefix of another, so decoding is unique)."],
      ["Average length", "L = Σ pᵢ lᵢ = 0.4×2 + 0.2×2 + 0.2×2 + 0.1×3 + 0.1×3 = 0.8 + 0.4 + 0.4 + 0.3 + 0.3 = **2.2 bits/symbol**."],
      ["Entropy", "H = Σ pᵢ log₂(1/pᵢ) = 0.4 log₂2.5 + 2 × 0.2 log₂5 + 2 × 0.1 log₂10 = 0.5288 + 0.9288 + 0.6644 = **2.122 bits/symbol**."],
      ["Efficiency", "η = H / L = 2.122 / 2.2 = **0.9645 ≈ 96.5 %**; redundancy = 1 − η ≈ 3.5 %. (A fixed-length code would need 3 bits/symbol: only 70.7 % efficient.)"],
    ],
    table: {
      head: ["Symbol", "p", "Code", "Length", "p × l"],
      rows: [
        ["A", "0.4", "00", "2", "0.8"],
        ["B", "0.2", "10", "2", "0.4"],
        ["C", "0.2", "11", "2", "0.4"],
        ["D", "0.1", "010", "3", "0.3"],
        ["E", "0.1", "011", "3", "0.3"],
        ["", "", "", "**L**", "**2.2**"],
      ],
    },
    end: "Huffman coding gives the shortest possible average length for symbol-by-symbol coding; it is used in ZIP, JPEG and MP3 compression.",
  }),

  /* ================================================================ ERROR DETECTION & CORRECTION */
  S(16, "error", "Define Hamming distance. Find the Hamming distance between 10101 and 11110.", {
    def: "The **Hamming distance d(x, y)** between two words of equal length is the **number of bit positions in which they differ**; it equals the number of 1s in **x ⊕ y** (XOR).",
    visual: "hamming-dist",
    list: [
      "10101 ⊕ 11110 = 01011 → three 1s → **d = 3**.",
      "A code with minimum distance d_min **detects up to d_min − 1** errors and **corrects up to ⌊(d_min − 1)/2⌋** errors.",
    ],
  }),
  L(45, "error", "Explain the types of errors. Describe simple parity check and two-dimensional parity check with examples.", {
    def: ERR_DEF,
    intro: "**Error detection** uses the concept of **redundancy**: extra bits are added at the sender and checked at the destination. Methods: **parity check, CRC, checksum**.",
    visual: "error-parity",
    points: [
      ["Single-bit error", "Only **one bit** of the data unit is changed (0 → 1 or 1 → 0). *Eg: sent 00000010, received 00001010.* Rare in serial transmission."],
      ["Multiple-bit error", "**Two or more non-consecutive bits** in the data unit are changed."],
      ["Burst error", "**Two or more consecutive bits** are changed (a run of bits from the first to the last corrupted bit = burst length). The most common type, caused by impulse noise."],
      ["Simple (single) parity check", "A **single parity bit is appended** to each data block so the number of 1s is **even (even parity)** or **odd (odd parity)**. *Eg: data 1100001 has three 1s → even parity bit = 1 → send 11000011.* The receiver counts the 1s: even → accept, odd → reject. **Detects all odd-numbered errors** but **misses errors in an even number of bits**."],
      ["Two-dimensional parity check", "Data is organised as a **table (rows and columns)**: a parity bit is calculated for **each row** and a redundant row of **column parities** is added at the end. *Eg: 1100111 1011101 0111001 0101001 → row parities 1, 1, 0, 1; column parity row 0101010 1. Sent: 11001111 10111011 01110010 01010011 01010101.*"],
      ["Power of 2-D parity", "A single-bit error fails exactly one row check and one column check, which **locates** (and so corrects) it. It detects all 1-, 2- and 3-bit errors and most burst errors, but misses 4 errors at the corners of a rectangle."],
    ],
    table: {
      head: ["Method", "Redundancy", "Detects", "Misses"],
      rows: [
        ["Simple parity", "1 bit per block", "Odd number of errors", "Even number of errors"],
        ["2-D parity", "Row + column parities", "Most burst errors; locates 1-bit errors", "Rectangle patterns of 4 errors"],
      ],
    },
    end: "Parity is cheap and fast; for stronger detection of burst errors, networks use CRC.",
  }),
  L(46, "error", "Explain Cyclic Redundancy Check (CRC). Find the CRC for the data 100100 using the generator polynomial x³ + x² + 1, and show how the receiver checks it.", {
    def: "**Cyclic Redundancy Check (CRC)** is an error-detection technique based on **binary (modulo-2) division**: the sender appends a remainder (CRC bits) so that the transmitted codeword is **exactly divisible by a predetermined generator polynomial**.",
    visual: "crc",
    points: [
      ["At the sender", "Sender has a generator polynomial G(x). Append **(n − 1) zeros** to the data, where **n = number of bits in the generator**. Divide using **modulo-2 division** (XOR, no carries). The **(n − 1)-bit remainder is the CRC**, which replaces the zeros."],
      ["Generator", "g(x) = x³ + x² + 1 = **1101** (coefficients of x³ x² x¹ x⁰). n = 4 → append n − 1 = **3 zeros**: dividend = **100100000**."],
      ["Division", "100100000 ÷ 1101: XOR 1101 under each leading 1 (when the leftmost bit of the remainder is 0, use 0000 instead). Quotient = 111101, remainder = **001**."],
      ["Transmitted codeword", "Data + CRC = 100100 + 001 = **100100001**."],
      ["At the receiver", "Receiver has the same generator and divides the received data + CRC by it. **Remainder 000 → data correctly received**; non-zero remainder → error present. *100100001 ÷ 1101 → remainder 000 ✓. If bit 4 flips (100110001) → remainder 111 → error detected.*"],
      ["Strength", "CRC detects all single-bit errors, all double errors, all odd numbers of errors (if the generator has the factor x + 1), and all **burst errors of length ≤ n − 1**. Used in Ethernet, HDLC, Wi-Fi (CRC-32)."],
    ],
    table: {
      head: ["Step", "Value"],
      rows: [
        ["Data", "100100"],
        ["Generator (x³ + x² + 1)", "1101"],
        ["Data + 3 zeros", "100100000"],
        ["Remainder (CRC)", "**001**"],
        ["Transmitted", "**100100001**"],
        ["Receiver remainder", "000 → accept"],
      ],
    },
    end: "CRC is the standard error-detection method at the data link layer because it is easy to build in hardware and catches burst errors very well.",
  }),
  L(47, "error", "Three 8-bit data segments 10011001, 11100010 and 00100101 are to be sent. Using the checksum technique: (a) find the 1's-complement sum, (b) generate the checksum, (c) show the transmitted data, (d) explain how the receiver verifies it, (e) state whether the received data is error-free.", {
    def: "**Checksum** is an error-detection method in which the sender **adds all data segments using 1's-complement arithmetic** and sends the **complement of the sum** as the checksum; the receiver adds everything including the checksum and expects **all 0s after complementing**.",
    visual: "checksum",
    points: [
      ["Sender's procedure", "Divide the data into k segments of m bits each; add them using **1's-complement addition** (a carry out of the MSB is **wrapped around and added to the LSB**); take the complement of the result; send it with the data as the checksum."],
      ["(a) 1's-complement sum", "10011001 + 11100010 = 1 01111011 → wrap the carry: 01111011 + 1 = **01111100**. Then 01111100 + 00100101 = **10100001** (no carry). Sum = **10100001**."],
      ["(b) Checksum", "Complement of 10100001 = **01011110**."],
      ["(c) Data transmitted", "**10011001 11100010 00100101 01011110** (three segments + checksum)."],
      ["(d) Receiver's procedure", "Receiver adds all segments **and** the checksum with 1's-complement arithmetic: 10100001 + 01011110 = **11111111**; then takes the complement = **00000000**. If the result is all 0s → accept the data; otherwise → error."],
      ["(e) Result", "Since the complement contains **only 0 bits**, there is **no error**: the data is accepted."],
    ],
    table: {
      head: ["Step", "Result"],
      rows: [
        ["S1 + S2", "1 01111011 → wrap → 01111100"],
        ["+ S3", "10100001"],
        ["Checksum (complement)", "**01011110**"],
        ["Receiver sum (incl. checksum)", "11111111"],
        ["Complement", "**00000000** → no error"],
      ],
    },
    end: "Checksum is simple and fast in software, which is why IP, TCP and UDP use it, though it is weaker than CRC at catching burst errors.",
  }),
  L(48, "error", "Explain the Hamming code for single-bit error correction. Encode the data 1011 using even parity, and show how an error in bit 6 is detected and corrected.", {
    def: "**Hamming code** is a **linear error-correcting code** that adds **r redundant (parity) bits** to m data bits, placed at **positions that are powers of 2 (1, 2, 4, 8…)**, so that a single-bit error can be **detected and its position located and corrected**. r must satisfy **2ʳ ≥ m + r + 1**.",
    visual: "hamming",
    points: [
      ["Number of parity bits", "m = 4 → 2³ = 8 ≥ 4 + 3 + 1 → **r = 3**. Codeword length = 7: **Hamming (7, 4)**. Layout: p1 p2 d3 p4 d5 d6 d7."],
      ["Placing data", "Data 1011 → d3 = 1, d5 = 0, d6 = 1, d7 = 1."],
      ["Parity bits (even)", "**p1** checks positions 1, 3, 5, 7: d3 d5 d7 = 1, 0, 1 → p1 = **0**. **p2** checks 2, 3, 6, 7: 1, 1, 1 → p2 = **1**. **p4** checks 4, 5, 6, 7: 0, 1, 1 → p4 = **0**."],
      ["Codeword sent", "Positions 1–7: **0 1 1 0 0 1 1** → **0110011**."],
      ["Error in bit 6", "Received **0110001**. Receiver recomputes: c1 (1,3,5,7) = 0 ⊕ 1 ⊕ 0 ⊕ 1 = **0**; c2 (2,3,6,7) = 1 ⊕ 1 ⊕ 0 ⊕ 1 = **1**; c4 (4,5,6,7) = 0 ⊕ 0 ⊕ 0 ⊕ 1 = **1**."],
      ["Correction", "Syndrome c4 c2 c1 = **110₂ = 6** → **bit 6 is in error**; flip it: 0110001 → **0110011** (correct). Syndrome 000 would mean no error."],
    ],
    table: {
      head: ["Position", "1", "2", "3", "4", "5", "6", "7"],
      rows: [
        ["Bit", "p1", "p2", "d3", "p4", "d5", "d6", "d7"],
        ["Sent", "0", "1", "1", "0", "0", "1", "1"],
        ["Received", "0", "1", "1", "0", "0", "**0**", "1"],
      ],
    },
    end: "Hamming code (d_min = 3) corrects any single-bit error without retransmission, which is why it is used in ECC memory and some communication links.",
  }),
  L(49, "error", "Write short notes on linear block codes, cyclic codes and convolutional codes.", {
    def: "**Error-correcting (FEC) codes** add redundancy so the receiver can correct errors **without retransmission**. They are broadly **block codes** (linear block and cyclic) and **convolutional codes**.",
    visual: "fec-codes",
    points: [
      ["Block codes", "Data is divided into blocks of **k bits (datawords)**; each is mapped to an **n-bit codeword** by adding **r = n − k redundant bits**. Code rate = k/n. Written as **C(n, k)**. Only 2ᵏ of the 2ⁿ possible words are valid; receiving an invalid word reveals an error."],
      ["Linear block codes", "A block code in which the **XOR of any two valid codewords is another valid codeword**. Its minimum Hamming distance = the **minimum weight of a non-zero codeword**. *Eg: C(5, 2): 00 → 00000, 01 → 01011, 10 → 10101, 11 → 11110; 01011 ⊕ 10101 = 11110 ✓; d_min = 3 → detects 2, corrects 1 error.* Simple parity and **Hamming codes** are linear block codes."],
      ["Cyclic codes", "Special linear block codes in which **every cyclic shift (rotation) of a codeword is also a codeword**. They are described by a **generator polynomial g(x)** and encoded/checked with simple **shift-register** circuits. *Eg: C(7, 4) with g(x) = x³ + x + 1: dataword 1011 → codeword 1011000; its rotations 0101100, 0010110… are all codewords.* **CRC** is a cyclic code used for detection."],
      ["Convolutional codes", "Unlike block codes, the encoder has **memory**: each output depends on the **current input bit and the previous bits** held in a **shift register**. Described by (n, k, K): k input bits → n output bits, K = constraint length. *Eg: rate 1/2, K = 3, o₁ = u ⊕ s1 ⊕ s2, o₂ = u ⊕ s2: input 1011 (+00) → 11 10 00 01 01 11.* Decoded with the **Viterbi algorithm**; used in mobile (GSM), satellite and deep-space links."],
    ],
    table: {
      head: ["Basis", "Linear block", "Cyclic", "Convolutional"],
      rows: [
        ["Works on", "Fixed blocks", "Fixed blocks", "Continuous bit stream"],
        ["Memory", "None", "None", "Shift register"],
        ["Key property", "c₁ ⊕ c₂ is a codeword", "Rotations are codewords", "Output depends on past bits"],
        ["Example", "Hamming (7,4)", "CRC, BCH", "Rate-1/2 code, Viterbi decoding"],
      ],
    },
    end: "Block codes protect fixed-size blocks; convolutional codes protect continuous streams; both trade extra bits for fewer retransmissions.",
  }),

  /* ================================================================ DATA LINK CONTROL */
  S(11, "dll", "What is HDLC? Name its three frame types.", {
    def: "**HDLC (High-level Data Link Control)** is a **bit-oriented data link layer protocol** for point-to-point and multipoint links; frames begin and end with the **flag 01111110**, and **bit stuffing** keeps data from imitating the flag.",
    visual: "hdlc",
    list: [
      "**I-frames (information):** carry user data plus piggybacked acknowledgements (N(S), N(R)).",
      "**S-frames (supervisory):** flow and error control only (RR, RNR, REJ, SREJ). **U-frames (unnumbered):** link management (set mode, disconnect).",
    ],
  }),
  L(50, "dll", "What is flow control? Explain Stop-and-Wait ARQ and the sliding-window protocols (Go-Back-N and Selective Repeat) with diagrams.", {
    def: "**Flow control** is a set of procedures that **restricts the amount of data a sender can send before waiting for an acknowledgement**, so a fast sender does not overwhelm a slow receiver. Combined with **error control (ARQ, Automatic Repeat reQuest)**, lost or damaged frames are retransmitted.",
    visual: "arq",
    points: [
      ["Stop-and-Wait ARQ", "The sender sends **one frame and waits for its ACK** before sending the next. It keeps a copy and starts a **timer**; if the ACK does not come before the timeout (frame or ACK lost), the frame is **resent**. Frames and ACKs are numbered **0 and 1 (modulo 2)** to detect duplicates. Simple, but the link is idle while waiting."],
      ["Efficiency of Stop-and-Wait", "**U = 1 / (1 + 2a)**, where a = propagation time / transmission time. *Eg: frame transmission time 1 ms, propagation 2 ms → a = 2 → U = 1/5 = 20 %.* Very poor on long or fast links."],
      ["Sliding window", "The sender may send **several frames (a window) before receiving an ACK**; as ACKs arrive the window **slides** forward. Frames are numbered modulo 2ᵐ (m-bit sequence number). This keeps the link busy (pipelining)."],
      ["Go-Back-N ARQ", "Sender window up to **2ᵐ − 1**; receiver window = 1. The receiver accepts frames **only in order**; if a frame is lost or damaged, it **discards all following frames**. When the timer of the missing frame expires, the sender **goes back and resends that frame and all frames after it**. Simple receiver, but wastes bandwidth on noisy links."],
      ["Selective Repeat ARQ", "Sender and receiver windows up to **2ᵐ⁻¹**. The receiver **buffers out-of-order frames** and sends a **NAK** for the missing one; the sender **resends only the lost/damaged frame**. Most efficient, but the receiver needs buffers and sorting logic."],
    ],
    table: {
      head: ["Basis", "Stop-and-Wait", "Go-Back-N", "Selective Repeat"],
      rows: [
        ["Sender window", "1", "≤ 2ᵐ − 1", "≤ 2ᵐ⁻¹"],
        ["Receiver window", "1", "1", "≤ 2ᵐ⁻¹"],
        ["On a lost frame", "Resend it", "Resend it and all after it", "Resend only it"],
        ["Out-of-order frames", "n/a", "Discarded", "Buffered"],
        ["Efficiency", "Low", "Medium", "High"],
        ["Complexity", "Simplest", "Moderate", "Highest"],
      ],
    },
    end: "Sliding-window protocols keep the link full and are used by HDLC and TCP; Stop-and-Wait is only acceptable on short, slow links.",
  }),
];

const ids = (...x: number[]) => x.map((n) => `qb${n}`);

export const dc: SubjectContent = {
  topics,
  questions,
  crash: {
    must: {
      intro: ["qb17", "qb18"],
      layers: ["qb19", "qb20"],
      modes: ["qb21", "qb22"],
      signals: ["qb23", "qb25"],
      impair: ["qb26", "qb27"],
      sigsys: ["qb28", "qb29"],
      media: ["qb31", "qb33"],
      mod: ["qb37", "qb35"],
      mux: ["qb38", "qb39"],
      switch: ["qb41", "qb42"],
      info: ["qb44"],
      error: ["qb46", "qb47", "qb48"],
      dll: ["qb50"],
    },
  },
  scheme: {
    total: 50,
    time: "As per university schedule",
    rows: [
      { label: "Q1 · Compulsory", calc: "2 marks × 5", marks: 10, note: "Short answers: definition + 2 points (a small table for 'differentiate'); numericals with the formula and answer" },
      { label: "Q2–Q5 · Descriptive", calc: "5 marks × 8", marks: 40, note: "Each question has 3 parts: answer any 2. Draw the diagram/waveform; numericals: formula, every step, final answer boxed" },
    ],
  },
  papers: [
    {
      id: "a",
      title: "Model paper · Set A",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(1, 2, 4, 6, 7) },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(17, 19, 21) },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(23, 26, 27) },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(34, 37, 39) },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(41, 46, 48) },
      ],
    },
    {
      id: "b",
      title: "Model paper · Set B",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(3, 5, 8, 9, 10) },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(18, 20, 22) },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(24, 25, 31) },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(35, 38, 40) },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(42, 44, 47) },
      ],
    },
    {
      id: "c",
      title: "Model paper · Set C",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids(11, 12, 13, 15, 16) },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(28, 29, 30) },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(32, 33, 36) },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(43, 45, 49) },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids(50, 27, 44) },
      ],
    },
  ],
};
