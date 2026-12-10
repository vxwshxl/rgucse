"use client";

import {
  Apps,
  BoxIqr,
  Causation,
  Confusion,
  CorrScatter,
  CovCorr,
  Dashboard,
  DataKinds,
  DTree,
  EdaCharts,
  Encoding,
  Heatmap,
  Imbalance,
  LinReg,
  LOAN_SAMPLES,
  LOAN_TREE,
  Missing,
  OutlierEffect,
  PrepKinds,
  RegVsClass,
  Rmse,
  ScaleWhy,
  Scaling,
  Sigmoid,
  SPAM_SAMPLES,
  SPAM_TREE,
  SupUnsup,
  TestPicker,
  ToolsMap,
  TreeVsLine,
} from "./ds";
import { Arq, Checksum, Crc, ErrorParity, FecCodes, HammingCode, HammingDist, Hdlc, Huffman, InfoCurve } from "./dc-code";
import { AnalogMod, DigitalMod, Fdm, LineCoding, PulseMod, Spread, Tdm } from "./dc-mod";
import { DatagramVc, DcModel, Devices, DuplexModes, NetAreas, Osi, SerialParallel, Switching, SyncAsync, TcpIp, Topology, WanTech } from "./dc-net";
import { AnalogDigital, Attenuation, Capacity, DigitalSignal, Fourier, GuidedMedia, Impairments, Microwave, Propagation, SignalKinds, SineWave, SystemProps, TimeFreq } from "./dc-signal";
import { ContextSwitch, Multiprog, Organisation, OsLayers, ProcessStates, SysCall, Threads } from "./basics";
import { Access, AllocMethods, Buffering, Dirs, FileAttrs, Formatting, FreeSpace, RaidLevels } from "./files";
import { FlowSteps } from "./kit";
import { EX } from "./daa-algo";
import { Amortized, BinarySearch, BucketSort, CallStack, CallTreeA, Derive, FibDp, Growth, LinearSearch, Loops, MasterCalc, MergeTree, MergeTwo, Notations, QuickPlayer, RadixSort, RecTree, SelIns, SortPlayer, SpaceCount, Tradeoff } from "./daa-viz";
import { BellmanPlayer, BtVsBb, DijkstraPlayer, DijVsBf, FloydPlayer, FracKnapsack, HuffmanTree, JobAssign, JobSeqPlayer, KnapChoice, KnapsackPlayer, LcsPlayer, McmPlayer, MstPlayer, NQueens, Optimality, PnpVenn, Strassen, Traversal, TspApprox, TspBrute } from "./daa-viz2";
import { AiTypes, GenVsTrad, Sampling, SelfAttention, SeqVsParallel, Tokens, TransformerArch } from "./pe-model";
import { CONTEXT_VARIANTS, Compare, Conversation, Cot, FewShot, HalluDetect, Hallucination, Injection, INSTR_CTX_VARIANTS, PromptBuilder, React_, ResponsibleAi, ROLE_VARIANTS, SelfConsistency, Tot } from "./pe-prompt";
import { Cache, Hierarchy, Paging, Partition, SegVsPage, Thrashing } from "./memory";
import { Bankers, DiskSched, Fit, PageReplace, Scheduler } from "./sims";
import { CsStructure, ProducerConsumer, Race, Rag, Semaphore } from "./sync";

const SAME_TIME = [
  { id: "P1", at: 0, bt: 6 },
  { id: "P2", at: 0, bt: 8 },
  { id: "P3", at: 0, bt: 7 },
  { id: "P4", at: 0, bt: 3 },
];
const STAGGERED = [
  { id: "P1", at: 0, bt: 8 },
  { id: "P2", at: 1, bt: 4 },
  { id: "P3", at: 2, bt: 9 },
  { id: "P4", at: 3, bt: 5 },
];
const REFS = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];
const DISK_Q = [98, 183, 37, 122, 14, 124, 65, 67];

const VISUALS: Record<string, () => React.ReactNode> = {
  "os-layers": () => <OsLayers />,
  evolution: () => (
    <FlowSteps
      vertical
      title="Evolution of operating systems"
      steps={[
        { t: "Serial processing (1940s–50s)", d: "No OS. Programmers loaded programs by hand via switches and punched cards; the machine sat idle during set-up." },
        { t: "Simple batch systems (1950s)", d: "A resident monitor ran jobs one after another in batches. Less set-up time, but no interaction and the CPU idled during I/O." },
        { t: "Multiprogrammed batch (1960s)", d: "Several jobs kept in memory; when one waits for I/O the CPU switches to another. CPU utilisation goes up." },
        { t: "Time-sharing (1960s–70s)", d: "Many users at terminals share the CPU in small time slices, so each gets a quick response (CTSS, MULTICS, UNIX)." },
        { t: "Personal computers (1980s)", d: "One user per machine; GUIs and ease of use (MS-DOS, Windows, Mac OS)." },
        { t: "Network & distributed (1990s)", d: "Computers linked by networks share files, printers and work (network OS, distributed OS)." },
        { t: "Mobile, real-time & cloud (2000s–)", d: "Android/iOS on phones, RTOS in embedded devices, virtualisation and cloud OSs in data centres." },
      ]}
    />
  ),
  organisation: () => <Organisation />,
  multiprog: () => <Multiprog />,
  syscall: () => <SysCall />,
  boot: () => (
    <FlowSteps
      title="Booting, step by step"
      steps={[
        { t: "Power on", d: "The power supply stabilises and the CPU starts executing at a fixed address in ROM/firmware." },
        { t: "BIOS / UEFI + POST", d: "Firmware runs the Power-On Self-Test: checks CPU, RAM, keyboard and disks, then finds a bootable device by the boot order." },
        { t: "Boot loader", d: "It reads the boot block (MBR, sector 0, or the EFI partition) into memory and runs the boot loader (e.g. GRUB, Windows Boot Manager)." },
        { t: "Load kernel", d: "The boot loader loads the OS kernel (and initial RAM disk) into main memory and jumps to it." },
        { t: "Kernel initialises", d: "The kernel sets up memory management, interrupts, device drivers, and mounts the root file system." },
        { t: "init / systemd", d: "The first user process starts system services (daemons) such as networking and logging." },
        { t: "Login / desktop", d: "A login screen or shell appears: the system is ready for the user." },
      ]}
    />
  ),
  interrupt: () => (
    <FlowSteps
      title="Handling an interrupt"
      steps={[
        { t: "Device raises IRQ", d: "A device controller (e.g. the keyboard) finishes its work and sends a signal on the interrupt-request line." },
        { t: "Finish instruction", d: "The CPU completes the current instruction, then checks for pending interrupts." },
        { t: "Save state", d: "The CPU saves the program counter and registers (on the stack / in the PCB) and switches to kernel mode." },
        { t: "Interrupt vector", d: "The interrupt number indexes the interrupt vector table to find the address of the right handler." },
        { t: "Run ISR", d: "The interrupt service routine handles the device: e.g. copies the key pressed from the controller's buffer." },
        { t: "Restore & resume", d: "Saved state is restored and the interrupted program continues as if nothing happened." },
      ]}
    />
  ),
  "process-states": () => <ProcessStates />,
  threads: () => <Threads />,
  "context-switch": () => <ContextSwitch />,
  "cpu-sched": () => <Scheduler procs={SAME_TIME} algos={["fcfs", "sjf", "rr"]} q={4} />,
  preemptive: () => <Scheduler procs={STAGGERED} algos={["sjf", "srtf"]} />,
  "cs-structure": () => <CsStructure />,
  semaphore: () => <Semaphore />,
  race: () => <Race />,
  "producer-consumer": () => <ProducerConsumer />,
  rag: () => <Rag />,
  bankers: () => <Bankers />,
  hierarchy: () => <Hierarchy />,
  cache: () => <Cache />,
  fit: () => <Fit />,
  partition: () => <Partition />,
  paging: () => <Paging />,
  tlb: () => <Paging tlb />,
  "seg-vs-page": () => <SegVsPage />,
  "page-fault": () => (
    <FlowSteps
      title="Handling a page fault"
      steps={[
        { t: "Reference", d: "The process refers to a page (e.g. load M). The page-table entry is checked." },
        { t: "Trap", d: "The valid–invalid bit is 'i' (page not in memory), so the hardware traps to the OS: a page fault." },
        { t: "Check & locate", d: "The OS checks the reference was legal (else abort the process) and finds the page on the backing store (disk)." },
        { t: "Get a frame", d: "It finds a free frame; if none is free, a page-replacement algorithm picks a victim (written back if dirty)." },
        { t: "Read page in", d: "A disk read brings the page into the frame. The process waits (another process can use the CPU)." },
        { t: "Update table", d: "The page table is updated with the frame number and the bit set to 'v' (valid)." },
        { t: "Restart", d: "The instruction that caused the fault is restarted; now it finds the page in memory." },
      ]}
    />
  ),
  thrashing: () => <Thrashing />,
  "page-replace": () => <PageReplace refs={REFS} frames={3} />,
  "file-attrs": () => <FileAttrs />,
  access: () => <Access />,
  dirs: () => <Dirs />,
  alloc: () => <AllocMethods />,
  "free-space": () => <FreeSpace />,
  "disk-sched": () => <DiskSched queue={DISK_Q} head={53} />,
  "disk-sched-2": () => <DiskSched queue={DISK_Q} head={53} algos={["fcfs", "sstf"]} />,
  raid: () => <RaidLevels />,
  buffering: () => <Buffering />,
  formatting: () => <Formatting />,

  /* ---------------------------------------------------------------- Data Science */
  lifecycle: () => (
    <FlowSteps
      title="Data science project lifecycle (iterative)"
      hint="Evaluation often sends the team back to data collection or preparation: the cycle repeats until the result is good enough to use."
      steps={[
        { t: "Problem definition", d: "Turn the business goal into a measurable question, e.g. 'Which customers will leave next month?' Fix the target and the success metric." },
        { t: "Data acquisition", d: "Collect data from databases (SQL), CSV/Excel files, APIs, web scraping, sensors or surveys." },
        { t: "Data preparation", d: "Clean: missing values, duplicates, wrong types, outliers; encode categories and scale numbers. Often 60–80 % of the time." },
        { t: "Exploratory analysis", d: "Statistics and plots (histogram, box plot, scatter, heatmap) to find patterns, relationships and problems." },
        { t: "Modelling", d: "Train models on a training set: regression for numbers, classification for classes, clustering for groups." },
        { t: "Evaluation", d: "Test on unseen data with accuracy, precision, recall, F1 or RMSE; compare models, go back if needed." },
        { t: "Communication & deployment", d: "Present findings with dashboards and reports; deploy the model and monitor it." },
      ]}
    />
  ),
  tools: () => <ToolsMap />,
  "data-types": () => <DataKinds />,
  "scale-why": () => <ScaleWhy />,
  minmax: () => <Scaling values={[10, 20, 30, 40]} mode="minmax" />,
  zscore: () => <Scaling values={[10, 20, 30]} mode="z" mu={20} sd={10} />,
  encoding: () => <Encoding />,
  missing: () => <Missing />,
  iqr: () => <BoxIqr values={[10, 12, 13, 14, 15, 16, 18, 40]} />,
  "outlier-effect": () => <OutlierEffect />,
  pipeline: () => (
    <FlowSteps
      title="Preprocessing in a logical order"
      hint="Outliers before imputation and scaling (they distort the mean and min/max); impute before encoding; split before fitting the scaler (no leakage)."
      steps={[
        { t: "Inspect", d: "info(), describe(), isnull().sum(), box plots: know the types, blanks and ranges before changing anything." },
        { t: "Outliers", d: "Find with the IQR rule or |z| > 3; correct, cap or remove. Done early so they don't distort the mean or min/max." },
        { t: "Missing values", d: "Impute numbers with the median/mean, categories with the mode (or 'Unknown'); drop rows only if very few." },
        { t: "Encode", d: "One-hot for nominal categories (City), label/ordinal for ordered ones (Low < Medium < High)." },
        { t: "Split", d: "Train/test split (e.g. 80:20) before fitting the scaler, so the test set stays truly unseen." },
        { t: "Scale", d: "Min–Max or z-score on numeric columns, fitted on training data only; one-hot columns need no scaling." },
        { t: "Model", d: "The clean, numeric, comparable features are ready for training." },
      ]}
    />
  ),
  "prep-kinds": () => <PrepKinds />,
  correlation: () => <CorrScatter />,
  "cov-corr": () => <CovCorr />,
  heatmap: () => (
    <Heatmap
      labels={["P", "Q", "R"]}
      m={[
        [1, 0.92, 0.08],
        [0.92, 1, 0.1],
        [0.08, 0.1, 1],
      ]}
    />
  ),
  causation: () => <Causation />,
  "test-picker": () => <TestPicker />,
  "eda-charts": () => <EdaCharts />,
  "eda-steps": () => (
    <FlowSteps
      vertical
      title="A practical EDA procedure"
      steps={[
        { t: "Understand the structure", d: "Shape, head(), column meanings, data types (info()); identify the target variable." },
        { t: "Check data quality", d: "Missing values (isnull().sum()), duplicates, wrong types, inconsistent labels ('M' vs 'Male'), impossible values." },
        { t: "Summary statistics", d: "describe(): mean, median, SD, min, max, quartiles; value_counts() for categories and class balance." },
        { t: "Distributions", d: "Histograms / density plots for numeric columns (skewness), bar charts for categorical ones." },
        { t: "Unusual observations", d: "Box plots, IQR rule, z-scores; decide whether each outlier is an error or genuine." },
        { t: "Relationships", d: "Scatter and pair plots, correlation heatmap, grouped box plots / cross-tabs against the target." },
        { t: "Summarise findings", d: "Write down insights, data problems and next steps for cleaning, features and modelling." },
      ]}
    />
  ),
  "sup-unsup": () => <SupUnsup />,
  "reg-vs-class": () => <RegVsClass />,
  linreg: () => <LinReg />,
  sigmoid: () => <Sigmoid />,
  "dtree-loan": () => <DTree title="Decision tree: loan approval" tree={LOAN_TREE} samples={LOAN_SAMPLES} hint="Each split divides the applicants into purer groups (counts under each node). A new applicant follows the branches matching their values down to a leaf." />,
  "dtree-spam": () => <DTree title="Decision tree: spam or legitimate?" tree={SPAM_TREE} samples={SPAM_SAMPLES} hint="The root uses the attribute with the highest information gain. Each e-mail answers one test per level until a leaf gives its class." />,
  "tree-vs-line": () => <TreeVsLine />,
  "confusion-38": () => <Confusion tp={80} fp={15} fn={10} />,
  "confusion-39": () => <Confusion tp={8} fp={10} fn={2} tn={80} pos="Ill" neg="Healthy" />,
  imbalance: () => <Imbalance />,
  rmse: () => <Rmse />,
  apps: () => <Apps />,
  dashboard: () => <Dashboard />,
  "student-workflow": () => (
    <FlowSteps
      title="Student-performance workflow"
      steps={[
        { t: "Define", d: "Predict 'at risk' (likely to score < 40 %): a classification problem; success = high recall." },
        { t: "Collect", d: "ERP/LMS data: attendance, internal marks, assignments, previous GPA, LMS logins, past results (labels)." },
        { t: "Prepare", d: "Impute missing marks, fix inconsistencies, treat outliers, one-hot encode branch/hostel, scale numbers, train/test split." },
        { t: "Explore", d: "Histograms, box plots by attendance band, scatter of attendance vs marks, correlation heatmap." },
        { t: "Model", d: "Logistic regression and a decision tree (readable rules like 'attendance < 65 % and internal < 12 → at risk')." },
        { t: "Evaluate", d: "Confusion matrix, precision, recall, F1 (not accuracy alone: at-risk students are a minority)." },
        { t: "Act", d: "Dashboard for teachers, mentoring and remedial classes; retrain every semester." },
      ]}
    />
  ),
  /* ---------------------------------------------------------------- Data Communication */
  "dc-model": () => <DcModel />,
  topology: () => <Topology />,
  devices: () => <Devices />,
  "net-areas": () => <NetAreas />,
  osi: () => <Osi />,
  tcpip: () => <TcpIp />,
  duplex: () => <DuplexModes />,
  "sync-async": () => <SyncAsync />,
  "serial-parallel": () => <SerialParallel />,
  sine: () => <SineWave />,
  "bw-5": () => <TimeFreq title="Bandwidth of a composite signal: 100–900 Hz" comps={[100, 300, 500, 700, 900].map((f) => ({ f, a: 10 }))} />,
  "time-freq": () => <TimeFreq comps={[{ f: 1, a: 4 }, { f: 3, a: 4 / 3 }, { f: 5, a: 0.8 }]} />,
  "digital-signal": () => <DigitalSignal />,
  "analog-digital": () => <AnalogDigital />,
  attenuation: () => <Attenuation />,
  impairments: () => <Impairments />,
  capacity: () => <Capacity />,
  "signal-kinds": () => <SignalKinds />,
  "system-props": () => <SystemProps />,
  fourier: () => <Fourier />,
  guided: () => <GuidedMedia />,
  microwave: () => <Microwave />,
  propagation: () => <Propagation />,
  "line-coding": () => <LineCoding />,
  "analog-mod": () => <AnalogMod />,
  "pulse-mod": () => <PulseMod />,
  "digital-mod": () => <DigitalMod />,
  fdm: () => <Fdm />,
  tdm: () => <Tdm />,
  spread: () => <Spread />,
  switching: () => <Switching />,
  "datagram-vc": () => <DatagramVc />,
  "wan-tech": () => <WanTech />,
  info: () => <InfoCurve />,
  huffman: () => <Huffman />,
  "hamming-dist": () => <HammingDist />,
  "error-parity": () => <ErrorParity />,
  crc: () => <Crc />,
  checksum: () => <Checksum />,
  hamming: () => <HammingCode />,
  "fec-codes": () => <FecCodes />,
  arq: () => <Arq />,
  hdlc: () => <Hdlc />,
  /* ---------------------------------------------------------------- Prompt Engineering */
  "pe-ai-types": () => <AiTypes />,
  "pe-gen-vs-trad": () => <GenVsTrad />,
  "pe-llm-evolution": () => (
    <FlowSteps
      vertical
      title="Evolution of language models → LLMs"
      steps={[
        { t: "Rule-based NLP (1950s–80s)", d: "Hand-written grammar rules and patterns (e.g. ELIZA). Brittle, hard to scale, poor with ambiguity." },
        { t: "Statistical NLP (1990s–2000s)", d: "Probabilities learned from text: n-gram models predict the next word from the previous n − 1 words. Better, but short memory and sparse data." },
        { t: "Word embeddings (2013–14)", d: "Word2Vec and GloVe turn words into dense vectors so similar words are close: king − man + woman ≈ queen." },
        { t: "RNN / LSTM (2014–17)", d: "Neural networks read text word by word with a hidden state (seq2seq translation). Sequential, slow to train, forget long-range context." },
        { t: "Transformer (2017)", d: "“Attention Is All You Need”: self-attention replaces recurrence. Fully parallel, captures long-range links: the foundation of every modern LLM." },
        { t: "Large pre-trained models (2018–20)", d: "BERT, GPT-2, GPT-3: pre-train on huge text with self-supervision, then fine-tune or prompt. Scale (data + parameters) unlocks few-shot learning." },
        { t: "Instruction-tuned chat models (2022–)", d: "Instruction tuning + RLHF make models follow natural-language instructions and converse (ChatGPT, Claude, Gemini, Llama-chat)." },
        { t: "Multimodal & agentic LLMs (2023–)", d: "Text + image + audio + video + code in one model; tool use, long context windows, reasoning and agents." },
      ]}
    />
  ),
  "pe-rnn-vs-tf": () => <SeqVsParallel />,
  "pe-transformer": () => <TransformerArch />,
  "pe-attention": () => <SelfAttention />,
  "pe-tokens": () => <Tokens />,
  "pe-temperature": () => <Sampling mode="temp" />,
  "pe-top-p": () => <Sampling mode="topp" />,
  "pe-temp-vs-top-p": () => <Sampling mode="both" />,
  "pe-builder": () => <PromptBuilder />,
  "pe-context": () => <Compare title="Same question, with and without context" hint="Context = background facts, audience, purpose, prior knowledge, data and constraints. It narrows the space of possible answers to the ones that fit your situation." variants={CONTEXT_VARIANTS} />,
  "pe-instr-ctx": () => <Compare title="Instruction prompt vs contextual prompt" hint="An instruction prompt is a direct command (Summarise / Classify / Translate…). A contextual prompt adds background before (or around) the task. Most real prompts combine both." variants={INSTR_CTX_VARIANTS} />,
  "pe-role": () => <Compare title="Role-based prompting: one topic, four roles" hint="“Act as a …” / “You are a …” sets the persona: tone, vocabulary, depth, format and even behaviour (explaining vs asking). The role changes how the model answers, not what it knows, so facts still need checking." variants={ROLE_VARIANTS} />,
  "pe-conversation": () => <Conversation />,
  "pe-few-shot": () => <FewShot />,
  "pe-cot": () => <Cot />,
  "pe-self-consistency": () => <SelfConsistency />,
  "pe-tot": () => <Tot />,
  "pe-chain": () => (
    <FlowSteps
      title="Prompt chaining: one big task → a chain of small prompts"
      steps={[
        { t: "Objectives", d: "Prompt 1: “List the research objectives for a study on X.” Output → input of the next prompt." },
        { t: "Outline", d: "Prompt 2: “Using these objectives, write a section outline.”" },
        { t: "Methodology", d: "Prompt 3: “Write the methodology section for this outline.”" },
        { t: "Results", d: "Prompt 4: “Write the results discussion using this data.”" },
        { t: "Review", d: "Prompt 5: “Review the full draft for gaps and contradictions.”" },
        { t: "Format check", d: "Prompt 6: “Check consistency, citations and formatting.” Each step can be checked and fixed on its own: better control, easier debugging." },
      ]}
    />
  ),
  "pe-react": () => <React_ />,
  "pe-agent": () => (
    <FlowSteps
      vertical
      title="AI agent: an LLM with tools, memory and a loop"
      steps={[
        { t: "User goal", d: "“Book the cheapest train from Guwahati to Kokrajhar for Friday and add it to my calendar.”" },
        { t: "AI model (brain)", d: "The LLM understands the goal, using the system prompt, memory of earlier steps and the available tool descriptions." },
        { t: "Planning", d: "Breaks the goal into steps: search trains → compare fares → book → add to calendar (ReAct-style thoughts)." },
        { t: "Tool selection", d: "Chooses the right tool for the step: train-search API, payment API, calendar API, web search, code runner." },
        { t: "Tool execution", d: "The application (not the model) runs the tool call with least-privilege permissions; risky actions like payment ask the human first." },
        { t: "Observation", d: "Results (train list, booking ID) come back and are added to the context / memory." },
        { t: "Evaluation", d: "The model checks: is the goal met? If not, loop back to planning with the new information." },
        { t: "Final result", d: "Reports back: “Booked train 15xxx, Friday 7:10 am, ₹215; added to your calendar.”" },
      ]}
    />
  ),
  "pe-hallucination": () => <Hallucination />,
  "pe-hallu-detect": () => <HalluDetect />,
  "pe-rag": () => (
    <FlowSteps
      title="RAG: retrieval-augmented generation (grounding the answer)"
      steps={[
        { t: "Question", d: "User asks: “What is the attendance rule for end-semester exams?”" },
        { t: "Retrieve", d: "The question is embedded and the most relevant passages are fetched from a trusted store (university handbook, PDFs) by vector search." },
        { t: "Augment prompt", d: "The passages are inserted into the prompt as context: “Answer ONLY from the context below. If it isn't there, say ‘Not available in the document.’”" },
        { t: "Generate", d: "The LLM writes the answer from the supplied text, citing the passage it used." },
        { t: "Verify", d: "Citations let the user (or an automated check) confirm each claim against the source: fewer hallucinations, up-to-date knowledge without retraining." },
      ]}
    />
  ),
  "pe-injection": () => <Injection />,
  "pe-responsible": () => <ResponsibleAi />,

  /* Design & Analysis of Algorithms */
  "daa-rec-methods": () => (
    <FlowSteps
      vertical
      title="Four methods to solve a recurrence"
      steps={[
        { t: "Substitution method", d: "Guess the form of the answer (eg. T(n) = O(n log n)) and prove it by mathematical induction, finding the constants." },
        { t: "Iterative method", d: "Unroll by repeated substitution: T(n) = T(n/2) + c = T(n/4) + 2c = … = T(n/2ᵏ) + kc; put n/2ᵏ = 1 → k = log₂n → T(n) = O(log n)." },
        { t: "Recursion tree method", d: "Draw the calls as a tree: each node holds its cost; add each level, then add the levels. Eg: 2T(n/2) + n → n per level × log₂n levels = n log n." },
        { t: "Master method", d: "For T(n) = aT(n/b) + f(n): compare f(n) with n^(log_b a). Smaller → Θ(n^(log_b a)); equal → Θ(n^(log_b a) log n); larger → Θ(f(n))." },
      ]}
    />
  ),
  "daa-knap-choice": () => <KnapChoice />,
  "daa-growth-q": () => <Growth set="q" />,
  "daa-growth": () => <Growth />,
  "daa-dij-vs-bf": () => <DijVsBf />,
  "daa-merge-two": () => <MergeTwo />,
  "daa-bin-deduce": () => <BinarySearch deduce />,
  "daa-binary": () => <BinarySearch />,
  "daa-loop-halving": () => <Loops start="halving" />,
  "daa-loops": () => <Loops />,
  "daa-merge-space": () => <MergeTree space />,
  "daa-merge": () => <MergeTree />,
  "daa-tradeoff": () => <Tradeoff />,
  "daa-notations": () => <Notations />,
  "daa-master-pyq": () => <MasterCalc only={["p1", "p2"]} />,
  "daa-master": () => <MasterCalc only={["c1", "c2", "c3", "c4", "m7", "c5"]} />,
  "daa-amortized": () => <Amortized />,
  "daa-tsp": () => <TspBrute />,
  "daa-tsp-approx": () => <TspApprox />,
  "daa-calltree": () => <CallTreeA />,
  "daa-quick-worst": () => <QuickPlayer start="worst" />,
  "daa-quick": () => <QuickPlayer />,
  "daa-bubble-mid": () => <SortPlayer algo="bubble" input={EX.bubbleMid} ms={1300} title="Bubble sort: 20, 10, 50, 40" hint="n = 4, so n − 1 = 3 passes. Swaps happen only in pass 1 (20↔10 and 50↔40); passes 2 and 3 make no swap. Total: 3 passes, 2 swaps, 6 comparisons." />,
  "daa-bubble": () => <SortPlayer algo="bubble" input={EX.bubble} hint="After every pass the largest remaining element bubbles to the end (green). Comparisons = (n−1) + (n−2) + … + 1 = n(n−1)/2 → O(n²); in place → O(1) space." />,
  "daa-selins": () => <SelIns />,
  "daa-rectree-n2": () => <RecTree k={2} />,
  "daa-rectree-n": () => <RecTree k={1} />,
  "daa-rectree-4n": () => <RecTree k={1} a={4} />,
  "daa-growth-bca": () => <Growth set="bca" />,
  "daa-loop-while": () => <Loops start="while" />,
  "daa-mcm-bca": () => <McmPlayer start="q" />,
  "daa-lcs-bca": () => <LcsPlayer start="q" />,
  "daa-mst": () => <MstPlayer />,
  "daa-optimality": () => <Optimality />,
  "daa-derive-half": () => (
    <Derive
      title="Iterative method: T(n) = T(n/2) + c, T(1) = 1"
      lines={[
        { l: "T(n) = T(n/2) + c", why: "given" },
        { l: "     = [T(n/4) + c] + c = T(n/2²) + 2c", why: "put n/2 for n" },
        { l: "     = [T(n/8) + c] + 2c = T(n/2³) + 3c", why: "put n/4 for n" },
        { l: "     = T(n/2ᵏ) + kc   …(1)", why: "after k steps" },
        { l: "n/2ᵏ = 1 ⇒ n = 2ᵏ ⇒ k = log₂n   …(2)", why: "reach T(1)" },
        { l: "T(n) = T(1) + c·log₂n = 1 + c log₂n", why: "(2) in (1)" },
        { l: "T(n) = O(log n)", why: "eg. binary search" },
      ]}
      hint="Check with n = 16: T(16) = T(8) + c = T(4) + 2c = T(2) + 3c = T(1) + 4c, and log₂16 = 4."
    />
  ),
  "daa-algo-flow": () => (
    <FlowSteps
      title="From problem to program"
      steps={[
        { t: "Problem", d: "Eg: find the largest of n numbers." },
        { t: "Algorithm", d: "A finite set of clear steps: take max = a[0]; compare with every other element; keep the larger; output max. It has input, output, definiteness, finiteness and effectiveness." },
        { t: "Pseudo code", d: "max ← a[0]; for i ← 1 to n − 1 do if a[i] > max then max ← a[i]; return max. Language-independent “false code”." },
        { t: "Program", d: "The pseudo code written in C / Java / Python: readable, reusable, easy to debug and portable." },
        { t: "Analysis", d: "Count resources: time T(n) = n − 1 comparisons = O(n), extra space S(n) = O(1)." },
      ]}
    />
  ),
  "daa-space": () => <SpaceCount />,
  "daa-linear": () => <LinearSearch />,
  "daa-derive-n1": () => (
    <Derive
      title="Iterative method: T(n) = T(n − 1) + c"
      lines={[
        { l: "T(n) = T(n − 1) + c" },
        { l: "     = T(n − 2) + 2c", why: "T(n − 1) = T(n − 2) + c" },
        { l: "     = T(n − 3) + 3c" },
        { l: "     = T(n − k) + kc   …(1)", why: "after k steps" },
        { l: "n − k = 1  ⇒  k = n − 1   …(2)", why: "reach the base case T(1) = d" },
        { l: "T(n) = T(1) + (n − 1)c = d + c(n − 1)", why: "(2) in (1)" },
        { l: "T(n) = O(n)" },
      ]}
    />
  ),
  "daa-derive-2n1": () => (
    <Derive
      title="Iterative method: T(n) = 2T(n − 1) + c"
      lines={[
        { l: "T(n) = 2T(n − 1) + c" },
        { l: "     = 2[2T(n − 2) + c] + c = 2²T(n − 2) + 3c" },
        { l: "     = 2³T(n − 3) + 7c" },
        { l: "     = 2ᵏT(n − k) + (2ᵏ − 1)c   …(1)", why: "after k steps" },
        { l: "n − k = 1  ⇒  k = n − 1   …(2)" },
        { l: "T(n) = 2ⁿ⁻¹·d + (2ⁿ⁻¹ − 1)c = (d + c)2ⁿ⁻¹ − c", why: "(2) in (1), T(1) = d" },
        { l: "T(n) = Θ(2ⁿ)" },
      ]}
    />
  ),
  "daa-derive-iter": () => (
    <Derive
      title="Iterative method on two divide-and-conquer recurrences"
      lines={[
        { l: "Ex 1:  T(n) = T(n/2) + c" },
        { l: "     = T(n/2²) + 2c = T(n/2³) + 3c" },
        { l: "     = T(n/2ᵏ) + kc   …(1)" },
        { l: "n/2ᵏ = 1 ⇒ n = 2ᵏ ⇒ k = log₂n   …(2)" },
        { l: "T(n) = T(1) + c·log₂n = O(log n)", why: "binary search" },
        { l: "Ex 2:  T(n) = 2T(n/2) + n" },
        { l: "     = 2²T(n/2²) + 2n = 2³T(n/2³) + 3n" },
        { l: "     = 2ᵏT(n/2ᵏ) + kn", why: "2ᵏ = n, k = log₂n" },
        { l: "T(n) = n·T(1) + n·log₂n = O(n log n)", why: "merge sort" },
      ]}
    />
  ),
  "daa-callstack": () => <CallStack />,
  "daa-radix": () => <RadixSort />,
  "daa-fib": () => <FibDp />,
  "daa-fib-table": () => <FibDp start="table" />,
  "daa-greedy-parts": () => (
    <FlowSteps
      title="Greedy components on the fractional knapsack"
      steps={[
        { t: "Candidate set", d: "All items I1 … I5 with their weights and profits." },
        { t: "Selection function", d: "Pick the remaining item with the highest profit/weight ratio." },
        { t: "Feasibility function", d: "Does it fit in the remaining capacity? If not, take only the fraction that fits." },
        { t: "Objective function", d: "Maximise the total profit in the bag." },
        { t: "Solution function", d: "Stop when the bag is full (capacity 0) or no items are left." },
      ]}
    />
  ),
  "daa-traversal": () => <Traversal />,
  "daa-pnp": () => <PnpVenn />,
  "daa-bt-bb": () => <BtVsBb />,
  "daa-strassen": () => <Strassen />,
  "daa-techniques": () => (
    <FlowSteps
      vertical
      title="Algorithm design techniques"
      steps={[
        { t: "Brute force", d: "Try all options. Linear search, bubble / selection / insertion sort. Simple, often slow." },
        { t: "Divide & conquer", d: "Divide → conquer (recursively) → combine. Binary search, merge sort, quick sort, Strassen." },
        { t: "Dynamic programming", d: "D&C + a table for overlapping sub-problems. Fibonacci, MCM, LCS, 0/1 knapsack, Floyd-Warshall." },
        { t: "Greedy", d: "Best local choice each step. Fractional knapsack, Huffman, job sequencing, Dijkstra." },
        { t: "Backtracking", d: "Build step by step, undo dead ends. N-queens, DFS." },
        { t: "Branch & bound", d: "Bound each node of the state-space tree, expand the least cost. Job assignment." },
        { t: "Randomized", d: "Random choices inside the algorithm. Randomized quick sort." },
      ]}
    />
  ),
  "daa-bucket": () => <BucketSort />,
  "daa-mcm": () => <McmPlayer />,
  "daa-lcs": () => <LcsPlayer />,
  "daa-ks01": () => <KnapsackPlayer />,
  "daa-frac": () => <FracKnapsack />,
  "daa-huffman": () => <HuffmanTree />,
  "daa-jobseq": () => <JobSeqPlayer />,
  "daa-queens": () => <NQueens />,
  "daa-dijkstra": () => <DijkstraPlayer />,
  "daa-bellman": () => <BellmanPlayer />,
  "daa-floyd": () => <FloydPlayer />,
  "daa-assign": () => <JobAssign />,
};

export const hasVisual = (id: string) => id in VISUALS;

/** An answer's diagram or animation, by id. */
export function Visual({ id }: { id: string }) {
  const v = VISUALS[id];
  return v ? <>{v()}</> : null;
}
