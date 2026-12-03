"use client";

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
};

export const hasVisual = (id: string) => id in VISUALS;

/** An answer's diagram or animation, by id. */
export function Visual({ id }: { id: string }) {
  const v = VISUALS[id];
  return v ? <>{v()}</> : null;
}
