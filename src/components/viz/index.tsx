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
};

export const hasVisual = (id: string) => id in VISUALS;

/** An answer's diagram or animation, by id. */
export function Visual({ id }: { id: string }) {
  const v = VISUALS[id];
  return v ? <>{v()}</> : null;
}
