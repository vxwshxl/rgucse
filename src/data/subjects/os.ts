// Operating Systems (CSE022C501): every question of the teacher's question bank (tagged with its number),
// plus short definitions for Q1. 2-mark answers: definition + 2 points. 5-mark answers: definition, headed
// points, a table or diagram, a closing line. `visual` adds an interactive diagram or animation.
import type { Answer, Question, SubjectContent, Topic } from "../types";

const topics: Topic[] = [
  { id: "basics", title: "OS Basics & Evolution", hue: "purple", blurb: "Definition, functions, evolution, organisation, services" },
  { id: "syscalls", title: "System Calls, Booting & Interrupts", hue: "blue", blurb: "System-call types, boot sequence, interrupt handling" },
  { id: "process", title: "Processes & Threads", hue: "green", blurb: "Five-state model, PCB, threads, context switch" },
  { id: "scheduling", title: "CPU Scheduling", hue: "orange", blurb: "FCFS, SJF, RR, pre-emptive, criteria" },
  { id: "sync", title: "Process Synchronisation", hue: "pink", blurb: "Critical section, semaphores, race, producer–consumer" },
  { id: "deadlock", title: "Deadlocks", hue: "red", blurb: "Conditions, Banker's algorithm, prevention vs avoidance" },
  { id: "memory", title: "Memory Management", hue: "teal", blurb: "Hierarchy, cache, fits, partitioning, fragmentation" },
  { id: "paging", title: "Paging & TLB", hue: "blue", blurb: "Address translation, TLB, paging vs segmentation" },
  { id: "vm", title: "Virtual Memory & Page Replacement", hue: "purple", blurb: "Demand paging, page faults, FIFO/LRU/OPT, thrashing" },
  { id: "files", title: "File Systems", hue: "green", blurb: "Attributes, access, directories, allocation, free space" },
  { id: "disk", title: "Disk Scheduling, RAID & I/O", hue: "orange", blurb: "FCFS/SSTF/SCAN/C-SCAN, RAID, buffering, formatting" },
];

const S = (id: string, topic: string, q: string, a: Answer, bank?: number): Question => ({ id, topic, marks: 2, q, a, bank });
const L = (bank: number, topic: string, q: string, a: Answer): Question => ({ id: `qb${bank}`, topic, marks: 5, q, a, bank });

const OS_DEF = "An operating system is a program that acts as an **intermediary between the user and the computer hardware**: it manages all hardware resources and provides an environment in which programs can execute **conveniently and efficiently**.";
const CS_DEF = "A **critical section** is the part of a program in which a process **accesses shared data** (variables, tables, files); when one process is executing in its critical section, no other process may execute in its critical section.";
const THREAD_DEF = "A thread is a **basic unit of CPU utilisation** (a lightweight process) made of a thread ID, program counter, register set and stack; it **shares code, data and open files** with the other threads of the same process.";
const DEADLOCK_DEF = "A deadlock is a situation in which **a set of processes are blocked forever because each holds a resource and waits for a resource held by another process** in the set.";
const RAID_DEF = "**RAID (Redundant Array of Independent Disks)** combines **several physical disks into one logical unit** to improve **performance** (by striping) and/or **reliability** (by redundancy: mirroring or parity).";
const DISK_DEF = "Disk scheduling decides **the order in which pending disk I/O requests are served**, so as to minimise **seek time** (total head movement) and improve throughput.";
const DISK_EG = "Example: cylinders 0–199; request queue **98, 183, 37, 122, 14, 124, 65, 67**; head initially at **53**.";

const questions: Question[] = [
  /* ================================================================ OS BASICS */
  S("basics-2a", "basics", "Define an operating system.", {
    def: OS_DEF,
    by: "Silberschatz, Galvin & Gagne",
    list: ["It is a **resource manager** (CPU, memory, files, I/O) and a **control program** (prevents errors and misuse).", "Examples: Windows, Linux, macOS, Android."],
  }),
  S("basics-2b", "basics", "What is multiprogramming?", {
    def: "Multiprogramming is keeping **several jobs in main memory at the same time** so that when one job waits for I/O, the CPU switches to another, and the CPU is never idle.",
    list: ["Goal: **maximise CPU utilisation**.", "Needs job scheduling, CPU scheduling, and memory management with protection."],
  }),
  S("basics-2c", "basics", "What is a time-sharing (multitasking) system?", {
    def: "Time sharing is an extension of multiprogramming in which the CPU switches between users' jobs so often (time slices of a few milliseconds) that **each user can interact with their program while it runs**.",
    list: ["Goal: **minimise response time**.", "Uses CPU scheduling and virtual memory; examples: UNIX, Linux."],
  }),
  L(18, "basics", "Define an operating system and explain its objectives and major functions.", {
    def: OS_DEF,
    by: "Silberschatz, Galvin & Gagne",
    intro: "**Objectives:** *Convenience* (easy to use), *Efficiency* (best use of resources) and *Ability to evolve* (new features without disturbing service). To meet them, the OS performs these functions:",
    visual: "os-layers",
    points: [
      ["Process management", "Creates and deletes processes, schedules them on the CPU, suspends and resumes them, and provides synchronisation, communication and deadlock handling."],
      ["Memory management", "Keeps track of which parts of memory are in use and by whom, allocates and frees memory, and decides which processes to load (virtual memory)."],
      ["File management", "Creates and deletes files and directories, maps files onto secondary storage, and controls access and backup."],
      ["Device (I/O) management", "Controls devices through device drivers, buffering, caching and spooling, hiding hardware details from users."],
      ["Secondary-storage management", "Manages free space, allocates storage and schedules disk requests."],
      ["Protection & security", "Controls the access of users and processes to resources; defends against attacks (passwords, permissions)."],
      ["User interface", "Provides a command-line interface, a graphical interface or a batch interface."],
      ["Accounting & error detection", "Records resource usage, detects errors in the CPU, memory and devices, and takes corrective action."],
    ],
    end: "The OS is both a **resource manager** and a **control program** that makes the computer convenient and efficient to use.",
  }),
  L(6, "basics", "Illustrate the evolution of operating systems.", {
    def: "The evolution of operating systems is their gradual development from **no OS at all (serial processing)** to today's **multitasking, distributed, mobile and cloud** systems. Each stage was designed to use the CPU better and to serve users better.",
    visual: "evolution",
    points: [
      ["Serial processing (1940s–50s)", "No OS; programmers worked directly on the hardware with switches and punched cards; machine time was booked on a sign-up sheet, and set-up wasted a lot of time."],
      ["Simple batch systems (1950s)", "A resident monitor ran jobs one after another; an operator batched similar jobs and job control language (JCL) described each job. There was no interaction, and the CPU stayed idle during I/O."],
      ["Multiprogrammed batch (1960s)", "Several jobs are kept in memory, and the CPU switches to another job when one waits for I/O. This gives much better CPU utilisation but needs memory management and scheduling."],
      ["Time-sharing systems (1960s–70s)", "CPU time is divided into slices shared by many interactive users, giving quick response (CTSS, MULTICS, UNIX)."],
      ["Personal-computer OS (1980s)", "Single-user, easy to use, with a graphical interface: MS-DOS, Windows, Mac OS."],
      ["Network & distributed OS (1990s)", "Resources are shared across networked computers, giving load sharing, speed-up and reliability."],
      ["Real-time, mobile & cloud (2000s–)", "RTOSs meet strict deadlines in embedded devices; Android and iOS run on phones; virtualisation and cloud OSs run data centres."],
    ],
    end: "Each generation removed a bottleneck of the previous one: first the idle CPU, then the waiting user, then the single machine.",
  }),
  L(19, "basics", "Explain the basic organisation of a computer system with a neat diagram.", {
    def: "A modern computer system consists of **one or more CPUs and a number of device controllers connected through a common system bus** that gives access to shared main memory.",
    visual: "organisation",
    points: [
      ["CPU", "Executes instructions; contains the ALU, the control unit and registers, and fetches instructions and data from memory."],
      ["Main memory (RAM)", "The only large storage the CPU can access directly; holds running programs and their data; volatile."],
      ["System bus", "The common path (address, data and control lines) connecting the CPU, memory and controllers; a memory controller synchronises access."],
      ["Device controllers", "Each is in charge of one type of device (disk, USB, graphics) and has a local buffer and registers. The OS talks to it through a **device driver**."],
      ["Interrupts", "A controller tells the CPU it has finished an operation by raising an interrupt; the CPU jumps to the service routine through the interrupt vector."],
      ["DMA (Direct Memory Access)", "For bulk data, the controller transfers a whole block between its buffer and memory without the CPU, raising only one interrupt per block."],
      ["Storage hierarchy", "Registers → cache → main memory → secondary storage (disk/SSD), from fastest to largest."],
      ["Bootstrap program", "Stored in ROM/firmware; it initialises the system at power-on and loads the kernel."],
    ],
    end: "The CPU and the devices work concurrently and compete for memory cycles; the OS coordinates them through interrupts and drivers.",
  }),
  L(42, "basics", "Explain any four services provided by an operating system.", {
    def: "OS services are the **functions an operating system provides to programs and users**. Some make program development and execution convenient for the user; others keep the system itself running efficiently.",
    intro: "The main services (write any four in detail):",
    points: [
      ["User interface", "A command-line interface (shell), a graphical interface (windows, icons, mouse), a touch screen or a batch interface."],
      ["Program execution", "The OS loads a program into memory, runs it, and ends it normally or abnormally (reporting the error)."],
      ["I/O operations", "Users cannot control devices directly, so the OS performs I/O for running programs (read a file, print)."],
      ["File-system manipulation", "Create, delete, read, write and search files and directories; list file information; manage permissions."],
      ["Communication", "Exchange of information between processes on the same or different computers, through **shared memory** or **message passing**."],
      ["Error detection", "Detects and handles errors in the CPU, memory, I/O devices (parity error, printer out of paper) and user programs."],
      ["Resource allocation", "Allocates CPU cycles, memory, files and devices among many users and jobs (through schedulers)."],
      ["Accounting, protection & security", "Records who uses how much of each resource; controls access; authenticates users with passwords."],
    ],
    end: "The first six services help the user; resource allocation and accounting/protection keep the system efficient and secure.",
  }),
  L(35, "basics", "Differentiate between multiprogramming and multiprocessing operating systems.", {
    def: "**Multiprogramming** keeps several programs in memory and runs them **one at a time on a single CPU**, switching when one waits. **Multiprocessing** uses **two or more CPUs** that share memory and devices to run several processes **truly in parallel**.",
    visual: "multiprog",
    table: {
      head: ["Basis", "Multiprogramming", "Multiprocessing"],
      rows: [
        ["Number of CPUs", "One", "Two or more"],
        ["Execution", "Concurrent (interleaved)", "Parallel (simultaneous)"],
        ["Main aim", "Maximise CPU utilisation (CPU never idle)", "Increase throughput and speed"],
        ["Switching", "Context switch whenever a job waits for I/O", "Each CPU runs its own process; less switching"],
        ["Reliability", "If the CPU fails, everything stops", "Graceful degradation: the other CPUs continue"],
        ["Cost & complexity", "Cheaper and simpler", "Costlier; complex OS (symmetric / asymmetric)"],
        ["Example", "Early batch systems, single-core PCs", "Multi-core PCs, servers"],
      ],
    },
    end: "Modern systems combine both: multiprogramming on each core of a multiprocessor.",
  }),

  /* ================================================================ SYSTEM CALLS, BOOT, INTERRUPTS */
  S("syscalls-2a", "syscalls", "What is a system call?", {
    def: "A system call is the **programming interface to the services of the operating system**: a request by a user program asking the kernel to perform a privileged operation on its behalf.",
    list: ["It causes a **trap** from user mode to kernel mode.", "Examples: fork(), open(), read(), write(), exit()."],
  }),
  S("syscalls-2b", "syscalls", "What is an interrupt? Differentiate between hardware and software interrupts.", {
    def: "An interrupt is a **signal to the CPU that an event needs immediate attention**; the CPU suspends its current work, runs an interrupt service routine and then resumes.",
    list: ["**Hardware interrupt**: raised by a device (keyboard, disk, timer) on the interrupt line.", "**Software interrupt (trap)**: raised by a program, either because of an error (divide by zero) or to make a system call."],
  }),
  S("syscalls-2c", "syscalls", "What is a bootstrap program?", {
    def: "The bootstrap program is the **first program that runs when the computer is powered on or rebooted**. Stored in ROM/EEPROM (firmware), it initialises the system and **loads the OS kernel into memory**.",
    list: ["It runs the POST, finds the boot device and loads the boot loader.", "**Booting** is the whole process of starting the computer by loading the kernel."],
  }),
  L(7, "syscalls", "Define a system call and explain its four major categories with suitable examples.", {
    def: "A system call is the **programming interface to the services of the operating system**: a request by a user program asking the kernel to perform a privileged operation on its behalf.",
    by: "Silberschatz, Galvin & Gagne",
    intro: "Programs usually reach system calls through an **API** (the C library, Win32). The call's number indexes the kernel's **system-call table**. Parameters are passed in registers, in a memory block whose address is in a register, or on the stack.",
    visual: "syscall",
    table: {
      head: ["Category", "What it does", "Examples (UNIX)"],
      rows: [
        ["1. Process control", "Create, load, execute, end, abort a process; wait for it; allocate memory", "fork(), exec(), exit(), wait()"],
        ["2. File management", "Create, delete, open, close, read, write files; get/set attributes", "open(), read(), write(), close()"],
        ["3. Device management", "Request and release a device; read, write; attach or detach", "ioctl(), read(), write()"],
        ["4. Information maintenance", "Get/set time, date and system data; get process attributes", "getpid(), alarm(), sleep()"],
        ["(Also) Communication & protection", "Create connections, send/receive messages, shared memory; set permissions", "pipe(), shmget(), chmod()"],
      ],
    },
    end: "System calls are the only door from a user program into the kernel, which keeps the hardware protected.",
  }),
  L(8, "syscalls", "Explain the booting process of an operating system.", {
    def: "Booting is the **process of starting a computer by loading the operating-system kernel into main memory** and handing control to it, beginning at power-on (cold boot) or restart (warm boot).",
    visual: "boot",
    points: [
      ["Power on", "The CPU starts executing at a fixed address in ROM, where the firmware lives."],
      ["BIOS/UEFI and POST", "The Power-On Self-Test checks the CPU, RAM, keyboard and disks; errors are reported by beeps or messages."],
      ["Find the boot device", "The firmware follows the boot order (SSD, USB, network) and reads the boot block: the MBR (sector 0, 512 bytes) or the EFI system partition."],
      ["Boot loader", "A small program (GRUB, Windows Boot Manager) that can offer a menu of several OSs, then loads the chosen kernel."],
      ["Kernel loading & initialisation", "The kernel (and initial RAM disk) is loaded into RAM; it initialises memory management, interrupts and drivers, then mounts the root file system."],
      ["Start system processes", "init/systemd (Linux) or smss/wininit (Windows) starts the background services (daemons)."],
      ["Login", "A login screen or shell appears and the system is ready for use."],
    ],
    end: "A cold boot starts from power-off; a warm boot (restart) skips the power-on step. Both end with the kernel in control.",
  }),
  L(46, "syscalls", "Explain the role of interrupts in the operation of an operating system.", {
    def: "An interrupt is a **signal from hardware or software that makes the CPU stop its current work, save its state and run an interrupt service routine (ISR)**; afterwards the interrupted work resumes. Modern operating systems are **interrupt-driven**.",
    visual: "interrupt",
    points: [
      ["Efficient I/O", "The CPU does not have to keep polling devices; the controller interrupts when the I/O is done, so the CPU does useful work in the meantime."],
      ["Types", "**Hardware** interrupts (devices, timer), **software** interrupts/traps (system calls) and **exceptions** (divide by zero, invalid memory access)."],
      ["Interrupt vector", "A table of ISR addresses indexed by interrupt number gives fast dispatch to the right handler."],
      ["Saving state", "The PC and registers are saved before the ISR and restored after it, so the interrupted program never notices."],
      ["Timer & CPU scheduling", "The timer interrupt lets the OS take back control and pre-empt a process: this is the basis of time sharing."],
      ["System calls", "A user program requests an OS service through a trap, which switches the CPU from user mode to kernel mode."],
      ["Protection", "Illegal operations cause traps, so the OS can stop faulty or malicious programs."],
      ["Priorities & masking", "Maskable interrupts can be disabled during critical work; non-maskable ones (e.g. hardware failure) cannot. Higher-priority interrupts can pre-empt lower ones."],
    ],
    end: "Interrupts let the OS respond to events at once while keeping the CPU busy; without them there would be no multitasking.",
  }),

  /* ================================================================ PROCESSES & THREADS */
  S("process-2a", "process", "What is a process? What is a PCB?", {
    def: "A process is a **program in execution**: an active entity with a program counter, registers, stack, data section and heap. The **Process Control Block (PCB)** is the data structure in which the OS stores everything about a process.",
    list: ["The PCB holds the process state, PID, program counter, CPU registers, scheduling information, memory-management information, accounting information and I/O status.", "A program is **passive** (a file on disk); a process is **active**."],
  }),
  S("process-2b", "process", "Define a thread.", {
    def: THREAD_DEF,
    list: ["Kinds: **user-level** threads and **kernel-level** threads.", "Example: a browser runs one thread per tab or download."],
  }),
  L(21, "process", "Draw a five-state process-state diagram and explain the role of each state.", {
    def: "As a process executes it changes its **state**, which is defined by its current activity. The five-state model has **New, Ready, Running, Waiting (Blocked) and Terminated**.",
    visual: "process-states",
    points: [
      ["New", "The process is being created: its PCB is allocated, but it has not yet been admitted to the ready queue (the OS may limit how many processes there are)."],
      ["Ready", "Loaded in main memory with every resource except the CPU; waits in the **ready queue** for the scheduler."],
      ["Running", "Its instructions are being executed on the CPU; only one process can run on each CPU at a time."],
      ["Waiting / Blocked", "Waiting for an event (I/O completion, a signal); it cannot run even if the CPU is free."],
      ["Terminated / Exit", "It has finished or been killed; the OS releases its resources and removes its PCB."],
      ["Transitions", "New → Ready (admitted); Ready → Running (scheduler dispatch); Running → Ready (interrupt / time-slice over); Running → Waiting (I/O or event wait); Waiting → Ready (I/O or event done); Running → Terminated (exit)."],
    ],
    end: "The states keep the CPU busy: a waiting process gives up the CPU and a ready one takes it.",
  }),
  L(9, "process", "Define a thread and explain the advantages of multithreading.", {
    def: THREAD_DEF,
    intro: "**Multithreading** means a process has several threads of control, each doing a separate task at the same time. Example: a word processor with one thread for the display, one for keystrokes and one for the spell-checker.",
    visual: "threads",
    points: [
      ["Responsiveness", "The application keeps responding even if one thread is blocked or doing a long operation (UI thread plus worker threads)."],
      ["Resource sharing", "Threads share the memory and resources of their process by default; no special IPC is needed."],
      ["Economy", "Creating and switching threads is much cheaper than creating and switching processes, because no new address space is needed."],
      ["Scalability", "On a multi-core CPU, threads of one process run truly in parallel on different cores."],
      ["Better utilisation", "While one thread waits for I/O, another thread of the same process uses the CPU."],
      ["Simpler design for servers", "A server can serve each client with its own thread instead of a new process."],
    ],
    end: "Multithreading gives concurrency at a fraction of the cost of multiple processes, but shared data must be synchronised.",
  }),
  L(37, "process", "Differentiate between a process and a thread.", {
    def: "A **process** is a program in execution with its own address space and resources; a **thread** is a lightweight unit of execution **inside a process** that shares that process's address space and resources.",
    table: {
      head: ["Basis", "Process", "Thread"],
      rows: [
        ["Meaning", "A program in execution", "A lightweight unit of execution within a process"],
        ["Memory", "Own separate address space", "Shares the address space of its process"],
        ["Resources", "Own code, data and files", "Shares code, data and files; has its own stack and registers"],
        ["Creation & switching", "Heavy: takes more time", "Light: fast"],
        ["Communication", "Needs IPC (pipes, messages, shared memory)", "Directly through shared variables"],
        ["Isolation", "A crash in one process does not affect others", "One faulty thread can crash the whole process"],
        ["Control block", "PCB", "TCB (thread control block)"],
        ["Example", "Chrome and Word running separately", "Tabs, downloader and renderer inside one browser"],
      ],
    },
    end: "A process is the unit of **resource ownership**; a thread is the unit of **scheduling (execution)**.",
  }),
  L(36, "process", "What is context switching? Explain its importance in process execution.", {
    def: "Context switching is **saving the state (context) of the running process in its PCB and loading the saved state of the next process**, so that the CPU can switch from one process to another.",
    visual: "context-switch",
    points: [
      ["What the context is", "The contents of the PCB: program counter, CPU registers, process state and memory-management information."],
      ["When it happens", "On a timer interrupt (time slice over), an I/O request or system call, the arrival of a higher-priority process, or when a process ends."],
      ["Steps", "Save P0's context in PCB0 → set its state to ready/waiting and move the PCB to that queue → the scheduler selects the next process → load PCB1 → resume P1."],
      ["Importance: multitasking", "Lets many processes share one CPU, giving the illusion that they run in parallel (time sharing)."],
      ["Importance: CPU utilisation", "When a process waits for I/O, the CPU is given to another process instead of sitting idle."],
      ["Importance: responsiveness", "Allows pre-emptive scheduling, so interactive and high-priority tasks get the CPU quickly."],
      ["Overhead", "Switch time is pure overhead (no useful work). It depends on memory speed and the number of registers; hardware support (several register sets) reduces it, and thread switches are cheaper."],
    ],
    end: "Context switching is what makes multiprogramming possible, but it must be fast because it is overhead.",
  }),

  /* ================================================================ CPU SCHEDULING */
  S("scheduling-2a", "scheduling", "Define turnaround time, waiting time and response time.", {
    def: "**Turnaround time** = completion time − arrival time (the total time a process spends in the system). **Waiting time** = turnaround time − burst time (the time spent in the ready queue).",
    list: ["**Response time** = time of first run − arrival time (the time until the process first gets the CPU).", "A good scheduler minimises all three while maximising CPU utilisation and throughput."],
  }),
  S("scheduling-2b", "scheduling", "What is starvation? How does aging solve it?", {
    def: "**Starvation** (indefinite blocking) is when a ready process **waits indefinitely** because other processes (shorter or higher-priority) keep getting the CPU.",
    list: ["It happens in **priority** and **SJF** scheduling.", "**Aging** gradually raises the priority of processes that have waited a long time (e.g. +1 every 15 min), so they eventually run."],
  }),
  S("scheduling-2c", "scheduling", "What is a time quantum? What happens if it is too large or too small?", {
    def: "A **time quantum (time slice)** is the small, fixed unit of CPU time (typically 10–100 ms) that Round Robin scheduling gives each process before pre-empting it.",
    list: ["Too large → Round Robin behaves like **FCFS**.", "Too small → too many **context switches** (overhead). Rule of thumb: about 80% of CPU bursts should be shorter than the quantum."],
  }),
  L(10, "scheduling", "Explain the FCFS, Shortest Job First (SJF) and Round Robin scheduling algorithms with suitable examples.", {
    def: "CPU scheduling selects **which process in the ready queue gets the CPU next**. FCFS serves processes in arrival order, SJF picks the shortest next CPU burst, and Round Robin gives each process a fixed time quantum in turn.",
    intro: "**Example:** P1 = 6, P2 = 8, P3 = 7, P4 = 3 ms, all arriving at time 0. Quantum = 4 ms for RR. (Play each algorithm below.)",
    visual: "cpu-sched",
    points: [
      ["FCFS (First-Come, First-Served)", "Non-pre-emptive; FIFO ready queue. Gantt: P1 0–6, P2 6–14, P3 14–21, P4 21–24. Waiting times 0, 6, 14, 21 → **average 10.25 ms**. Simple, but suffers the **convoy effect** (short jobs stuck behind a long one)."],
      ["SJF (Shortest Job First)", "Runs the job with the smallest burst first: P4 0–3, P1 3–9, P3 9–16, P2 16–24. Waiting times P1 = 3, P2 = 16, P3 = 9, P4 = 0 → **average 7 ms**. Gives the **minimum** average waiting time, but burst lengths must be predicted and long jobs may **starve**. Its pre-emptive form is SRTF."],
      ["Round Robin (q = 4)", "Pre-emptive; each process runs for at most 4 ms, then goes to the back of the queue: P1 0–4, P2 4–8, P3 8–12, P4 12–15, P1 15–17, P2 17–21, P3 21–24. Waiting times 11, 13, 17, 12 → **average 13.25 ms**. Fair, with good response time for time sharing; performance depends on the quantum."],
    ],
    table: {
      head: ["Algorithm", "Pre-emptive?", "Avg waiting (example)", "Avg turnaround", "Best for"],
      rows: [
        ["FCFS", "No", "10.25 ms", "16.25 ms", "Simple batch systems"],
        ["SJF", "No (SRTF is)", "7 ms (minimum)", "13 ms", "Batch jobs with known bursts"],
        ["Round Robin", "Yes", "13.25 ms", "19.25 ms", "Time-sharing, interactive"],
      ],
    },
    end: "SJF gives the lowest average waiting time, Round Robin the best response time, and FCFS is the simplest.",
  }),
  L(30, "scheduling", "Explain CPU scheduling with a suitable example.", {
    def: "CPU scheduling is the **basis of multiprogrammed operating systems**: the short-term scheduler selects a process from the ready queue and the dispatcher gives it the CPU, so that the CPU is never idle.",
    intro: "Processes alternate between **CPU bursts** and **I/O bursts**; whenever the CPU becomes idle, the OS must choose the next process.",
    visual: "cpu-sched",
    points: [
      ["Schedulers", "**Long-term** (job scheduler: which jobs enter memory), **short-term** (CPU scheduler: which ready process runs next, every few ms), **medium-term** (swaps processes out and in)."],
      ["Dispatcher", "Gives control of the CPU to the selected process: context switch, switch to user mode, jump to the right instruction. The time it takes is the **dispatch latency**."],
      ["When scheduling happens", "When a process (1) goes from running to waiting, (2) from running to ready, (3) from waiting to ready, or (4) terminates. Only 1 and 4 → **non-pre-emptive**; otherwise **pre-emptive**."],
      ["Criteria", "Maximise CPU utilisation and throughput; minimise turnaround, waiting and response time."],
      ["Example (FCFS)", "P1 = 24, P2 = 3, P3 = 3 ms arrive in that order: Gantt P1 0–24, P2 24–27, P3 27–30; waiting times 0, 24, 27 → **average 17 ms**. In the order P2, P3, P1 the average is (6 + 0 + 3) ÷ 3 = **3 ms**. The choice of algorithm matters a lot."],
      ["Algorithms", "FCFS, SJF/SRTF, Priority, Round Robin, Multilevel queue, Multilevel feedback queue."],
    ],
    end: "Good CPU scheduling keeps the CPU busy and gives every process a fair, quick turn.",
  }),
  L(33, "scheduling", "Differentiate between preemptive and non-preemptive CPU scheduling.", {
    def: "In **non-pre-emptive** scheduling, a process that gets the CPU keeps it **until it terminates or blocks** for I/O. In **pre-emptive** scheduling, the OS can **take the CPU away** from a running process, e.g. when a higher-priority process arrives or its time slice ends.",
    intro: "**Example:** P1 (arrives at 0, burst 8), P2 (1, 4), P3 (2, 9), P4 (3, 5). Non-pre-emptive SJF gives an average waiting time of **7.75 ms**; pre-emptive SJF (SRTF) gives **6.5 ms**.",
    visual: "preemptive",
    table: {
      head: ["Basis", "Pre-emptive", "Non-pre-emptive"],
      rows: [
        ["CPU taken away?", "Yes: by an interrupt, time-out or higher priority", "No: the process releases it itself"],
        ["When scheduling occurs", "Also on running → ready and waiting → ready", "Only on termination or running → waiting"],
        ["Response time", "Better: suits interactive and real-time systems", "Poorer: a long job holds up the others"],
        ["Overhead", "More context switches", "Less overhead"],
        ["Starvation", "Low-priority processes may starve", "Short jobs wait behind long ones (convoy effect)"],
        ["Shared data", "Needs synchronisation (race conditions possible)", "Simpler"],
        ["Examples", "Round Robin, SRTF, pre-emptive priority", "FCFS, SJF, non-pre-emptive priority"],
      ],
    },
    end: "Pre-emption improves responsiveness at the cost of extra overhead and synchronisation.",
  }),
  L(47, "scheduling", "State and explain the main criteria used to evaluate CPU-scheduling algorithms.", {
    def: "Scheduling criteria are the **measures used to compare CPU-scheduling algorithms**: we want to **maximise** CPU utilisation and throughput and **minimise** turnaround, waiting and response time.",
    points: [
      ["CPU utilisation", "Keep the CPU as busy as possible: 40% (light load) to 90% (heavy load) in real systems. **Maximise.**"],
      ["Throughput", "Number of processes completed per unit time (e.g. 10 per second). **Maximise.**"],
      ["Turnaround time", "Time from submission to completion = completion time − arrival time; includes waiting, executing and doing I/O. **Minimise.**"],
      ["Waiting time", "Total time spent waiting in the ready queue = turnaround time − burst time. It is the only time the algorithm directly affects. **Minimise.**"],
      ["Response time", "Time from submission until the first response = first run − arrival time. Most important for interactive systems. **Minimise.**"],
      ["Fairness", "Every process gets a fair share of the CPU and none starves."],
    ],
    table: {
      head: ["Criterion", "Formula", "Goal"],
      rows: [
        ["CPU utilisation", "busy time ÷ total time", "Maximum"],
        ["Throughput", "processes completed ÷ time", "Maximum"],
        ["Turnaround time", "CT − AT", "Minimum"],
        ["Waiting time", "TAT − BT", "Minimum"],
        ["Response time", "first run − AT", "Minimum"],
      ],
    },
    end: "Usually the averages are optimised; for interactive systems, the variance of response time is minimised too.",
  }),

  /* ================================================================ SYNCHRONISATION */
  S(
    "qb2",
    "sync",
    "Define a critical section and state the basic requirements for a correct solution to the critical-section problem.",
    {
      def: CS_DEF,
      visual: "cs-structure",
      short: "A **critical section** is the part of a process's code that **accesses shared data**, so only one process may run it at a time. A correct solution needs: **1. Mutual exclusion**, one process inside; **2. Progress**, entry is never postponed forever; **3. Bounded waiting**, no endless waiting.",
      list: [
        "**Mutual exclusion**: only one process at a time in its critical section.",
        "**Progress**: if no process is inside, only those wanting to enter take part in choosing who goes next, and the choice cannot be postponed forever.",
        "**Bounded waiting**: there is a limit on how many times others may enter after a process has asked to enter.",
      ],
    },
    2,
  ),
  S("sync-2a", "sync", "What is a semaphore?", {
    def: "A semaphore S is an **integer variable** that, apart from initialisation, is accessed only through two **atomic** operations, **wait() (P)** and **signal() (V)**. It is used to solve the critical-section and other synchronisation problems.",
    by: "E. W. Dijkstra",
    list: ["wait(S): while S ≤ 0 do nothing; S−−.   signal(S): S++.", "Types: **binary** (0 or 1, a mutex lock) and **counting** (any value, for a resource with several instances)."],
  }),
  S("sync-2b", "sync", "What is busy waiting (a spinlock)?", {
    def: "Busy waiting is when a process waiting to enter its critical section **keeps looping and checking a condition**, wasting CPU cycles. A lock that waits this way is called a **spinlock**.",
    list: ["It wastes CPU time on a single processor.", "It is avoided by **blocking** the process in a waiting queue (wakeup() on signal); spinlocks are useful only on multiprocessors when waits are very short."],
  }),
  L(22, "sync", "What is a critical section? Explain the role of semaphores in process synchronisation.", {
    def: CS_DEF,
    intro: "A **semaphore** S (Dijkstra) is an integer accessed only through the atomic operations **wait(S)**: *while (S ≤ 0); S−−;* and **signal(S)**: *S++;*",
    visual: "semaphore",
    points: [
      ["Mutual exclusion", "A binary semaphore mutex = 1; each process does wait(mutex); critical section; signal(mutex). Only one process can be inside at a time."],
      ["Ordering (synchronisation)", "With S = 0: P1 runs statement S1 then signal(S); P2 runs wait(S) then S2. So S2 always runs after S1."],
      ["Counting resources", "A counting semaphore starts at the number of instances (e.g. 3 printers); wait() takes one, signal() returns it."],
      ["No busy waiting", "In the block/wakeup version, if S < 0 the process is put in the semaphore's waiting queue and sleeps; signal() wakes one waiting process."],
      ["Classic problems", "Producer–consumer (bounded buffer), readers–writers and dining philosophers are all solved with semaphores."],
      ["Careful use needed", "Wrong order of wait/signal causes deadlock (two processes taking two semaphores in opposite order) or starvation."],
    ],
    end: "Semaphores give a simple, general tool for mutual exclusion and for ordering processes.",
  }),
  L(34, "sync", "What is a race condition? Explain with a suitable example.", {
    def: "A race condition is a situation in which **several processes access and change the same shared data concurrently**, and the **result depends on the order** in which the accesses happen.",
    visual: "race",
    points: [
      ["Example", "Two threads both execute counter++ with counter = 5. In machine code counter++ is: R = counter; R = R + 1; counter = R."],
      ["Bad interleaving", "T1 loads 5 and adds 1 (R1 = 6) → context switch → T2 loads 5, adds 1, stores 6 → T1 stores 6. Final value **6 instead of 7**: one update is lost."],
      ["Cause", "Non-atomic operations on shared data, with pre-emption possible at any instruction."],
      ["Real cases", "Two withdrawals from the same bank balance; two processes appending to the same file; the kernel's list of open files."],
      ["Prevention", "Make the critical section mutually exclusive: mutex locks, semaphores, monitors, atomic instructions (test-and-set, compare-and-swap), or disabling interrupts on a uniprocessor."],
    ],
    end: "Race conditions are timing bugs that appear only sometimes, so they must be prevented by design with synchronisation.",
  }),
  L(44, "sync", "Explain the Producer–Consumer problem using semaphores.", {
    def: "In the **Producer–Consumer (bounded-buffer) problem**, a producer puts items into a buffer of fixed size n and a consumer takes them out. The producer must **wait when the buffer is full**, the consumer must **wait when it is empty**, and the two must **never use the buffer at the same time**.",
    intro: "Shared semaphores: **mutex = 1** (mutual exclusion on the buffer), **empty = n** (number of empty slots), **full = 0** (number of filled slots).",
    visual: "producer-consumer",
    table: {
      head: ["Producer", "Consumer"],
      rows: [
        ["do {", "do {"],
        ["  produce an item;", "  wait(full);"],
        ["  wait(empty);", "  wait(mutex);"],
        ["  wait(mutex);", "  remove an item from buffer;"],
        ["  add the item to buffer;", "  signal(mutex);"],
        ["  signal(mutex);", "  signal(empty);"],
        ["  signal(full);", "  consume the item;"],
        ["} while (true);", "} while (true);"],
      ],
    },
    points: [
      ["empty", "The producer waits on it, so it blocks when all n slots are full (empty = 0)."],
      ["full", "The consumer waits on it, so it blocks when the buffer is empty (full = 0)."],
      ["mutex", "Ensures only one of them changes the buffer (and its in/out pointers) at a time."],
      ["Order matters", "wait(empty) must come before wait(mutex). Reversed, a producer could hold mutex while sleeping on a full buffer, and the consumer could never get in: **deadlock**."],
    ],
    end: "Two counting semaphores handle the full and empty conditions, and one binary semaphore gives mutual exclusion.",
  }),

  /* ================================================================ DEADLOCKS */
  S("deadlock-2a", "deadlock", "Define deadlock.", {
    def: DEADLOCK_DEF,
    list: ["Example: P1 holds the printer and waits for the scanner; P2 holds the scanner and waits for the printer.", "It can occur only if mutual exclusion, hold and wait, no pre-emption and circular wait all hold."],
  }),
  S("deadlock-2b", "deadlock", "What is a safe state?", {
    def: "A system is in a **safe state** if there is a **safe sequence** ⟨P1, P2, …, Pn⟩ in which every process can get all the resources it still needs from the available resources plus those released by the processes before it, and so finish.",
    list: ["Safe state → **no deadlock**. Unsafe state → deadlock is possible (not certain).", "Avoidance algorithms (Banker's) grant a request only if the system stays safe."],
  }),
  L(11, "deadlock", "What is a deadlock? Explain the necessary conditions for deadlock.", {
    def: DEADLOCK_DEF,
    intro: "A deadlock can occur only if **all four conditions hold at the same time** (the Coffman conditions):",
    visual: "rag",
    points: [
      ["Mutual exclusion", "At least one resource is non-shareable: only one process can use it at a time (e.g. a printer), so others must wait."],
      ["Hold and wait", "A process holds at least one resource while waiting to get more resources held by other processes."],
      ["No pre-emption", "Resources cannot be taken away by force; a process releases a resource only voluntarily, after finishing with it."],
      ["Circular wait", "There is a set {P0, P1, …, Pn} in which P0 waits for a resource held by P1, P1 for P2, …, and Pn for P0. In a resource-allocation graph this appears as a **cycle**."],
      ["Resource-allocation graph", "If every resource has one instance, a cycle means deadlock; with several instances, a cycle means deadlock is possible."],
      ["Handling deadlocks", "Prevention (break one condition), avoidance (Banker's algorithm), detection and recovery, or ignoring it (the ostrich approach used by most OSs)."],
    ],
    end: "Remove any one of the four conditions and deadlock becomes impossible.",
  }),
  L(23, "deadlock", "Explain deadlock avoidance using the Banker's algorithm.", {
    def: "The **Banker's algorithm** (Dijkstra) is a deadlock-avoidance algorithm for resources with **several instances**. Each process declares its **maximum need** in advance, and a request is granted **only if the system remains in a safe state** afterwards, like a banker who never lends money that cannot be paid back.",
    visual: "bankers",
    points: [
      ["Data structures (n processes, m resource types)", "Available[m], Max[n][m], Allocation[n][m], and Need[n][m] = Max − Allocation."],
      ["Safety algorithm", "Set Work = Available and Finish[i] = false. Find an i with Finish[i] = false and Need[i] ≤ Work; then Work = Work + Allocation[i] and Finish[i] = true. Repeat. If every Finish[i] is true, the state is **safe**."],
      ["Resource-request algorithm", "When Pi requests Request[i]: (1) Request ≤ Need, else error; (2) Request ≤ Available, else Pi waits; (3) pretend to allocate (Available −= Request, Allocation += Request, Need −= Request) and run the safety algorithm. Safe → grant; unsafe → roll back and Pi waits."],
      ["Example", "5 processes and resources A = 10, B = 5, C = 7; Available = (3, 3, 2). Need: P0 (7,4,3), P1 (1,2,2), P2 (6,0,0), P3 (0,1,1), P4 (4,3,1). Safe sequence = **⟨P1, P3, P4, P0, P2⟩**, so the system is safe."],
      ["Limitations", "Maximum needs must be known in advance; the number of processes and resources must be fixed; it is conservative and costs O(m × n²) on every request."],
    ],
    end: "The Banker's algorithm avoids deadlock by never letting the system enter an unsafe state.",
  }),
  L(32, "deadlock", "Differentiate between deadlock avoidance and deadlock prevention.", {
    def: "**Deadlock prevention** makes sure that **at least one of the four necessary conditions can never hold**, by restricting how processes request resources. **Deadlock avoidance** allows all four conditions but **checks every request at run time** and grants it only if the system stays in a safe state.",
    table: {
      head: ["Basis", "Deadlock prevention", "Deadlock avoidance"],
      rows: [
        ["Idea", "Break one of the four Coffman conditions", "Never enter an unsafe state"],
        ["Advance information", "None needed", "Each process must declare its maximum need"],
        ["Decision", "Static rules fixed at design time", "Dynamic check on every request"],
        ["Methods", "Request all resources at once, allow pre-emption, number resources and request in order", "Banker's algorithm, resource-allocation-graph algorithm"],
        ["Resource utilisation", "Low: resources often sit idle", "Better than prevention"],
        ["Run-time overhead", "Low", "High: a safety check on each request"],
        ["Effect on processes", "Restricts how they may request", "They request freely but may be made to wait"],
      ],
    },
    points: [
      ["Prevent mutual exclusion", "Make resources shareable where possible (read-only files); impossible for printers."],
      ["Prevent hold and wait", "Request all resources before starting, or request only when holding none."],
      ["Prevent no pre-emption", "If a request cannot be granted, release (or have the OS pre-empt) the resources already held."],
      ["Prevent circular wait", "Number all resource types and request them only in increasing order."],
    ],
    end: "Prevention is simple but wasteful; avoidance uses resources better but needs advance knowledge and run-time checks.",
  }),

  /* ================================================================ MEMORY MANAGEMENT */
  S(
    "qb1",
    "memory",
    "What are a cache hit and a cache miss?",
    {
      def: "A **cache hit** occurs when the data the CPU asks for is **found in the cache**. A **cache miss** occurs when it is **not in the cache** and must be fetched from the slower main memory (and then copied into the cache).",
      visual: "cache",
      short: "A **cache hit** is when the data the CPU needs is **found in the cache**. A **cache miss** is when it is **not in the cache**, so it is fetched from slower main memory and copied into the cache. **Hit ratio** = hits ÷ total accesses.",
      list: ["**Hit ratio** = hits ÷ (hits + misses); a high hit ratio (e.g. 95%) makes memory look almost as fast as the cache.", "**Miss penalty** = the extra time to bring the block from main memory. Types of miss: compulsory, capacity, conflict."],
    },
    1,
  ),
  S(
    "qb5",
    "memory",
    "Differentiate between internal and external fragmentation.",
    {
      def: "**Internal fragmentation** is unused memory **inside an allocated block** (the block is bigger than the request). **External fragmentation** is free memory **scattered in small holes between allocated blocks**, so a request cannot be met even though the total free space is enough.",
      visual: "partition",
      short: "**Internal fragmentation** is unused space **inside an allocated block** that is bigger than the request (a 3 KB process in a 4 KB page wastes 1 KB). **External fragmentation** is enough total free memory **scattered in small holes**, so a request cannot fit; cured by compaction or paging.",
      list: ["Internal: occurs in **fixed partitioning and paging**; e.g. a 3 KB process in a 4 KB block wastes 1 KB.", "External: occurs in **variable partitioning and segmentation**; cured by **compaction** or paging."],
    },
    5,
  ),
  S("memory-2a", "memory", "What is compaction?", {
    def: "Compaction is **shuffling the contents of memory so that all free memory is placed together in one large block**, removing external fragmentation.",
    list: ["It is possible only if relocation is **dynamic** (done at execution time).", "It is costly: a lot of copying, and the processes being moved must be paused."],
  }),
  S("memory-2b", "memory", "Differentiate between a logical and a physical address.", {
    def: "A **logical (virtual) address** is generated by the CPU; a **physical address** is the actual address seen by the memory unit. The **MMU** maps logical addresses to physical ones at run time.",
    list: ["Example with relocation register = 14000: logical address 346 → physical address 14346.", "User programs only ever see logical addresses."],
  }),
  L(24, "memory", "Explain the requirements of memory management in an operating system.", {
    def: "Memory management is the OS function that **keeps track of every memory location, allocates memory to processes and frees it**, so that many processes can share main memory safely and efficiently. It must meet five requirements:",
    by: "William Stallings",
    points: [
      ["Relocation", "A process may be swapped out and brought back to a different place, so its addresses must be translated at run time (base/relocation register, MMU)."],
      ["Protection", "Each process must be protected from unwanted access by others; every address is checked at run time against base and limit registers."],
      ["Sharing", "Controlled sharing must be allowed, e.g. several processes using one copy of an editor or library, or shared data."],
      ["Logical organisation", "Programs are written as modules (code, data, read-only, shareable); memory management should support modules with different protection (segmentation)."],
      ["Physical organisation", "Moving data between main memory (fast, small, volatile) and secondary memory (slow, large) should be done by the OS, not the programmer: overlays gave way to virtual memory."],
      ["Efficient allocation", "Keep track of free and used memory and allocate it with as little fragmentation as possible."],
    ],
    end: "Meeting these requirements lets many processes share memory safely, which is the basis of multiprogramming.",
  }),
  L(20, "memory", "Explain the importance of memory hierarchy with a neat diagram.", {
    def: "The memory hierarchy is the **arrangement of storage devices in levels by speed, cost and capacity**: registers, cache, main memory, secondary storage and tertiary storage. Higher levels are faster, costlier and smaller.",
    visual: "hierarchy",
    points: [
      ["Bridges the speed gap", "The CPU is far faster than RAM and disk; small, fast caches close to the CPU hide the slow memory below them."],
      ["Cost-effectiveness", "A small amount of expensive fast memory plus a large amount of cheap memory gives good performance at a low cost per bit."],
      ["Principle of locality", "Programs reuse recent data (temporal locality) and nearby data (spatial locality), so most accesses are served by the upper levels."],
      ["Caching at every level", "Each level acts as a cache for the one below: cache for RAM, RAM for disk (virtual memory)."],
      ["Capacity", "The lower levels provide huge, cheap, non-volatile storage for programs and files."],
      ["Effective access time", "E.g. 95% cache hits at 1 ns, with RAM at 100 ns: average ≈ 0.95 × 1 + 0.05 × 101 ≈ **6 ns**, close to cache speed."],
      ["Volatility", "Registers, cache and RAM lose their data on power-off; SSD, disk and tape keep it."],
    ],
    end: "The hierarchy gives the system memory that is nearly as fast as the top level and nearly as large and cheap as the bottom.",
  }),
  L(12, "memory", "Analyse the First Fit, Best Fit, and Worst Fit memory-allocation strategies with a suitable example.", {
    def: "In variable (dynamic) partitioning, these strategies choose **which free hole a process is placed in**: **First fit** takes the first hole that is big enough, **Best fit** the smallest hole that is big enough, and **Worst fit** the largest hole.",
    intro: "**Example:** holes of 100K, 500K, 200K, 300K, 600K (in memory order); processes of 212K, 417K, 112K, 426K arrive in order.",
    visual: "fit",
    table: {
      head: ["Process", "First fit", "Best fit", "Worst fit"],
      rows: [
        ["212K", "500K (288K left)", "300K (88K left)", "600K (388K left)"],
        ["417K", "600K (183K left)", "500K (83K left)", "500K (83K left)"],
        ["112K", "288K hole (176K left)", "200K (88K left)", "388K hole (276K left)"],
        ["426K", "Must wait", "600K (174K left)", "Must wait"],
      ],
    },
    points: [
      ["First fit", "Fast: stops searching at the first match. Tends to leave small holes near the start of memory. Generally good."],
      ["Best fit", "Leaves the smallest leftover hole, but must search the whole list and creates many tiny, useless holes."],
      ["Worst fit", "Leaves the largest leftover (which may still be useful), but quickly uses up the big holes; worst in practice."],
      ["Result of the example", "Only **best fit** places all four processes; first and worst fit leave 426K waiting, even though enough total memory is free (external fragmentation)."],
      ["Conclusion from simulations", "First fit and best fit beat worst fit in both time and storage use; all three suffer from external fragmentation."],
    ],
    end: "First fit is usually preferred for its speed; best fit for memory use.",
  }),
  L(25, "memory", "Differentiate between fixed and variable partitioning, and illustrate internal and external fragmentation with suitable examples.", {
    def: "In **fixed (static) partitioning**, memory is divided into a fixed number of partitions **before** processes arrive. In **variable (dynamic) partitioning**, partitions are created **at run time, exactly the size of each process**.",
    visual: "partition",
    table: {
      head: ["Basis", "Fixed partitioning", "Variable partitioning"],
      rows: [
        ["Partition size", "Set at system start (equal or unequal)", "Set when a process arrives = process size"],
        ["Number of processes", "Limited to the number of partitions", "Not fixed"],
        ["Fragmentation", "Internal", "External"],
        ["Largest process", "Must fit the largest partition", "Any size up to the free memory"],
        ["Memory utilisation", "Poor", "Better"],
        ["Implementation", "Simple", "Complex (track holes, compaction)"],
      ],
    },
    points: [
      ["Internal fragmentation example", "Partitions of 8 MB; a 2 MB process gets a whole partition, so 6 MB inside it is wasted."],
      ["External fragmentation example", "Holes of 3 MB, 4 MB and 2 MB (9 MB free in total), but a 7 MB process cannot be loaded because no single hole is big enough."],
      ["Remedies", "Internal → smaller or variable partitions; external → compaction, paging or segmentation."],
    ],
    end: "Fixed partitioning wastes space inside partitions; variable partitioning wastes it between them.",
  }),

  /* ================================================================ PAGING & TLB */
  S(
    "qb31",
    "paging",
    "What is paging, and why is it required in memory management?",
    {
      def: "Paging is a memory-management scheme in which **logical memory is divided into fixed-size pages and physical memory into frames of the same size**. Any page can go into any free frame, so a process's memory need not be contiguous.",
      visual: "paging",
      short: "**Paging** divides **logical memory into fixed-size pages** and **physical memory into frames** of the same size; a **page table** maps each page to a frame. It is needed because it **removes external fragmentation** and compaction, lets a process use non-contiguous memory, and supports virtual memory.",
      list: ["**Why it is needed:** it **removes external fragmentation** and the need for compaction, and makes swapping and virtual memory easy.", "A **page table** maps each page number to a frame number."],
    },
    31,
  ),
  S("paging-2a", "paging", "What is a page table?", {
    def: "A **page table** is a per-process data structure that **maps each page number of the logical address space to the frame number** where that page sits in physical memory.",
    list: ["Each entry also has bits: valid/invalid, protection (read/write), dirty and reference.", "It is kept in memory and located by the page-table base register (PTBR)."],
  }),
  S("paging-2b", "paging", "What is the effective access time (EAT) with a TLB?", {
    def: "Effective access time is the **average time for one memory access** when a TLB is used: **EAT = h × (t + m) + (1 − h) × (t + 2m)**, where h = TLB hit ratio, t = TLB lookup time and m = memory access time.",
    list: ["Example: h = 80%, t = 20 ns, m = 100 ns → EAT = 0.8 × 120 + 0.2 × 220 = **140 ns**.", "The higher the hit ratio, the closer EAT gets to a single memory access."],
  }),
  L(13, "paging", "Explain how logical addresses are translated into physical addresses in a paging system.", {
    def: "In paging, every logical address generated by the CPU is split into a **page number (p)** and a **page offset (d)**. The page number indexes the **page table** to give the **frame number (f)**, and the physical address is **f combined with d**.",
    visual: "paging",
    flow: ["CPU: logical (p, d)", "Page table[p] = f", "Physical (f, d)", "Main memory"],
    points: [
      ["Split the address", "For a logical address space of 2^m and a page size of 2^n, the high m − n bits are p and the low n bits are d."],
      ["Look up the page table", "p is used as an index into the process's page table (found through the PTBR) to get f."],
      ["Form the physical address", "Physical address = f × page size + d; the offset is copied unchanged."],
      ["Example", "Page size 4 bytes, page table [5, 6, 1, 2]. Logical address 13 → p = 13 ÷ 4 = 3, d = 1 → f = 2 → physical address = 2 × 4 + 1 = **9**."],
      ["Hardware", "The MMU does this on every memory access; a TLB caches recent entries to avoid the extra memory access."],
      ["Protection", "Valid/invalid and protection bits in each entry stop a process from touching pages that are not its own."],
    ],
    end: "Paging translation is done entirely in hardware, so the program sees one contiguous logical memory.",
  }),
  L(38, "paging", "What is a Translation Lookaside Buffer (TLB)? Explain its role in address translation.", {
    def: "A **TLB** is a small, fast **associative cache** inside the MMU that holds **recently used page-table entries** (page number → frame number), so most translations do not need to read the page table in main memory.",
    visual: "tlb",
    points: [
      ["Problem it solves", "With the page table in memory, every data access needs two memory accesses (page table + data); the TLB brings this down to about one."],
      ["Lookup", "The page number is compared with all TLB keys at once (in parallel)."],
      ["TLB hit", "The frame number is available immediately and the physical address is formed."],
      ["TLB miss", "The page table in memory is consulted, the frame number is used, and the entry is added to the TLB (replacing one by LRU or at random if it is full)."],
      ["Size and hit ratio", "Typically 32–1024 entries; hit ratios of 98–99% are common."],
      ["Context switches", "Address-space identifiers (ASIDs) let entries of several processes coexist; without them the TLB is flushed on every context switch."],
      ["Effective access time", "EAT = h(t + m) + (1 − h)(t + 2m); e.g. h = 80%, t = 20 ns, m = 100 ns → 140 ns."],
    ],
    end: "The TLB makes paging almost as fast as direct memory access.",
  }),
  L(43, "paging", "Differentiate between paging and segmentation in memory management.", {
    def: "**Paging** divides a process into **fixed-size pages** placed in equal-size frames (the system's physical view). **Segmentation** divides it into **variable-size logical segments** such as the main program, functions, stack and arrays (the user's view).",
    visual: "seg-vs-page",
    table: {
      head: ["Basis", "Paging", "Segmentation"],
      rows: [
        ["Unit", "Page: fixed size", "Segment: variable size"],
        ["Divided by", "Hardware/OS", "Compiler/programmer (logical units)"],
        ["Visible to the user", "No", "Yes"],
        ["Logical address", "(page number, offset)", "(segment number, offset)"],
        ["Table", "Page table gives the frame number", "Segment table gives base and limit"],
        ["Fragmentation", "Internal", "External"],
        ["Sharing & protection", "Harder (pages cut across logical units)", "Easier, per meaningful segment"],
        ["Speed", "Faster translation", "Slower (limit check)"],
      ],
    },
    end: "Many systems combine both, segmentation with paging (e.g. Intel x86), to get the benefits of each.",
  }),

  /* ================================================================ VIRTUAL MEMORY */
  S("vm-2a", "vm", "What is a page fault?", {
    def: "A page fault is a **trap raised when a process refers to a page that is not currently in main memory** (its page-table entry is marked invalid).",
    list: ["The OS loads the page from disk into a free frame and restarts the instruction.", "With page-fault rate p: EAT = (1 − p) × memory access time + p × page-fault service time."],
  }),
  S("vm-2b", "vm", "Define thrashing.", {
    def: "Thrashing is a condition in which a process **spends more time paging (swapping pages in and out) than executing**, because it does not have enough frames for the pages it is actively using.",
    list: ["Symptoms: very high page-fault rate, low CPU utilisation, paging disk always busy.", "Cures: working-set model, page-fault-frequency control, lower degree of multiprogramming."],
  }),
  S("vm-2c", "vm", "What is Belady's anomaly?", {
    def: "Belady's anomaly is the situation in which **giving a process more page frames increases the number of page faults**.",
    list: ["It occurs with **FIFO** replacement: reference string 1,2,3,4,1,2,5,1,2,3,4,5 gives 9 faults with 3 frames but 10 faults with 4 frames.", "LRU and Optimal (stack algorithms) never suffer from it."],
  }),
  L(14, "vm", "What is virtual memory? Explain demand paging and the steps involved in handling a page fault.", {
    def: "Virtual memory is a technique that **allows a process to execute even if it is not completely in main memory**. It separates the user's logical memory from physical memory, so programs can be **larger than physical memory**.",
    visual: "page-fault",
    points: [
      ["Benefits", "Programs are not limited by the size of RAM; more programs fit in memory at once (higher multiprogramming); less I/O to load or swap; easier sharing."],
      ["Demand paging", "A page is loaded **only when it is needed** (lazy swapper/pager); pages that are never used are never loaded. A valid–invalid bit marks which pages are in memory."],
      ["Step 1: Reference & trap", "The process refers to a page; the page-table entry is invalid, so the hardware traps to the OS: a **page fault**."],
      ["Step 2: Check", "The OS checks an internal table: an illegal reference → abort the process; legal but not in memory → page it in."],
      ["Step 3: Get a free frame", "Take a frame from the free-frame list; if none is free, a page-replacement algorithm chooses a victim."],
      ["Step 4: Read the page", "A disk read brings the page from the backing store into the frame (meanwhile the CPU can run another process)."],
      ["Step 5: Update the page table", "Store the frame number and set the bit to valid (v)."],
      ["Step 6: Restart", "Restart the instruction that caused the fault; the process now finds the page as if it had always been in memory."],
      ["Performance", "EAT = (1 − p) × ma + p × fault time; with a 200 ns memory access and an 8 ms fault service time, p must be under about 1 in 400,000 to keep the slowdown below 10%."],
    ],
    end: "Demand paging gives each process a large virtual memory while loading only what it actually uses.",
  }),
  L(48, "vm", "Explain the concept of thrashing and its effect on system performance.", {
    def: "Thrashing is a condition in which a process **spends more time paging (swapping pages in and out) than executing**, because it does not have enough frames for the pages it is actively using.",
    visual: "thrashing",
    points: [
      ["Cause", "The OS sees low CPU utilisation and raises the degree of multiprogramming; new processes take frames from others, which then page-fault and queue for the disk. CPU utilisation falls further: a vicious cycle."],
      ["Locality", "Each process needs enough frames for its current **locality** (the set of pages in active use); if the localities together exceed memory, thrashing occurs."],
      ["Effect: CPU utilisation", "Falls sharply after the peak in the graph."],
      ["Effect: page faults & disk", "The page-fault rate and the paging-disk queue become very high; effective memory access time grows enormously."],
      ["Effect: throughput", "Throughput collapses and response time shoots up; the system seems to hang."],
      ["Remedy: working-set model", "Give each process frames for its working set (pages used in the last Δ references); if the total demand exceeds memory, suspend a process."],
      ["Remedy: page-fault frequency", "Set upper and lower bounds on each process's fault rate: above the upper bound give it more frames, below the lower bound take frames away."],
      ["Other remedies", "Local page replacement, a lower degree of multiprogramming, or more RAM."],
    ],
    end: "Thrashing turns more multiprogramming into less work done; the OS must control it by giving each process enough frames.",
  }),
  L(3, "vm", "Explain the importance of page-replacement algorithms with suitable examples.", {
    def: "A page-replacement algorithm decides **which page in memory to remove (the victim) when a page fault occurs and no frame is free**, so that the new page can be loaded.",
    points: [
      ["Needed because memory is over-committed", "Demand paging lets more pages be in use than there are frames; when all frames are full, some page must go."],
      ["Fewer page faults", "Each fault costs milliseconds of disk I/O; a good algorithm gives the lowest fault rate, keeping the effective access time low."],
      ["Saves write-backs", "Using the dirty bit, a page that was not modified need not be written back to disk when replaced."],
      ["Better performance", "Fewer faults mean higher CPU utilisation and throughput, and less risk of thrashing."],
      ["Example", "Reference string 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1 with 3 frames: **FIFO 15 faults, LRU 12, Optimal 9**. The algorithm alone changes the fault count by 40%."],
      ["Belady's anomaly", "With FIFO, more frames can sometimes give more faults; LRU and Optimal never do."],
    ],
    table: {
      head: ["Algorithm", "Replaces", "Faults in the example"],
      rows: [
        ["FIFO", "The oldest page in memory", "15"],
        ["LRU", "The least recently used page", "12"],
        ["Optimal", "The page not needed for the longest time", "9 (minimum)"],
      ],
    },
    end: "The page-replacement algorithm largely decides how well virtual memory performs.",
  }),
  L(26, "vm", "Explain the FIFO, LRU, and Optimal page-replacement algorithms with suitable examples.", {
    def: "When a page fault occurs and no frame is free, a page-replacement algorithm chooses a **victim page**: **FIFO** replaces the oldest page, **LRU** the page not used for the longest time, and **Optimal** the page that will not be used for the longest time in the future.",
    intro: "**Example:** reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 with 3 frames. (Play each algorithm below, then draw the same frame table in the exam.)",
    visual: "page-replace",
    points: [
      ["FIFO (First-In First-Out)", "Keep the pages in a queue in the order they arrived; replace the page at the head. Easy to implement, but it may remove heavily used pages and suffers from **Belady's anomaly**. Example: **15 page faults**."],
      ["LRU (Least Recently Used)", "Replace the page whose last use is furthest in the past (the recent past predicts the future). Implemented with counters (time stamps) or a stack. No Belady's anomaly. Example: **12 page faults**."],
      ["Optimal (OPT / MIN)", "Replace the page that will not be used for the longest time. Gives the **lowest possible** fault rate, but needs to know the future, so it is used only as a benchmark. Example: **9 page faults**."],
      ["Fault ratios", "FIFO 15/20 = 75%, LRU 12/20 = 60%, OPT 9/20 = 45%."],
    ],
    end: "Faults: OPT ≤ LRU ≤ FIFO. LRU is the practical choice, approximated in real systems with reference bits (second-chance / clock).",
  }),

  /* ================================================================ FILE SYSTEMS */
  S("files-2a", "files", "What is a file? What is a file control block (FCB)?", {
    def: "A file is a **named collection of related information recorded on secondary storage**; it is the smallest unit of logical storage the user sees. An **FCB (an inode in UNIX)** holds all the information about a file: permissions, owner, size, dates and the location of its data blocks.",
    list: ["File types: text, source, object, executable.", "The directory entry points to the file's FCB."],
  }),
  S("files-2b", "files", "What is a directory?", {
    def: "A directory is a **symbol table that translates file names into their directory entries** (FCB pointers). It organises files and supports search, create, delete, list, rename and traverse operations.",
    list: ["Structures: single-level, two-level, tree, acyclic graph, general graph.", "Goals: efficiency (fast lookup), naming (the same name for different users), grouping."],
  }),
  L(17, "files", "Identify the file attributes and file operations of an operating system, giving suitable examples.", {
    def: "A **file** is a named collection of related information on secondary storage. Its **attributes** are the information the OS keeps about it (in the FCB/directory), and its **operations** are the system calls that manipulate it.",
    visual: "file-attrs",
    table: {
      head: ["Attribute", "Meaning", "Example"],
      rows: [
        ["Name", "Symbolic, human-readable name", "notes.txt"],
        ["Identifier", "Unique number inside the file system", "inode 1043"],
        ["Type", "Needed if the OS supports file types", ".txt, .exe"],
        ["Location", "Pointer to the device and the blocks", "blocks 220–223"],
        ["Size", "Current size (and maximum allowed)", "4 KB"],
        ["Protection", "Access control: read / write / execute", "rw-r--r--"],
        ["Time, date & owner", "Created, last modified, last used; user ID", "03-Dec-2026, vee"],
      ],
    },
    points: [
      ["Create", "Find space in the file system and make a directory entry, e.g. creat(\"a.txt\")."],
      ["Open / Close", "open() returns a handle and loads the FCB into the open-file table; close() removes it."],
      ["Write", "Data is written at the write pointer, which then moves forward."],
      ["Read", "Data is read from the current read pointer into memory."],
      ["Reposition (seek)", "Move the file pointer to a given position without any I/O."],
      ["Delete", "Free the file's space and erase its directory entry."],
      ["Truncate", "Erase the contents but keep the attributes (size becomes 0)."],
      ["Others", "Append, rename, copy, get/set attributes."],
    ],
    end: "Attributes describe a file, and operations are the only way programs can use it.",
  }),
  L(40, "files", "Explain the different file access methods used in operating systems.", {
    def: "An access method is the **way the records of a file are read and written**. The three main methods are **sequential, direct (relative) and indexed** access.",
    visual: "access",
    points: [
      ["Sequential access", "Records are processed in order, one after another; read next / write next move the pointer automatically, and reset rewinds it. Based on the tape model; used by editors and compilers. Simple, but slow for random lookups."],
      ["Direct (relative) access", "The file is a numbered sequence of fixed-length blocks; a program can read or write any block n directly (read n, write n, position to n). Based on the disk model; used by databases and reservation systems."],
      ["Indexed access", "An index (like a book's index) holds keys and pointers to blocks; search the index, then go straight to the record. Very large files use a multi-level index (e.g. IBM ISAM)."],
      ["Comparison", "Sequential is the simplest; direct is fastest for random access; indexed supports search by key but needs extra space for the index."],
    ],
    table: {
      head: ["Method", "How records are reached", "Example use"],
      rows: [
        ["Sequential", "In order, one after another", "Log files, compilers"],
        ["Direct", "Any block by its number", "Databases, airline booking"],
        ["Indexed", "Key → index → block", "Student records by roll number"],
      ],
    },
    end: "The OS may support one or several of these methods, depending on the applications it serves.",
  }),
  L(41, "files", "Explain the different directory structures used in operating systems.", {
    def: "A directory structure is the **way the OS organises files into directories** so that they can be named, grouped and found efficiently.",
    visual: "dirs",
    points: [
      ["Single-level directory", "All files are in one directory. Simple, but every file needs a unique name (a problem with many users) and files cannot be grouped."],
      ["Two-level directory", "A master file directory (MFD) holds a separate user file directory (UFD) for each user. Users can reuse names and are isolated from each other, but there is no grouping within a user and sharing is hard. Path: /user/file."],
      ["Tree-structured directory", "Directories of any depth; users can create subdirectories. Efficient search, grouping, absolute and relative path names, a current directory. The most common structure (UNIX, Windows)."],
      ["Acyclic-graph directory", "A file or subdirectory can be shared between directories through links (hard or symbolic). Sharing becomes possible, but deletion (dangling pointers) and several names for one file need care. Cycles are not allowed."],
      ["General-graph directory", "Cycles are allowed: flexible, but needs garbage collection and careful traversal to avoid infinite loops."],
    ],
    end: "Each structure adds flexibility over the one before it; the tree (with links) is what modern systems use.",
  }),
  L(45, "files", "Differentiate between contiguous, linked, and indexed file-allocation methods.", {
    def: "Allocation methods decide **how disk blocks are allocated to files**: **contiguous** gives a file a set of adjacent blocks, **linked** chains scattered blocks together with pointers, and **indexed** keeps all of a file's block pointers in one index block.",
    visual: "alloc",
    table: {
      head: ["Basis", "Contiguous", "Linked", "Indexed"],
      rows: [
        ["Directory stores", "Start block + length", "Start (and end) block", "Address of the index block"],
        ["Access", "Sequential and direct; fast", "Sequential only", "Sequential and direct"],
        ["External fragmentation", "Yes", "No", "No"],
        ["File growth", "Difficult (needs a bigger free run)", "Easy", "Easy (until the index is full)"],
        ["Space overhead", "None", "One pointer per block", "One index block per file"],
        ["Reliability", "Good", "A broken pointer loses the rest of the file", "Losing the index block loses the file"],
        ["Example", "CD-ROM, IBM VM/CMS", "FAT (MS-DOS)", "UNIX inode"],
      ],
    },
    points: [
      ["Contiguous example", "File 'mail' starts at block 19 with length 6, so it occupies blocks 19–24."],
      ["Linked example", "File 'jeep': 9 → 16 → 1 → 10 → 25; each block stores the number of the next, and −1 marks the end. FAT keeps these pointers in a table at the start of the disk."],
      ["Indexed example", "Index block 19 holds 9, 16, 1, 10, 25; the i-th entry points to the i-th block. Large files use linked, multi-level or combined (inode) index schemes."],
    ],
    end: "Contiguous is fastest, linked is the most flexible, and indexed gives both direct access and no external fragmentation.",
  }),
  L(15, "files", "Describe any five free-space management techniques used in a file system.", {
    def: "Free-space management is how the file system **keeps track of the disk blocks not allocated to any file**, so they can be given to new files and reclaimed when files are deleted. This record is called the **free-space list**.",
    visual: "free-space",
    points: [
      ["Bit vector (bitmap)", "One bit per block: 1 = free, 0 = allocated, e.g. 0011110011111100… Simple, and quick to find the first free block or a run of free blocks; but the bitmap must be kept in memory (a 1 TB disk with 4 KB blocks needs 32 MB)."],
      ["Linked list", "All free blocks are linked together, with a pointer to the first one kept in a special place (2 → 3 → 4 → 5 → 8 …). No space is wasted, but traversing the list needs a lot of I/O."],
      ["Grouping", "The first free block stores the addresses of n free blocks; the last of these stores the addresses of the next n, and so on. The addresses of many free blocks can be found quickly."],
      ["Counting", "Contiguous blocks are often freed together, so store pairs (first free block, number of free blocks after it), e.g. (2, 4) and (8, 6). The list is very short."],
      ["Space maps (ZFS)", "The disk is divided into metaslabs, each with a space map: a time-ordered log of allocations and frees, loaded into a balanced tree when needed. Scales to huge disks."],
    ],
    end: "The choice is a trade-off between memory used for the list and the speed of finding free blocks.",
  }),

  /* ================================================================ DISK, RAID, I/O */
  S(
    "qb4",
    "disk",
    "What is RAID? Name any two RAID levels.",
    {
      def: RAID_DEF,
      visual: "raid",
      short: "**RAID** (Redundant Array of Independent Disks) combines **several disks into one logical unit** for speed and/or reliability. Two levels: **RAID 0**, striping blocks across disks, fast but no redundancy; **RAID 1**, mirroring every block onto two disks, so data survives a disk failure.",
      list: ["**RAID 0**: block striping without redundancy (fast, but no fault tolerance).", "**RAID 1**: mirroring, every block written to two disks. (Others: RAID 5 = striping with distributed parity, RAID 6, RAID 10.)"],
    },
    4,
  ),
  S("disk-2a", "disk", "Define seek time, rotational latency and transfer time.", {
    def: "**Seek time** is the time for the disk arm to move the head to the cylinder holding the wanted sector. **Rotational latency** is the time for that sector to rotate under the head. **Transfer time** is the time to actually move the data.",
    list: ["Access time = seek time + rotational latency (+ transfer time).", "Disk scheduling aims to **minimise seek time** (total head movement)."],
  }),
  S("disk-2b", "disk", "What is spooling?", {
    def: "**Spooling (Simultaneous Peripheral Operations On-Line)** is holding the output (or input) of jobs in a **buffer on disk**, so that a slow device such as a printer can work at its own speed while the processes carry on.",
    list: ["Example: a print spooler queues documents from many users for one printer.", "It lets a device that can serve only one job at a time be shared."],
  }),
  L(16, "disk", "Explain the FCFS, SSTF, SCAN and C-SCAN disk-scheduling algorithms with suitable examples.", {
    def: DISK_DEF,
    intro: `${DISK_EG} (Play each algorithm below and draw the same head-movement chart in the exam.)`,
    visual: "disk-sched",
    points: [
      ["FCFS (First-Come First-Served)", "Serve the requests in arrival order: 53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67. Total head movement = **640 cylinders**. Fair, but the head swings wildly."],
      ["SSTF (Shortest Seek Time First)", "Serve the request closest to the current head position: 53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183. Total = **236 cylinders**. Much better, but far-away requests may **starve**."],
      ["SCAN (elevator)", "The head moves towards one end serving requests, then reverses. Moving towards 0: 53 → 37 → 14 → 0 → 65 → 67 → 98 → 122 → 124 → 183. Total = **236 cylinders**. No starvation, fairly uniform waiting."],
      ["C-SCAN (circular SCAN)", "The head serves requests in one direction only; at the end it jumps back to the start without serving. Moving towards 199: 53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 → 0 → 14 → 37. Total = **382 cylinders** counting the return (183 without it). The most uniform waiting time."],
      ["LOOK / C-LOOK", "Versions of SCAN and C-SCAN that turn round at the last request instead of going to the end of the disk."],
    ],
    table: {
      head: ["Algorithm", "Total movement", "Starvation?", "Remark"],
      rows: [
        ["FCFS", "640", "No", "Simplest, poorest"],
        ["SSTF", "236", "Yes", "Like SJF for disks"],
        ["SCAN", "236", "No", "Elevator algorithm"],
        ["C-SCAN", "382 (183 without the return)", "No", "Most uniform waiting time"],
      ],
    },
    end: "SSTF and SCAN give low head movement; SCAN and C-SCAN are preferred under heavy load because they avoid starvation.",
  }),
  L(28, "disk", "Explain the FCFS and SSTF disk-scheduling algorithms with a suitable example.", {
    def: DISK_DEF,
    intro: DISK_EG,
    visual: "disk-sched-2",
    points: [
      ["FCFS: idea", "Requests are served in the order they arrive (a FIFO queue)."],
      ["FCFS: working", "53 → 98 (45) → 183 (85) → 37 (146) → 122 (85) → 14 (108) → 124 (110) → 65 (59) → 67 (2). Total = **640 cylinders**."],
      ["FCFS: merits and demerits", "Fair and simple, with no starvation; but the head movement is large and the throughput poor."],
      ["SSTF: idea", "Choose the pending request with the minimum seek distance from the current head position."],
      ["SSTF: working", "53 → 65 (12) → 67 (2) → 37 (30) → 14 (23) → 98 (84) → 122 (24) → 124 (2) → 183 (59). Total = **236 cylinders**."],
      ["SSTF: merits and demerits", "Far less movement than FCFS (236 vs 640) and better throughput; but it is not optimal, and requests far from the head may starve."],
    ],
    end: "SSTF cuts head movement by almost two-thirds compared with FCFS in this example.",
  }),
  L(29, "disk", "Explain any two RAID levels and discuss their advantages.", {
    def: RAID_DEF,
    visual: "raid",
    points: [
      ["RAID 0: striping", "Data is split into blocks written across all disks (block 1 on disk 1, block 2 on disk 2, …), with no redundancy."],
      ["RAID 0: advantages", "The highest read/write speed (parallel transfers); 100% of the capacity is usable; simple and cheap. Drawback: one disk failure loses all the data."],
      ["RAID 1: mirroring", "Every write goes to two disks that hold identical copies."],
      ["RAID 1: advantages", "High reliability (survives a disk failure); fast reads from either disk; easy recovery by copying the mirror. Drawback: 50% of the capacity is used for copies."],
      ["RAID 5: distributed parity", "Data and parity are striped across N + 1 disks; the parity block (XOR of the data blocks) moves from disk to disk."],
      ["RAID 5: advantages", "Survives one disk failure (a missing block is rebuilt by XOR), good read performance, only one disk's worth of overhead, no single parity-disk bottleneck. Drawback: slower writes (parity must be updated)."],
    ],
    table: {
      head: ["Level", "Technique", "Survives", "Capacity usable"],
      rows: [
        ["RAID 0", "Striping", "No failure", "100%"],
        ["RAID 1", "Mirroring", "1 disk", "50%"],
        ["RAID 5", "Striping + distributed parity", "1 disk", "(N − 1) / N"],
        ["RAID 6", "Striping + two parities", "2 disks", "(N − 2) / N"],
      ],
    },
    end: "RAID 0 is chosen for speed, RAID 1 for safety, and RAID 5 for a balance of both.",
  }),
  L(27, "disk", "Define I/O buffering and analyse its importance in improving I/O performance.", {
    def: "A **buffer** is a memory area that holds data **temporarily while it is transferred between two devices, or between a device and an application**. **I/O buffering** uses such buffers to smooth out the differences between the producer and the consumer of the data.",
    visual: "buffering",
    points: [
      ["Speed mismatch", "Copes with devices of very different speeds (e.g. a modem is thousands of times slower than a disk): data builds up in a buffer and is written out in one fast operation."],
      ["Overlap of I/O and computation", "The device reads the next block while the process works on the current one, so the CPU and the device work in parallel."],
      ["Size mismatch", "Adapts between devices with different transfer sizes, e.g. network packets fragmented and reassembled."],
      ["Copy semantics", "The data written is the version at the moment of the write call, even if the application changes its own buffer afterwards."],
      ["Single buffering", "One OS buffer: the next block is read into it while the user process handles the previous block."],
      ["Double buffering", "Two buffers used alternately: the device fills one while the process empties the other; nobody waits if their speeds match."],
      ["Circular buffering", "More than two buffers in a ring, for bursty I/O (a producer–consumer arrangement)."],
    ],
    end: "Buffering means fewer waits, higher throughput and better use of both the CPU and the devices.",
  }),
  L(39, "disk", "What is disk formatting? Differentiate between low-level and logical formatting.", {
    def: "Disk formatting is **preparing a disk for use**: first dividing it into sectors the controller can read (low-level formatting), then writing the file-system structures onto it (logical formatting).",
    visual: "formatting",
    table: {
      head: ["Basis", "Low-level (physical) formatting", "Logical (high-level) formatting"],
      rows: [
        ["Done by", "The manufacturer (at the factory)", "The OS / user (format, mkfs)"],
        ["What it creates", "Tracks and sectors: header, data area (512 B / 4 KB), trailer with ECC", "File system: boot block, free-space map (FAT/bitmap), inode/FAT table, empty root directory"],
        ["Comes after", "Nothing: blank platters", "Partitioning of the disk"],
        ["Level", "Hardware level", "OS level"],
        ["How often", "Once, rarely repeated", "Whenever a new file system is needed"],
        ["Data loss", "Erases everything permanently", "Data can often be recovered (only the structures are rewritten)"],
      ],
    },
    points: [
      ["Partitioning", "Before logical formatting, the OS divides the disk into one or more partitions (C:, D:), each treated as a separate disk."],
      ["Raw disk", "Some applications (databases) use a partition without any file system."],
      ["Boot block & bad blocks", "Formatting also sets up the boot block and marks bad sectors (sector sparing)."],
    ],
    end: "Low-level formatting makes the disk readable by the controller; logical formatting makes it usable by the OS.",
  }),
];

const ids = (...x: string[]) => x;

export const os: SubjectContent = {
  topics,
  questions,
  crash: {
    must: {
      basics: ["qb18", "qb6"],
      syscalls: ["qb7", "qb8"],
      process: ["qb21", "qb9"],
      scheduling: ["qb10", "qb33"],
      sync: ["qb22", "qb44"],
      deadlock: ["qb11", "qb23"],
      memory: ["qb12", "qb25"],
      paging: ["qb13", "qb43"],
      vm: ["qb26", "qb14"],
      files: ["qb45", "qb41"],
      disk: ["qb16", "qb29"],
    },
  },
  scheme: {
    total: 50,
    time: "As per university schedule",
    rows: [
      { label: "Q1 · Compulsory", calc: "2 marks × 5", marks: 10, note: "Short answers: definition + 2 points" },
      { label: "Q2–Q5 · Descriptive", calc: "5 marks × 8", marks: 40, note: "Each question has 3 parts: answer any 2 (same pattern as PoM)" },
    ],
  },
  papers: [
    {
      id: "a",
      title: "Model paper · Set A",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("basics-2a", "process-2a", "deadlock-2a", "qb1", "qb4") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb18", "qb21", "qb10") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb22", "qb11", "qb12") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb13", "qb14", "qb26") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb45", "qb16", "qb7") },
      ],
    },
    {
      id: "b",
      title: "Model paper · Set B",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("qb2", "qb5", "vm-2a", "syscalls-2a", "files-2a") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb6", "qb9", "qb33") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb44", "qb23", "qb25") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb38", "qb48", "qb3") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb41", "qb29", "qb8") },
      ],
    },
    {
      id: "c",
      title: "Model paper · Set C",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("qb31", "scheduling-2a", "sync-2a", "vm-2b", "disk-2a") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb19", "qb36", "qb47") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb34", "qb32", "qb20") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb43", "qb26", "qb24") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb40", "qb15", "qb27") },
      ],
    },
    {
      id: "d",
      title: "Model paper · Set D",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("basics-2b", "process-2b", "deadlock-2b", "paging-2a", "vm-2c") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb42", "qb35", "qb30") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb37", "qb46", "qb12") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb13", "qb14", "qb17") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("qb28", "qb39", "qb45") },
      ],
    },
  ],
};
