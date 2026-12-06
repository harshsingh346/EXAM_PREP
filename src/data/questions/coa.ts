import type { QuestionItem } from '../../types/study';

export const COA_QUESTIONS: QuestionItem[] = [
  // UNIT 1
  {
    id: 'coa-u1-q1',
    subjectId: 'coa',
    unitNumber: 1,
    questionNumber: 1,
    topic: 'Functional Units of Digital Computer',
    tag: 'Conceptual',
    examPrompt: 'Explain the functional units of a digital computer system and their interconnections.',
    quizStem: 'Which functional unit serves as the central coordinator that fetches instructions from memory, decodes opcodes, and generates timing and control signals for all other units?',
    options: [
      {
        id: 'A',
        text: 'Arithmetic and Logic Unit (ALU), which fetches program opcodes and coordinates I/O timing across the system bus.',
        explanation: 'Incorrect. The ALU only performs arithmetic (add, subtract, multiply, divide) and logical (AND, OR, NOT, comparison) operations on register operands; it does not fetch or decode instructions.',
      },
      {
        id: 'B',
        text: 'Control Unit (CU), which acts as the nerve center by fetching instructions, decoding them, and issuing timing and control signals to coordinate Memory, ALU, and I/O.',
        explanation: 'Correct. The Control Unit fetches instructions from primary memory, decodes their operation codes, and generates synchronized control signals to orchestrate Input, Memory, ALU, and Output units.',
      },
      {
        id: 'C',
        text: 'Memory Unit, which translates human-readable input into binary control signals and executes instructions directly.',
        explanation: 'Incorrect. The Memory Unit stores active instructions and data (primary RAM/ROM) and archival files (secondary HDD/SSD), while input conversion is handled by the Input Unit.',
      },
      {
        id: 'D',
        text: 'Input/Output Interface Unit, which decodes arithmetic instructions and directs ALU registers during program execution.',
        explanation: 'Incorrect. Input and Output units bridge external peripherals and binary internal formats; instruction decoding and execution sequencing belong exclusively to the Control Unit.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'A digital computer system is structured around five interconnected functional units linked via a shared system bus: Input Unit, Memory Unit, Arithmetic and Logic Unit (ALU), Control Unit (CU), and Output Unit.',
      keyPoints: [
        'Input Unit: Accepts coded data and program instructions from external peripherals (keyboard, mouse, scanner) and converts them into internal binary representations sent to Memory or CPU.',
        'Memory Unit: Stores instructions and data. Primary memory (RAM/ROM) offers fast, direct CPU access to active programs, while secondary storage (SSD/HDD) provides high-capacity non-volatile persistence.',
        'Arithmetic and Logic Unit (ALU): Executes all arithmetic computations (addition, subtraction, multiplication, division) and bitwise/logical operations (AND, OR, NOT, XOR, comparisons) on operands held in CPU registers.',
        'Control Unit (CU): Acts as the nerve center of the computer. It fetches instructions sequentially from memory, decodes opcodes, and generates synchronized timing and control signals to direct data flow between all units.',
        'Output Unit: Converts processed binary results from memory/CPU into human-readable form via output devices such as monitors, printers, or actuators.',
      ],
      examTip: 'Always draw a clean block diagram showing CPU (Control Unit + ALU + Registers) interacting bidirectionally with Memory and connecting Input → Memory/CPU → Output via the System Bus.',
    },
    rubricPoints: [
      'Names all 5 functional units (Input, Memory, ALU, CU, Output)',
      'Distinguishes primary vs. secondary memory roles',
      'Explains CU as instruction fetch/decode/timing coordinator',
      'Describes system bus interconnection between units',
    ],
  },
  {
    id: 'coa-u1-q2',
    subjectId: 'coa',
    unitNumber: 1,
    questionNumber: 2,
    topic: 'System Bus Architecture (Address, Data, Control)',
    tag: 'Conceptual',
    examPrompt: 'What is a bus? Compare and contrast Address Bus, Data Bus, and Control Bus.',
    quizStem: 'A computer system has a 24-bit Address Bus and a 32-bit Data Bus. Which statement accurately characterizes the directionality and architectural effect of these buses?',
    options: [
      {
        id: 'A',
        text: 'The Address Bus is unidirectional (CPU to Memory/I/O) enabling up to 2^24 addressable locations, while the Data Bus is bidirectional and transfers 32-bit words per cycle.',
        explanation: 'Correct. The CPU drives addresses unidirectionally onto the Address Bus (width n yields 2^n addressable locations), while the Data Bus carries data/instructions bidirectionally and defines word transfer width.',
      },
      {
        id: 'B',
        text: 'The Address Bus is bidirectional so memory can assign addresses to the CPU, and the Data Bus is unidirectional from memory to ALU.',
        explanation: 'Incorrect. Memory never originates addresses to the CPU in normal operation (Address Bus is unidirectional), and the CPU both reads from and writes to memory over a bidirectional Data Bus.',
      },
      {
        id: 'C',
        text: 'The Address Bus determines word size per transfer cycle, whereas the Data Bus width determines the maximum addressable RAM capacity (2^32 locations).',
        explanation: 'Incorrect. This reverses their roles: Address Bus width determines addressable memory space (2^n), while Data Bus width determines word size transferred per cycle.',
      },
      {
        id: 'D',
        text: 'The Control Bus is purely unidirectional from Memory to CPU and carries 32-bit operands alongside clock signals.',
        explanation: 'Incorrect. The Control Bus is bidirectional as a group (individual lines like Read, Write, Clock, IRQ are unidirectional) and typically has 4–10 timing/control lines, never operand data.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A bus is a shared communication pathway consisting of parallel conducting lines used to transmit binary addresses, data, and control signals among CPU, memory, and I/O modules.',
      keyPoints: [
        'Address Bus carries memory or I/O port addresses generated by the CPU (or active bus master like DMA). With n lines, the system can address 2^n unique locations.',
        'Data Bus transfers actual binary instructions and operands back and forth between CPU, memory, and I/O devices. Wider data buses (32-bit, 64-bit) increase throughput per clock cycle.',
        'Control Bus carries timing and synchronization signals (Memory Read, Memory Write, I/O Read/Write, Bus Request, Bus Grant, Interrupt Request, Clock) that govern bus access and prevent contention.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Address Bus', 'Data Bus', 'Control Bus'],
        rows: [
          ['Function', 'Carries memory/I/O addresses from CPU', 'Carries actual data & instructions', 'Carries timing & control signals (Read, Write, Clock, IRQ)'],
          ['Direction', 'Unidirectional (CPU -> Memory/I/O)', 'Bidirectional (CPU <-> Memory/I/O)', 'Bidirectional overall (individual lines unidirectional)'],
          ['Width Effect', 'Determines max addressable memory (2^n locations)', 'Determines word size transferred per cycle', 'Typically 4-10 lines depending on architecture'],
        ],
      },
      examTip: 'Present the Address/Data/Control comparison in a neat 3-column table highlighting Function, Direction, and Width Effect for full marks.',
    },
    rubricPoints: [
      'Defines system bus as shared parallel lines',
      'States directionality accurately for all three buses',
      'Links Address Bus width to 2^n addressable locations',
      'Links Data Bus width to word size and lists Control Bus signals',
    ],
  },
  {
    id: 'coa-u1-q3',
    subjectId: 'coa',
    unitNumber: 1,
    questionNumber: 3,
    topic: 'Bus Arbitration (Daisy Chaining vs. Centralized Parallel)',
    tag: 'Conceptual',
    examPrompt: 'What is bus arbitration? Explain Daisy Chaining and Centralized Parallel arbitration schemes.',
    quizStem: 'Why does Centralized Parallel (Independent Request) bus arbitration outperform Daisy Chaining in large high-speed systems?',
    options: [
      {
        id: 'A',
        text: 'Centralized Parallel eliminates the central arbiter entirely and connects all masters on a single serial Bus Grant wire.',
        explanation: 'Incorrect. That describes Daisy Chaining (single serial BG wire), except both schemes use a central bus arbiter.',
      },
      {
        id: 'B',
        text: 'Centralized Parallel gives each bus master dedicated BR_i and BG_i lines to the arbiter, enabling fast arbitration with flexible priority (rotating/round-robin) and avoiding serial propagation delay and starvation.',
        explanation: 'Correct. Dedicated request/grant lines allow immediate parallel evaluation by the central arbiter using fixed, rotating, or round-robin policies, removing Daisy Chaining’s serial delay and single-point failure risk.',
      },
      {
        id: 'C',
        text: 'Centralized Parallel requires fewer physical wires and simpler arbiter logic than Daisy Chaining.',
        explanation: 'Incorrect. Centralized Parallel actually requires significantly more wires (2 lines per device) and more complex priority-encoder arbiter hardware than Daisy Chaining.',
      },
      {
        id: 'D',
        text: 'Daisy Chaining allows multiple devices to transmit data on the shared bus simultaneously, which causes data collisions.',
        explanation: 'Incorrect. Daisy Chaining enforces mutual exclusion via the Bus Busy (BBSY) line; its actual drawbacks are fixed physical priority (starvation of lower-priority devices), propagation delay, and failure if an intermediate device fails.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Bus Arbitration is the hardware protocol that resolves simultaneous bus access requests from multiple bus masters (CPU, DMA controllers, IOPs) so that only one master controls the shared bus at any instant.',
      keyPoints: [
        'Daisy Chaining: All devices share a single common Bus Request (BR) line and Bus Busy (BBSY) line. When BR is asserted, the arbiter sends Bus Grant (BG) serially starting from the physically closest (highest-priority) device. A requesting device blocks BG and asserts BBSY; a non-requesting device forwards BG downstream.',
        'Daisy Chaining Pros & Cons: Very simple and low hardware/wiring cost; however, priority is strictly fixed by physical position (causing starvation of distant devices), suffers serial BG propagation delay, and breaks completely if one device in the chain fails.',
        'Centralized Parallel (Independent Request): Each device connects directly to the central arbiter with its own pair of dedicated BR_i and BG_i lines. The arbiter decodes all active requests in parallel and asserts a single BG_i according to fixed priority, rotating priority, or round-robin logic.',
        'Centralized Parallel Pros & Cons: Very fast response time, immune to single-device chain breaks, and supports fair dynamic priorities; however, it requires many control lines and complex arbiter circuitry.',
      ],
      examTip: 'Include signal names BR, BG, and BBSY explicitly and mention starvation + single-point failure as the two classic drawbacks of Daisy Chaining.',
    },
    rubricPoints: [
      'Defines bus arbitration and bus masters',
      'Explains Daisy Chaining BR/BG/BBSY serial flow + pros/cons',
      'Explains Centralized Parallel BR_i/BG_i lines + flexible priority policies',
      'Contrasts wiring complexity vs. speed/fairness',
    ],
  },
  {
    id: 'coa-u1-q4',
    subjectId: 'coa',
    unitNumber: 1,
    questionNumber: 4,
    topic: 'Processor Organization & Register vs. Memory Stack',
    tag: 'Conceptual',
    examPrompt: 'Explain processor organization (General Register Organization and Stack Organization). Differentiate between Register Stack and Memory Stack.',
    quizStem: 'How does a Register Stack differ from a Memory Stack in capacity, execution speed, and typical Stack Pointer (SP) movement on PUSH?',
    options: [
      {
        id: 'A',
        text: 'Register Stack lives in reserved RAM with flexible capacity and decrements SP on PUSH, whereas Memory Stack uses finite CPU registers.',
        explanation: 'Incorrect. This swaps the two definitions: Register Stack uses finite CPU registers, while Memory Stack resides in main memory (RAM).',
      },
      {
        id: 'B',
        text: 'Register Stack uses a finite set of fast CPU registers (small fixed capacity, no memory access delay, SP typically increments on PUSH), whereas Memory Stack uses a RAM region (large flexible capacity, slower due to memory cycles, SP typically decrements on PUSH).',
        explanation: 'Correct. Register Stacks provide single-cycle speed within a small fixed register file (e.g., 64 words) and increment SP on PUSH, while Memory Stacks grow downward in RAM (decrementing SP on PUSH) with far larger capacity at RAM latency.',
      },
      {
        id: 'C',
        text: 'Both Register Stack and Memory Stack require 3-address instructions to specify source and destination registers explicitly.',
        explanation: 'Incorrect. Stack Organization uses 0-address instructions (PUSH, POP, ADD) that implicitly operate on the top elements pointed to by SP; 3-address instructions belong to General Register Organization.',
      },
      {
        id: 'D',
        text: 'Memory Stack operates on FIFO order using a Queue Pointer, while Register Stack operates on LIFO order.',
        explanation: 'Incorrect. Both Register Stack and Memory Stack strictly obey LIFO (Last-In, First-Out) semantics using a Stack Pointer (SP).',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'CPU internal architecture is commonly organized as General Register Organization (explicit registers routed via MUXes to an ALU) or Stack Organization (LIFO implicit operand stack controlled by SP).',
      keyPoints: [
        'General Register Organization: Contains general-purpose registers (R1–R7) feeding two multiplexers (MUX A, MUX B) that select ALU operands, plus a destination decoder writing results back to a target register (e.g., R1 <- R2 + R3) in a single clock cycle without accessing RAM.',
        'Stack Organization: Operates on LIFO (Last-In, First-Out) order using a Stack Pointer (SP) register. Arithmetic instructions are 0-address (ADD, SUB, MUL) because operands are implicitly popped from the top of the stack and results pushed back.',
        'Register Stack handles overflow/underflow using FULL and EMTY flags across a fixed register bank (e.g., 64 words), whereas Memory Stack partitions main RAM alongside Program and Data segments.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Register Stack', 'Memory Stack'],
        rows: [
          ['Location', 'Finite set of on-chip CPU registers', 'Reserved portion of Main Memory (RAM)'],
          ['Capacity', 'Small and fixed (e.g., 64 words)', 'Large and flexible (limited by RAM)'],
          ['Speed', 'Very fast (no memory bus access)', 'Slower (requires memory read/write cycles)'],
          ['SP Direction', 'SP increments on PUSH, decrements on POP', 'Typically decrements on PUSH, increments on POP'],
        ],
      },
      examTip: 'Mention the 14-bit control word (SELA, SELB, SELD, OPR) for General Register Organization and include the 4-row Register Stack vs. Memory Stack table.',
    },
    rubricPoints: [
      'Explains General Register Organization (MUX A, MUX B, Decoder, ALU)',
      'Explains Stack Organization (LIFO, SP, 0-address instructions)',
      'Compares Location, Capacity, Speed, and SP Direction in a table',
    ],
  },
  {
    id: 'coa-u1-q5',
    subjectId: 'coa',
    unitNumber: 1,
    questionNumber: 5,
    topic: 'Effective Address & Addressing Modes',
    tag: 'Conceptual',
    examPrompt: 'What is an effective address? Explain different types of addressing modes with suitable examples.',
    quizStem: 'Which addressing mode computes the Effective Address as EA = PC + A to support position-independent branching, and which computes EA = A + XR for array traversal?',
    options: [
      {
        id: 'A',
        text: 'Indirect Addressing computes EA = PC + A, and Immediate Addressing computes EA = A + XR.',
        explanation: 'Incorrect. Indirect Addressing uses EA = M[A] (double memory lookup), and Immediate Addressing embeds the operand directly inside the instruction without computing a memory EA.',
      },
      {
        id: 'B',
        text: 'Relative Addressing computes EA = PC + A for branching, and Indexed Addressing computes EA = A + Index Register (XR) for array traversal.',
        explanation: 'Correct. PC-Relative addressing adds the signed address offset A to the Program Counter (PC) for relocatable branches, while Indexed addressing adds an Index Register (XR) to base address A to step through arrays.',
      },
      {
        id: 'C',
        text: 'Direct Addressing computes EA = PC + A, and Register Indirect computes EA = A + XR.',
        explanation: 'Incorrect. Direct (Absolute) Addressing sets EA = A directly, and Register Indirect sets EA = M[R] where the register itself stores the memory address.',
      },
      {
        id: 'D',
        text: 'Auto-Increment computes EA = PC + A, and Register Direct computes EA = A + XR.',
        explanation: 'Incorrect. Auto-Increment uses register indirect then increments the register automatically; Register Direct specifies a CPU register containing the operand directly (EA = R).',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'The Effective Address (EA) is the final physical or logical memory address where the actual operand resides after applying the rule specified by the instruction’s addressing mode field.',
      keyPoints: [
        'Immediate Mode: Operand value is embedded directly inside the instruction (e.g., ADD #5). Fastest mode—zero memory fetches for operand.',
        'Direct (Absolute) Mode: Address field A directly holds the effective address (EA = A). One memory fetch retrieves the operand.',
        'Indirect Mode: Address field A points to a memory cell containing the operand’s address (EA = M[A]). Requires two memory accesses; supports pointers.',
        'Register Direct Mode: Operand resides inside a named CPU register (EA = R). Very fast, short instruction width.',
        'Register Indirect Mode: Named register holds the memory address of the operand (EA = M[R]).',
        'PC-Relative Mode: EA = PC + A. Ideal for branch targets and relocatable code.',
        'Indexed Mode: EA = A + XR (Index Register). Designed for iterating through contiguous arrays and tables.',
        'Auto-Increment / Auto-Decrement Mode: Behaves like Register Indirect and automatically increments or decrements the pointer register for loops and stacks.',
      ],
      examTip: 'Always write the exact EA equation next to every addressing mode (EA = A, EA = M[A], EA = PC + A, EA = A + XR) plus one concrete use case.',
    },
    rubricPoints: [
      'Defines Effective Address (EA)',
      'Explains Immediate, Direct, and Indirect modes with EA equations',
      'Explains Register Direct, Register Indirect, Relative, Indexed, and Auto-Inc/Dec',
    ],
  },
  {
    id: 'coa-u1-q6',
    subjectId: 'coa',
    unitNumber: 1,
    questionNumber: 6,
    topic: 'Common Bus System (MUX vs. 3-State Buffers)',
    tag: 'Numerical',
    examPrompt: 'Draw and explain a common bus system using multiplexers or 3-state buffers and a decoder.',
    quizStem: 'To construct a multiplexer-based common bus system for 8 registers of 16 bits each, what hardware configuration is required?',
    options: [
      {
        id: 'A',
        text: '8 multiplexers of size 16x1 with 4 select lines (S3, S2, S1, S0).',
        explanation: 'Incorrect. This swaps k (number of registers) and n (bits per register). Each bus bit line needs one MUX selecting from k registers, not n bits.',
      },
      {
        id: 'B',
        text: '16 multiplexers of size 8x1 with 3 select lines (S2, S1, S0), since k = 8 registers of n = 16 bits need n MUXes of size k x 1 and log2(k) select lines.',
        explanation: 'Correct. Each of the 16 bit positions has its own 8x1 MUX choosing bit i from one of the 8 registers, controlled simultaneously by log2(8) = 3 select lines.',
      },
      {
        id: 'C',
        text: '16 multiplexers of size 4x1 with 2 select lines and a 3-state buffer on every select line.',
        explanation: 'Incorrect. A 4x1 MUX can only select among 4 registers, not 8 registers.',
      },
      {
        id: 'D',
        text: 'A single 8x1 multiplexer time-shared across all 16 bits with 16 decoders.',
        explanation: 'Incorrect. A parallel common bus transfers all 16 bits simultaneously, requiring 16 parallel 8x1 multiplexers (or 16 bus lines driven by 3-state buffers enabled by one 3x8 decoder).',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'A common bus system interconnects k registers of n bits each without requiring point-to-point wiring between every pair of registers. It can be implemented using either multiplexers or 3-state buffers with a decoder.',
      keyPoints: [
        'Multiplexer-Based Common Bus: Requires n multiplexers (one per bit line of the bus), each of size k x 1 (one input from each of the k registers), controlled by log2(k) common select lines.',
        'Example Sizing: For 8 registers of 16 bits each -> 16 multiplexers of size 8x1 and log2(8) = 3 select lines (S2, S1, S0).',
        '3-State Buffer & Decoder Bus: A 3-state (tri-state) buffer has three output states: Logic 0, Logic 1, and High-Impedance (Z, electrically disconnected).',
        'Operation with Decoder: Every bit output of each register passes through a 3-state buffer tied to the shared bus line. A single 3x8 decoder activates the control input of at most ONE register at a time so only that register drives the bus while all other 7 registers remain in High-Impedance (Z) state, preventing short circuits.',
      ],
      examTip: 'State the general rule explicitly: k registers of n bits -> n MUXes of size k x 1 + log2(k) select lines, and explain High-Impedance (Z) state clearly.',
    },
    rubricPoints: [
      'Derives MUX count = n, size = k x 1, select lines = log2(k)',
      'Works out concrete 8-register 16-bit example',
      'Explains 3-state buffer (0, 1, High-Z) and 3x8 decoder mutual exclusion',
    ],
  },
  {
    id: 'coa-u1-q7',
    subjectId: 'coa',
    unitNumber: 1,
    questionNumber: 7,
    topic: 'Register Transfer Language & Memory Read/Write',
    tag: 'Conceptual',
    examPrompt: 'Explain the process of data transfer between registers, buses, and memory units (including memory read and write operations).',
    quizStem: 'In Register Transfer Language (RTL), which pair of micro-operations accurately specifies a Memory Read followed by a Memory Write using Address Register (AR) and Data Register (DR)?',
    options: [
      {
        id: 'A',
        text: 'Memory Read: M[AR] <- DR; Memory Write: DR <- M[AR].',
        explanation: 'Incorrect. This reverses the transfer arrows: M[AR] <- DR writes data into memory, whereas DR <- M[AR] reads data from memory.',
      },
      {
        id: 'B',
        text: 'Memory Read: DR <- M[AR] (after placing address in MAR and asserting Read); Memory Write: M[AR] <- DR (after placing address in MAR, data in MDR, and asserting Write).',
        explanation: 'Correct. During a Read, the CPU loads MAR and asserts Read so memory places M[AR] onto the data bus into DR/MDR; during a Write, the CPU loads MAR and DR and asserts Write so memory stores DR at M[AR].',
      },
      {
        id: 'C',
        text: 'Memory Read: AR <- M[DR]; Memory Write: DR <- M[PC].',
        explanation: 'Incorrect. Memory is indexed by the Address Register (AR/MAR), never by the Data Register (DR).',
      },
      {
        id: 'D',
        text: 'Memory Read: PC <- DR; Memory Write: MAR <- PC + 1.',
        explanation: 'Incorrect. Those expressions describe program counter updates, not data movement between memory cells and MDR.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Data movement inside a computer is formally described using Register Transfer Language (RTL), where a control function gates a register transfer on a clock edge, e.g., P: R2 <- R1.',
      keyPoints: [
        'Conditional Register Transfer: P: R2 <- R1 means when control signal P = 1, the contents of R1 are copied into R2 on the next clock transition without altering R1.',
        'Bus Transfer: R2 <- BUS, BUS <- R1 transfers data over the common bus by selecting R1 onto the bus and asserting the Load (LD) input of R2.',
        'Memory Read Operation (DR <- M[AR]): Step 1: CPU loads target memory address into Memory Address Register (MAR/AR). Step 2: Control Unit asserts the Read control signal on the Control Bus. Step 3: Memory decodes MAR and places the stored word onto the Data Bus, which is latched into the Memory Data Register (MDR/DR).',
        'Memory Write Operation (M[AR] <- DR): Step 1: CPU loads destination address into MAR and data word into MDR/DR. Step 2: Control Unit asserts the Write control signal. Step 3: Memory decodes MAR and stores the word from the Data Bus into location M[AR].',
      ],
      examTip: 'Always show the RTL notation (P: R2 <- R1, DR <- M[AR], M[AR] <- DR) and clearly mention MAR, MDR, and Read/Write control signals.',
    },
    rubricPoints: [
      'Defines RTL conditional transfer syntax (P: R2 <- R1)',
      'Details Memory Read sequence and RTL (DR <- M[AR])',
      'Details Memory Write sequence and RTL (M[AR] <- DR)',
    ],
  },

  // UNIT 2
  {
    id: 'coa-u2-q1',
    subjectId: 'coa',
    unitNumber: 2,
    questionNumber: 1,
    topic: "Booth's Signed Multiplication Algorithm",
    tag: 'Numerical',
    examPrompt: "Explain Booth's Algorithm for signed binary multiplication. Show the step-by-step multiplication of two signed numbers (e.g., (+13) x (-15)).",
    quizStem: "In Booth's multiplication algorithm using 5-bit 2's complement for (+13) x (-15), what action is taken when Q0 Q_-1 = 10, and what is the final 10-bit signed product AQ?",
    options: [
      {
        id: 'A',
        text: 'When Q0 Q_-1 = 10, perform A <- A + M followed by Logical Shift Right; final product is 0011000011 (+195).',
        explanation: 'Incorrect. Q0 Q_-1 = 10 triggers subtraction (A <- A - M), Booth uses Arithmetic Shift Right (preserving sign bit), and (+13) x (-15) must be negative (-195).',
      },
      {
        id: 'B',
        text: 'When Q0 Q_-1 = 10, perform A <- A - M followed by Arithmetic Shift Right (ASR) on (A, Q, Q_-1); final 10-bit 2s complement product AQ = 1100111101 (-195).',
        explanation: 'Correct. 10 marks the start of a string of 1s so Booth subtracts M (A <- A - M) and applies ASR. After 5 iterations with M = 01101 (+13) and Q = 10001 (-15), AQ = 1100111101_2 whose 2s complement is 0011000011_2 = 195, giving -195.',
      },
      {
        id: 'C',
        text: 'When Q0 Q_-1 = 10, perform no arithmetic operation and shift left; final product AQ = 1100111101 (-195).',
        explanation: 'Incorrect. No arithmetic operation occurs only when Q0 Q_-1 is 00 or 11, and Booth always shifts right (ASR), never left.',
      },
      {
        id: 'D',
        text: 'When Q0 Q_-1 = 10, perform A <- A - M followed by ASR; final 10-bit product AQ = 1100000101 (-251).',
        explanation: 'Incorrect. The rule is right, but (+13) x (-15) = -195, whose 10-bit 2s complement representation is 1100111101_2, not 1100000101_2.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: "Booth's Algorithm multiplies two signed binary numbers directly in 2's complement representation without needing separate sign corrections, accelerating multiplication by skipping consecutive runs of 1s and 0s.",
      keyPoints: [
        'Initialization: Set Accumulator A = 0 (n bits), extra bit Q_-1 = 0, Multiplicand M (n-bit 2s complement), Multiplier Q (n-bit 2s complement), and Counter = n.',
        'Decision Rule on pair (Q0, Q_-1): If 10 -> A <- A - M; If 01 -> A <- A + M; If 00 or 11 -> Do no add/subtract.',
        'Shift Step: Perform an Arithmetic Shift Right (ASR) on combined register [A, Q, Q_-1] (sign bit of A is duplicated into MSB of A, LSB of A moves to MSB of Q, LSB of Q moves to Q_-1). Decrement Count until 0.',
        'Verification: (+13) = 01101, (-13) = -M = 10011, (-15) = 10001. Final AQ = 1100111101_2. Taking 2s complement gives 0011000011_2 = 195, hence result = -195.',
      ],
      comparisonTable: {
        headers: ['Step', 'Operation', 'A (5-bit)', 'Q (5-bit)', 'Q_-1'],
        rows: [
          ['Init', 'Initialize registers', '00000', '10001', '0'],
          ['1', 'Q0Q_-1 = 10 -> A = A - M; ASR', '11001', '11000', '1'],
          ['2', 'Q0Q_-1 = 01 -> A = A + M; ASR', '00011', '01100', '0'],
          ['3', 'Q0Q_-1 = 00 -> ASR only', '00001', '10110', '0'],
          ['4', 'Q0Q_-1 = 00 -> ASR only', '00000', '11011', '0'],
          ['5', 'Q0Q_-1 = 10 -> A = A - M; ASR', '11001', '11101', '1'],
        ],
      },
      examTip: 'Always double-check bit width before starting: to represent -16 or -15 in 2s complement you need at least 5 bits (range -16 to +15), and verify final AQ by converting back to decimal.',
    },
    rubricPoints: [
      'States initialization (A=0, Q_-1=0, M, -M, Q, Count=n)',
      'Lists all four (Q0, Q_-1) cases correctly (10, 01, 00, 11)',
      'Completes all 5 trace iterations with accurate ASR sign extension',
      'Converts final 2s complement AQ back to -195 to verify',
    ],
  },
  {
    id: 'coa-u2-q2',
    subjectId: 'coa',
    unitNumber: 2,
    questionNumber: 2,
    topic: 'Carry Look-Ahead (CLA) Adder vs. Ripple Carry Adder',
    tag: 'Proof & Derivation',
    examPrompt: 'Explain the principle and derivation of a Carry Look-Ahead (CLA) Adder. Design a 4-bit CLA adder and compare its performance with a Ripple Carry Adder.',
    quizStem: 'In a Carry Look-Ahead (CLA) Adder defined by Gi = Ai·Bi and Pi = Ai ⊕ Bi, what is the expanded parallel carry equation for C3 and the asymptotic gate delay complexity?',
    options: [
      {
        id: 'A',
        text: 'C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0, achieving O(1) constant carry propagation delay at the cost of wider AND/OR gates.',
        explanation: 'Correct. Recursively substituting Ci+1 = Gi + PiCi yields C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0 directly from primary inputs and C0 in two logic levels (O(1) delay).',
      },
      {
        id: 'B',
        text: 'C3 = G2 · P2 · G1 · C0, achieving O(n) linear carry delay identical to a Ripple Carry Adder.',
        explanation: 'Incorrect. Carries are ORed (sum of generate and propagated terms), not purely ANDed, and the whole purpose of CLA is eliminating O(n) ripple delay.',
      },
      {
        id: 'C',
        text: 'C3 = P2 + G2P1 + G2G1P0 + G2G1G0C0, requiring less hardware than a Ripple Carry Adder.',
        explanation: 'Incorrect. This swaps Gi (generate) and Pi (propagate) roles; furthermore, CLA requires more gate hardware (higher fan-in AND/OR gates) than RCA.',
      },
      {
        id: 'D',
        text: 'C3 = G3 + P3G2 + P3P2G1 + P3P2P1C0, with sum computed as Si = Gi ⊕ Ci.',
        explanation: 'Incorrect. C3 depends on stages 0, 1, and 2 (not G3/P3 which belong to C4), and the sum bit is Si = Pi ⊕ Ci, not Gi ⊕ Ci.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A Ripple Carry Adder (RCA) suffers from O(n) linear propagation delay because stage i must wait for Ci from stage i-1. A Carry Look-Ahead (CLA) Adder eliminates this bottleneck by computing all carries simultaneously directly from inputs A, B, and C0.',
      keyPoints: [
        'Define two per-bit signals: Carry Generate Gi = Ai · Bi (creates a carry regardless of Ci) and Carry Propagate Pi = Ai ⊕ Bi (passes incoming carry Ci to Ci+1).',
        'Recursive carry relation: Ci+1 = Gi + Pi·Ci, and Sum output: Si = Pi ⊕ Ci.',
        'Expanding for a 4-bit CLA computes C1, C2, C3, and C4 in parallel using a 2-level AND-OR Carry Look-Ahead Generator.',
        'Performance Trade-off: CLA achieves O(1) constant gate delay (dramatically faster for 32/64-bit ALUs) at the expense of increased hardware complexity and wider fan-in gates; RCA is minimal and cheap but slow.',
      ],
      workedExample: `Carry Equations (4-bit CLA):\nC1 = G0 + P0·C0\nC2 = G1 + P1·G0 + P1·P0·C0\nC3 = G2 + P2·G1 + P2·P1·G0 + P2·P1·P0·C0\nC4 = G3 + P3·G2 + P3·P2·G1 + P3·P2·P1·G0 + P3·P2·P1·P0·C0\nSum: Si = Pi ⊕ Ci`,
      examTip: 'Derive C1 through C4 step-by-step from Ci+1 = Gi + PiCi, and note that 16-bit or 64-bit adders cascade 4-bit CLA blocks to keep gate fan-in practical.',
    },
    rubricPoints: [
      'Defines Gi = Ai·Bi and Pi = Ai ⊕ Bi accurately',
      'Derives expanded equations for C1, C2, C3, C4 and Si = Pi ⊕ Ci',
      'Compares O(1) delay vs. O(n) RCA delay and hardware fan-in trade-off',
    ],
  },
  {
    id: 'coa-u2-q3',
    subjectId: 'coa',
    unitNumber: 2,
    questionNumber: 3,
    topic: 'IEEE-754 Floating-Point Standard',
    tag: 'Numerical',
    examPrompt: 'Explain the IEEE-754 standard for floating-point representation (Single and Double precision). Represent (85.125)_10 in 32-bit IEEE-754 format.',
    quizStem: 'What is the exact 32-bit Single Precision IEEE-754 representation (Sign | Biased Exponent | Mantissa) of the decimal number (85.125)_10?',
    options: [
      {
        id: 'A',
        text: '0 | 10000101 | 01010100100000000000000 (S=0, E = 6 + 127 = 133, Mantissa from 1.010101001 x 2^6).',
        explanation: 'Correct. 85 = 1010101_2 and 0.125 = 0.001_2 -> 1010101.001_2 = 1.010101001 x 2^6. Positive -> S = 0; Biased Exponent = 6 + 127 = 133 = 10000101_2; 23-bit mantissa drops the implicit leading 1.',
      },
      {
        id: 'B',
        text: '0 | 10000100 | 10101010010000000000000 (E = 132, keeping the leading 1 inside the mantissa).',
        explanation: 'Incorrect. Two errors here: the exponent is 6 (so 6 + 127 = 133, not 132), and IEEE-754 uses an implicit/hidden leading 1 that is NOT stored in the 23-bit mantissa.',
      },
      {
        id: 'C',
        text: '1 | 10000101 | 01010100100000000000000 (S=1 for positive numbers, Bias = 127).',
        explanation: 'Incorrect. In IEEE-754, Sign bit S = 0 represents positive numbers and S = 1 represents negative numbers.',
      },
      {
        id: 'D',
        text: '0 | 10000000101 | 01010100100000000000000 (using 11-bit exponent Bias = 1023 in 32-bit format).',
        explanation: 'Incorrect. An 11-bit exponent with Bias = 1023 belongs to 64-bit Double Precision, not 32-bit Single Precision (which uses 8-bit exponent and Bias = 127).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'The IEEE-754 standard encodes floating-point numbers as (-1)^S x (1.M) x 2^(E - Bias), guaranteeing uniform precision and portability across processors.',
      keyPoints: [
        'Single Precision (32-bit): 1-bit Sign (S), 8-bit Biased Exponent (E, Bias = 127), 23-bit Mantissa/Significand (M) with an implicit leading 1.',
        'Double Precision (64-bit): 1-bit Sign (S), 11-bit Biased Exponent (E, Bias = 1023), 52-bit Mantissa (M).',
        'Special encodings: E = 0 with M = 0 represents +/-0; E = all 1s with M = 0 represents +/-Infinity; E = all 1s with M != 0 represents NaN.',
      ],
      workedExample: `Represent (85.125)_10 in 32-bit IEEE-754:\n1. Sign bit (positive): S = 0\n2. Binary conversion: 85 = 1010101_2, 0.125 = 0.001_2 -> 1010101.001_2\n3. Normalize: 1.010101001 x 2^6  (True Exponent = 6)\n4. Biased Exponent: E = 6 + 127 = 133 = 10000101_2\n5. Mantissa (23 bits, drop leading 1): 01010100100000000000000\nFinal 32-bit word: 0 | 10000101 | 01010100100000000000000`,
      examTip: 'Show all 5 conversion steps clearly and group the final 32 bits as S | E (8 bits) | M (23 bits) — optionally also give the hex value (0x42AA4000).',
    },
    rubricPoints: [
      'States IEEE-754 formula (-1)^S x (1.M) x 2^(E - Bias)',
      'Gives bit allocations for both 32-bit (1/8/23, Bias 127) and 64-bit (1/11/52, Bias 1023)',
      'Converts integer and fractional parts to binary and normalizes properly',
      'Computes biased exponent and omits implicit leading 1 in mantissa',
    ],
  },
  {
    id: 'coa-u2-q4',
    subjectId: 'coa',
    unitNumber: 2,
    questionNumber: 4,
    topic: 'Combinational Array Multiplier',
    tag: 'Numerical',
    examPrompt: 'Explain the working of an Array Multiplier with a diagram and multiply two binary numbers (e.g., 1101 x 1011).',
    quizStem: 'For an n x n unsigned combinational Array Multiplier, what exact component counts are required, and what is the product of 1101_2 x 1011_2?',
    options: [
      {
        id: 'A',
        text: 'n^2 AND gates, n(n - 2) Full Adders, and n Half Adders; 1101_2 (13) x 1011_2 (11) = 10001111_2 (143_10).',
        explanation: 'Correct. Every bit pair a_i·b_j uses one AND gate (n^2 total), and summing the partial product rows requires n Half Adders and n(n - 2) Full Adders (for 4x4: 16 AND, 4 HA, 8 FA). 13 x 11 = 143 = 10001111_2.',
      },
      {
        id: 'B',
        text: '2n AND gates and n^2 Half Adders; 1101_2 x 1011_2 = 10010001_2 (145_10).',
        explanation: 'Incorrect. Only 2n AND gates cannot produce all n^2 partial products, and 13 x 11 is 143 (10001111_2), not 145.',
      },
      {
        id: 'C',
        text: 'n^2 XOR gates and n Full Adders; 1101_2 x 1011_2 = 10001101_2 (141_10).',
        explanation: 'Incorrect. Partial products are generated by AND gates (a_i·b_j), not XOR gates, and 13 x 11 = 143.',
      },
      {
        id: 'D',
        text: 'n^2 AND gates and zero adders (uses shift registers only); 1101_2 x 1011_2 = 10001111_2.',
        explanation: 'Incorrect. Shift-and-add multipliers use sequential registers; a combinational Array Multiplier explicitly uses an array of Half and Full Adders to sum partial products simultaneously.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'An Array Multiplier is a regular, purely combinational hardware circuit that multiplies two unsigned n-bit binary numbers in parallel without sequential clock cycles or shift registers.',
      keyPoints: [
        'Partial Product Generation: Uses n^2 two-input AND gates to compute every bit product p_ij = a_i · b_j simultaneously.',
        'Partial Product Accumulation: Arranges rows of Half Adders (HA) and Full Adders (FA) to add shifted partial products diagonally down to the 2n-bit product.',
        'Hardware Count for n x n Multiplier: n^2 AND gates, n Half Adders, and n(n - 2) Full Adders. For a 4x4 multiplier: 16 AND gates, 4 Half Adders, and 8 Full Adders.',
        'Trade-off: Very fast combinational operation with regular VLSI layout, but hardware area grows quadratically O(n^2).',
      ],
      workedExample: `Multiply 1101_2 (13) x 1011_2 (11):\n  Partial Product 0 (b0=1):      1101\n  Partial Product 1 (b1=1):     11010\n  Partial Product 2 (b2=0):    000000\n  Partial Product 3 (b3=1):   1101000\n  -----------------------------------\n  Sum (8-bit product):       10001111_2 = 128 + 8 + 4 + 2 + 1 = 143_10`,
      examTip: 'Memorize the three exact formulas: n^2 AND gates, n Half Adders, and n(n-2) Full Adders, and verify your binary multiplication in decimal.',
    },
    rubricPoints: [
      'Explains combinational partial product generation via AND gates',
      'Gives exact component formulas: n^2 AND, n HA, n(n-2) FA',
      'Shows all 4 partial products and correct binary sum 10001111_2 = 143',
    ],
  },
  {
    id: 'coa-u2-q5',
    subjectId: 'coa',
    unitNumber: 2,
    questionNumber: 5,
    topic: 'Design of an Arithmetic and Logic Unit (ALU)',
    tag: 'Conceptual',
    examPrompt: 'Explain the design of an Arithmetic and Logic Unit (ALU) and describe the various arithmetic and logical operations it performs.',
    quizStem: 'In a standard one-stage ALU design controlled by selection lines (S3, S2, S1, S0) and carry-in (Cin), how are the arithmetic and logic stages combined?',
    options: [
      {
        id: 'A',
        text: 'An Arithmetic Circuit (Full Adder + B-input MUX) and a Logic Circuit (AND, OR, XOR, NOT) run in parallel and feed a final 4x1 multiplexer controlled by mode selection lines, alongside status flags (Z, S, C, V).',
        explanation: 'Correct. A bit-slice ALU evaluates arithmetic and logic circuits concurrently and uses a final output multiplexer (selected by S3, S2) together with shift inputs to choose the result while setting Zero, Sign, Carry, and Overflow flags.',
      },
      {
        id: 'B',
        text: 'The Logic Circuit output must pass serially through the Full Adder before reaching the output bus, making logical operations slower than addition.',
        explanation: 'Incorrect. Arithmetic and logic blocks operate in parallel into a selection MUX so logical operations do not incur carry-chain delay.',
      },
      {
        id: 'C',
        text: 'An ALU uses only a Decoder and ROM table with no Full Adders or status flags.',
        explanation: 'Incorrect. Full Adders form the core of the arithmetic circuit, and status flags (Zero, Sign, Carry, Overflow) are essential for conditional branching.',
      },
      {
        id: 'D',
        text: 'Carry-in (Cin) controls only bitwise XOR and NOT operations, while S0 controls carry propagation.',
        explanation: 'Incorrect. Cin modifies arithmetic operations (e.g., Add vs. Add with Carry, Transfer vs. Increment, 1s complement vs. 2s complement Subtraction) and is ignored by pure logic gates.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'An Arithmetic and Logic Unit (ALU) is a multi-operation combinational circuit organized as n identical 1-bit slices cascaded via carry lines, combining an Arithmetic Circuit, a Logic Circuit, and optional Shifter into a unified output multiplexer.',
      keyPoints: [
        'Arithmetic Circuit: Built around a Full Adder where input A feeds directly and input B passes through a 4x1 MUX supplying B, B\', 0, or 1. Together with Cin (0 or 1), it executes Transfer (A), Increment (A+1), Add (A+B), Add with Carry (A+B+1), Subtract with Borrow (A+B\'), Subtract (A+B\'+1), and Decrement (A-1).',
        'Logic Circuit: Computes bitwise AND, OR, XOR, and Complement (NOT) in parallel and selects one via a 4x1 MUX controlled by S1, S0.',
        'Final Stage Selection: A final 4x1 MUX governed by S3, S2 picks among Arithmetic output, Logic output, Shift-Right, or Shift-Left.',
        'Status Flags Register: Updates Zero (Z=1 if result is 0), Sign (S=MSB of result), Carry (C=carry out of MSB), and Overflow (V = C_n ⊕ C_{n-1}) for conditional branches.',
      ],
      examTip: 'Write a compact function table mapping S3 S2 S1 S0 Cin to at least 8 arithmetic and 4 logic micro-operations—examiners look for that table!',
    },
    rubricPoints: [
      'Describes Arithmetic Circuit (Full Adder + input MUX + Cin)',
      'Describes Logic Circuit (AND, OR, XOR, NOT)',
      'Explains final 4x1 MUX selection lines (S3..S0)',
      'Lists and defines status flags (Zero, Sign, Carry, Overflow)',
    ],
  },
  {
    id: 'coa-u2-q6',
    subjectId: 'coa',
    unitNumber: 2,
    questionNumber: 6,
    topic: 'Signed-Magnitude Division (Restoring Method)',
    tag: 'Conceptual',
    examPrompt: 'Draw the flowchart for the divide operation of two numbers in signed-magnitude form.',
    quizStem: 'In the Restoring Division algorithm for signed-magnitude numbers (Dividend in AQ, Divisor in B), what happens first to detect Divide Overflow and what occurs inside each loop step when A - B < 0?',
    options: [
      {
        id: 'A',
        text: 'Check if A < B for overflow; when A - B < 0, set Q0 = 1 and shift right.',
        explanation: 'Incorrect. Overflow happens when A >= B (quotient would exceed n bits), and when A - B < 0, Q0 must be 0 with A restored (and division always shifts left).',
      },
      {
        id: 'B',
        text: 'First check if A >= B (if so, set DVF = 1 and halt); inside each of n steps, shift AQ left by 1 bit, compute A <- A - B, and if A < 0, set Q0 = 0 and restore A <- A + B (else set Q0 = 1).',
        explanation: 'Correct. Checking A >= B prevents n-bit quotient overflow. Each restoring step shifts AQ left, subtracts B from A, sets Q0 = 0 and adds B back to restore A if negative, or sets Q0 = 1 if non-negative. Quotient sign is Qs ⊕ Bs.',
      },
      {
        id: 'C',
        text: 'Check if B > A for overflow; when A - B < 0, complement Q and exit immediately.',
        explanation: 'Incorrect. B > A is the normal valid condition (no overflow), and negative trial subtraction simply restores A and records quotient bit Q0 = 0 without halting.',
      },
      {
        id: 'D',
        text: 'Skip overflow checking; after n iterations, register A holds the quotient and register Q holds the remainder.',
        explanation: 'Incorrect. Overflow detection (DVF) is mandatory before looping, and at termination Q holds the quotient while A holds the remainder.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Signed-magnitude binary division separates sign calculation (Sign = Qs ⊕ Bs) from magnitude division, using the Restoring Division algorithm over registers A (high dividend/remainder), Q (low dividend/quotient), and B (divisor).',
      keyPoints: [
        'Initialization: Load A = 0 (or upper dividend), Q = Dividend magnitude, B = Divisor magnitude, Count = n, Quotient Sign = Qs ⊕ Bs.',
        'Divide Overflow Check: Test A - B. If A >= B (no borrow), quotient cannot fit in n bits -> set Divide Overflow Flip-Flop DVF = 1 and halt (also catches divide-by-zero). Otherwise restore A and proceed.',
        'Iterative Loop (repeat n times): (1) Shift combined register (A, Q) left by 1 bit; (2) Subtract divisor: A <- A - B; (3) Check sign of A: if A < 0, set Q0 = 0 and restore A <- A + B; else (A >= 0) set Q0 = 1; (4) Decrement Count.',
        'Final Result: After n iterations, Q contains the n-bit Quotient magnitude (with sign Qs ⊕ Bs) and A contains the Remainder (with dividend’s sign).',
      ],
      examTip: 'Clearly highlight the Divide Overflow check box at the top of your flowchart and label Quotient = Q, Remainder = A at the End block.',
    },
    rubricPoints: [
      'States initialization and quotient sign rule Qs ⊕ Bs',
      'Includes Divide Overflow check (A >= B -> DVF = 1)',
      'Shows Shift Left, A <- A - B, conditional Restore (A <- A + B, Q0=0) vs Q0=1',
      'Identifies final Q as quotient and A as remainder',
    ],
  },

  // UNIT 3
  {
    id: 'coa-u3-q1',
    subjectId: 'coa',
    unitNumber: 3,
    questionNumber: 1,
    topic: 'Hardwired vs. Microprogrammed Control Unit',
    tag: 'Conceptual',
    examPrompt: 'Differentiate between Hardwired and Microprogrammed Control Units in tabular format. Explain the design, working, advantages, and disadvantages of a Hardwired Control Unit.',
    quizStem: 'Which architectural comparison accurately distinguishes a Hardwired Control Unit from a Microprogrammed Control Unit?',
    options: [
      {
        id: 'A',
        text: 'Hardwired CU stores microinstructions in Control Memory (ROM), making it flexible and preferred for CISC processors.',
        explanation: 'Incorrect. That describes a Microprogrammed Control Unit, not a Hardwired Control Unit.',
      },
      {
        id: 'B',
        text: 'Hardwired CU generates control signals via fixed combinational/sequential logic gates (decoders, ring counter, logic matrix) for maximum speed in RISC processors, whereas Microprogrammed CU fetches control words from Control Memory (ROM) for easier modification in CISC processors.',
        explanation: 'Correct. Hardwired CUs operate at pure gate-delay speed (ideal for RISC) but require hardware redesign to modify, while Microprogrammed CUs trade speed for ease of updating/debugging complex CISC instruction sets.',
      },
      {
        id: 'C',
        text: 'Microprogrammed CU is faster than Hardwired CU because fetching from ROM takes zero clock cycles.',
        explanation: 'Incorrect. Accessing Control Memory introduces extra fetch/decode latency, making Microprogrammed CUs slower than Hardwired CUs.',
      },
      {
        id: 'D',
        text: 'Hardwired CU cannot decode opcodes or check condition flags; it only operates during DMA transfers.',
        explanation: 'Incorrect. A Hardwired CU explicitly includes an Instruction Register (IR), Instruction Decoder, Ring Counter, Condition Flags, and a Combinational Control Signal Generator.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'The Control Unit generates timed control signals to execute every instruction. It is designed either as a fixed-logic Hardwired circuit or as a ROM-driven Microprogrammed engine.',
      keyPoints: [
        'Hardwired CU Components: (1) Instruction Register (IR) holding current opcode, (2) Instruction Decoder translating opcode into control lines, (3) Ring/Step Counter tracking execution time steps T0, T1, ..., (4) Condition Code Flags (Z, C, N, V), and (5) Combinational Control Signal Generator matrix.',
        'Hardwired Pros & Cons: Fastest possible speed (gate-delay bound) and compact for small RISC ISA; however, complex to design for large instruction sets and very hard to modify or patch bugs without hardware redesign.',
        'Microprogrammed CU: Stores sequences of microinstructions in Control Memory (ROM/WCS). Each machine instruction invokes a microprogram routine, making CISC extensions and debugging straightforward.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Hardwired Control Unit', 'Microprogrammed Control Unit'],
        rows: [
          ['Implementation', 'Fixed combinational & sequential logic gates', 'Control signals stored as microinstructions in ROM'],
          ['Speed', 'Very fast (hardware gate delay only)', 'Slower (control memory fetch delay)'],
          ['Flexibility', 'Difficult to modify; requires hardware redesign', 'Easy to modify/debug by updating microcode'],
          ['Architecture', 'Used in RISC processors', 'Used in CISC processors'],
        ],
      },
      examTip: 'Always list the 5 hardware blocks of a Hardwired Control Unit alongside the 4-row comparison table.',
    },
    rubricPoints: [
      'Tabulates Implementation, Speed, Flexibility, and Architecture',
      'Lists all 5 Hardwired CU components (IR, Decoder, Step Counter, Flags, Logic Matrix)',
      'States advantages and disadvantages of Hardwired design',
    ],
  },
  {
    id: 'coa-u3-q2',
    subjectId: 'coa',
    unitNumber: 3,
    questionNumber: 2,
    topic: 'Instruction Pipelining & Speedup Numerical',
    tag: 'Numerical',
    examPrompt: 'Explain Instruction Pipelining and its stages/types. [Numerical] Given k stages and stage delay t, calculate execution time without pipelining, with pipelining, and the speedup for n instructions.',
    quizStem: 'A 5-stage instruction pipeline (k = 5) has a uniform stage delay of t = 20 ns. For n = 10 instructions, what are the non-pipelined execution time, pipelined execution time, and speedup S?',
    options: [
      {
        id: 'A',
        text: 'Non-pipelined = 1000 ns, Pipelined = 280 ns, Speedup S = 3.57.',
        explanation: 'Correct. Non-pipelined = n x k x t = 10 x 5 x 20 = 1000 ns. Pipelined = (k + n - 1) x t = (5 + 10 - 1) x 20 = 14 x 20 = 280 ns. Speedup S = 1000 / 280 = 3.57.',
      },
      {
        id: 'B',
        text: 'Non-pipelined = 1000 ns, Pipelined = 200 ns, Speedup S = 5.00.',
        explanation: 'Incorrect. 200 ns ignores the (k - 1) pipeline fill cycles. Speedup approaches k = 5 only as n -> infinity; for n = 10, pipelined time is (5 + 10 - 1) x 20 = 280 ns.',
      },
      {
        id: 'C',
        text: 'Non-pipelined = 500 ns, Pipelined = 280 ns, Speedup S = 1.79.',
        explanation: 'Incorrect. Non-pipelined execution takes k x t = 100 ns per instruction, so 10 instructions take 1000 ns, not 500 ns.',
      },
      {
        id: 'D',
        text: 'Non-pipelined = 1000 ns, Pipelined = 300 ns, Speedup S = 3.33.',
        explanation: 'Incorrect. The formula is (k + n - 1) x t = 14 x 20 = 280 ns, not (k + n) x t = 15 x 20 = 300 ns.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Instruction Pipelining divides instruction execution into independent sequential stages separated by latches so multiple instructions overlap in flight simultaneously, increasing instruction throughput.',
      keyPoints: [
        'Classic 5-Stage RISC Pipeline: IF (Instruction Fetch) -> ID (Instruction Decode) -> EX (Execute/ALU) -> MEM (Memory Access) -> WB (Write Back).',
        'Types of Pipelining: (1) Arithmetic Pipelining (divides floating-point/vector math into sub-operations), (2) Instruction Pipelining (overlaps fetch-decode-execute of sequential instructions).',
        'Pipeline Hazards (mention for bonus credit): Structural hazards (hardware conflict), Data hazards (RAW/WAR/WAW dependencies), and Control hazards (branches).',
        'Ideal Speedup Limit: S = (n · k) / (k + n - 1); as n -> infinity, S approaches k (number of stages).',
      ],
      workedExample: `Given: k = 5 stages, t = 20 ns, n = 10 instructions\n(i)  Time without pipelining = n x k x t = 10 x 5 x 20 ns = 1000 ns\n(ii) Time with pipelining    = (k + n - 1) x t = (5 + 10 - 1) x 20 ns = 14 x 20 = 280 ns\n(iii) Speedup (S)            = 1000 / 280 = 3.57`,
      examTip: 'Always write the general formulas before plugging in numbers and include units (ns) on every intermediate result.',
    },
    rubricPoints: [
      'Explains 5 pipeline stages (IF, ID, EX, MEM, WB) and types',
      'Writes formulas n*k*t, (k+n-1)*t, and Speedup S',
      'Substitutes numbers accurately to get 1000 ns, 280 ns, and 3.57',
    ],
  },
  {
    id: 'coa-u3-q3',
    subjectId: 'coa',
    unitNumber: 3,
    questionNumber: 3,
    topic: 'Horizontal vs. Vertical Microprogramming & Sequencing',
    tag: 'Conceptual',
    examPrompt: 'Differentiate between Horizontal and Vertical Microprogramming. Explain microprogram sequencing and address selection for control memory.',
    quizStem: 'Which statement accurately contrasts Horizontal and Vertical Microprogramming and identifies the four address sources of a Microprogram Sequencer?',
    options: [
      {
        id: 'A',
        text: 'Horizontal microprogramming uses short encoded words with decoders for low memory use, whereas Vertical microprogramming uses 1 bit per control signal for maximum parallelism.',
        explanation: 'Incorrect. This reverses Horizontal and Vertical microprogramming definitions.',
      },
      {
        id: 'B',
        text: 'Horizontal uses unencoded long words (1 bit/signal, high parallelism, no decoder delay, more control memory) while Vertical uses encoded short words (needs decoders, less memory, lower parallelism); the Sequencer selects CAR from Incrementer (CAR+1), Branch address, Opcode mapping logic, or Subroutine Register (SBR).',
        explanation: 'Correct. Horizontal trades wider ROM for speed and parallel micro-operations; Vertical trades decoder delay for compact ROM. The Next Address Generator feeds CAR from those exact four sources.',
      },
      {
        id: 'C',
        text: 'Both Horizontal and Vertical formats forbid branching inside control memory and rely solely on CAR + 1.',
        explanation: 'Incorrect. Microprogram sequencers explicitly support conditional/unconditional micro-branches, external opcode mapping, and micro-subroutine calls/returns via SBR.',
      },
      {
        id: 'D',
        text: 'Microprogram sequencing loads the next main memory address into MAR directly from the ALU status flags.',
        explanation: 'Incorrect. Microprogram sequencing manages the Control Address Register (CAR) inside Control Memory, not main memory MAR.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Microinstructions in Control Memory are formatted either horizontally (unencoded individual control bits) or vertically (compact encoded fields), and their execution order is governed by a Microprogram Sequencer.',
      keyPoints: [
        'Horizontal Microprogramming: Allocates 1 bit per control signal (long control word). Supports high parallelism (many simultaneous micro-operations) and faster execution (no external decoder delay), but consumes large Control Memory.',
        'Vertical Microprogramming: Groups mutually exclusive control signals into compact encoded fields (short word) decoded externally. Uses far less Control Memory, but has lower parallelism and extra decoder propagation delay.',
        'Microprogram Sequencer (Next Address Generator): Uses a multiplexer to load the next Control Address Register (CAR) value from 4 sources: (1) Incrementer (CAR + 1) for sequential microinstructions, (2) Branch Address field from current microinstruction (gated by status bits), (3) External Mapping Logic converting machine opcode into starting micro-routine address, and (4) Subroutine Register (SBR) when returning from a micro-subroutine.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Horizontal Microprogramming', 'Vertical Microprogramming'],
        rows: [
          ['Format', 'Unencoded; 1 bit per control signal (long word)', 'Encoded fields; requires decoders (short word)'],
          ['Parallelism', 'High (many micro-ops in parallel)', 'Low (limited parallel micro-ops)'],
          ['Speed & Memory', 'Faster (no decoder delay); more control memory', 'Slower (decoder delay); less control memory'],
        ],
      },
      examTip: 'Draw the 4-input Address Selection MUX feeding CAR (CAR+1, Branch Addr, Mapping Logic, SBR) to make your answer stand out.',
    },
    rubricPoints: [
      'Compares Format, Parallelism, Speed, and Memory in table',
      'Explains Control Address Register (CAR) and Sequencer role',
      'Lists all 4 next-address sources (Incrementer, Branch, Opcode Mapping, SBR)',
    ],
  },
  {
    id: 'coa-u3-q4',
    subjectId: 'coa',
    unitNumber: 3,
    questionNumber: 4,
    topic: 'Instruction Formats (0, 1, 2, 3-Address)',
    tag: 'Numerical',
    examPrompt: 'Explain different types of Instruction Formats (0-address, 1-address, 2-address, 3-address). Write a program to evaluate X = (A - B) x (((C - D x E) / F) / G).',
    quizStem: 'When evaluating X = (A - B) * (((C - D * E) / F) / G) using 0-address (Stack) instructions, what is the correct instruction sequence to compute the sub-expression (C - D * E) / F?',
    options: [
      {
        id: 'A',
        text: 'PUSH C, PUSH D, PUSH E, MUL, SUB, PUSH F, DIV.',
        explanation: 'Correct. Pushing C, D, E then MUL leaves C and (D*E) on stack; SUB computes C - (D*E); pushing F then DIV yields (C - D*E) / F on Top of Stack.',
      },
      {
        id: 'B',
        text: 'PUSH C, PUSH D, SUB, PUSH E, MUL, PUSH F, DIV.',
        explanation: 'Incorrect. That evaluates ((C - D) * E) / F, violating operator precedence because multiplication D * E must occur before subtraction from C.',
      },
      {
        id: 'C',
        text: 'LOAD C, MUL D, SUB E, DIV F.',
        explanation: 'Incorrect. LOAD/STORE instructions belong to 1-address (Accumulator) machines, not 0-address stack machines, and the operation order is also wrong.',
      },
      {
        id: 'D',
        text: 'PUSH F, PUSH C, PUSH D, PUSH E, DIV, MUL, SUB.',
        explanation: 'Incorrect. Executing DIV on D and E first computes D / E instead of D * E.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'CPU instruction formats are classified by the number of explicit address fields (3, 2, 1, or 0) they contain, trading off program length (instruction count) against individual instruction bit-width.',
      keyPoints: [
        '3-Address Format (e.g., SUB R1, A, B): Specifies two sources and one destination explicitly. Shortest program length, but longest instruction bit-width.',
        '2-Address Format (e.g., MOV R1, A; SUB R1, B): Destination register also acts as one source operand (overwriting it). Common in commercial CPUs.',
        '1-Address Format (e.g., LOAD A; SUB B; STORE T): Uses an implicit Accumulator (AC) register for one operand and the result.',
        '0-Address Format (Stack Machine): Uses PUSH/POP to move memory operands to/from stack; arithmetic operations (ADD, SUB, MUL, DIV) implicitly pop the top two elements and push the result.',
      ],
      codeBlock: {
        language: 'asm',
        code: `; Evaluate X = (A - B) * (((C - D * E) / F) / G) in 0-Address (Stack) Format
PUSH A      ; TOS <- A
PUSH B      ; TOS <- B
SUB         ; TOS <- (A - B)
PUSH C      ; TOS <- C
PUSH D      ; TOS <- D
PUSH E      ; TOS <- E
MUL         ; TOS <- (D * E)
SUB         ; TOS <- (C - D * E)
PUSH F      ; TOS <- F
DIV         ; TOS <- (C - D * E) / F
PUSH G      ; TOS <- G
DIV         ; TOS <- ((C - D * E) / F) / G
MUL         ; TOS <- (A - B) * (((C - D * E) / F) / G)
POP X       ; M[X] <- TOS`,
      },
      examTip: 'Convert the arithmetic expression to Postfix notation first—each operand becomes PUSH and each operator becomes ADD/SUB/MUL/DIV, followed by POP X!',
    },
    rubricPoints: [
      'Defines 0, 1, 2, and 3-address formats with examples',
      'Respects operator precedence (D*E before C - D*E)',
      'Writes complete 0-address program ending with POP X',
      'Comments Top of Stack (TOS) state at each step',
    ],
  },
  {
    id: 'coa-u3-q5',
    subjectId: 'coa',
    unitNumber: 3,
    questionNumber: 5,
    topic: 'Instruction Cycle & Micro-Operations',
    tag: 'Conceptual',
    examPrompt: 'Explain the Instruction Cycle and its sub-cycles (fetch, decode, execute). What are micro-operations and their types?',
    quizStem: 'Which RTL sequence accurately defines the Fetch sub-cycle of an Instruction Cycle, and what are the four categories of micro-operations?',
    options: [
      {
        id: 'A',
        text: 'Fetch: MAR <- PC; MDR <- M[MAR]; IR <- MDR; PC <- PC + 1. Four micro-operation types: Register Transfer, Arithmetic, Logic, and Shift.',
        explanation: 'Correct. Fetching loads PC into MAR, reads memory into MDR, transfers the instruction into IR, and increments PC. All CPU execution breaks down into Register Transfer, Arithmetic, Logic, and Shift micro-operations.',
      },
      {
        id: 'B',
        text: 'Fetch: PC <- IR; M[MAR] <- MDR; MAR <- PC - 1. Four types: Fetch, Decode, Indirect, Execute.',
        explanation: 'Incorrect. M[MAR] <- MDR writes to memory rather than fetching, and Fetch/Decode/Indirect/Execute are instruction sub-cycles, not the four types of micro-operations.',
      },
      {
        id: 'C',
        text: 'Fetch: IR <- PC; PC <- M[IR]. Four types: Input, Output, Memory, Cache.',
        explanation: 'Incorrect. The PC holds the instruction address (not the instruction itself), so memory must be read via MAR and MDR.',
      },
      {
        id: 'D',
        text: 'Fetch: MDR <- MAR; MAR <- IR. Four types: Synchronous, Asynchronous, Strobe, Handshake.',
        explanation: 'Incorrect. Strobe and Handshake are asynchronous I/O protocols (Unit 5), not CPU micro-operation categories.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'An Instruction Cycle is the complete sequence of sub-cycles the CPU performs to fetch and execute a single machine instruction, composed of elementary single-clock-cycle micro-operations.',
      keyPoints: [
        '1. Fetch Sub-Cycle: Copies next instruction from memory into IR and advances PC -> T0: MAR <- PC; T1: MDR <- M[MAR], PC <- PC + 1; T2: IR <- MDR.',
        '2. Decode Sub-Cycle: Control Unit inspects the opcode and addressing-mode bit (I) of IR to identify the required operation and operand location.',
        '3. Indirect Sub-Cycle (optional): If indirect addressing bit I = 1, fetches the effective address from memory (AR <- M[AR]).',
        '4. Execute Sub-Cycle: Issues the sequence of micro-operations to perform the decoded instruction (ALU math, load/store, or branch).',
        'Four Types of Micro-Operations: (1) Register Transfer (copy binary data between registers), (2) Arithmetic (add, subtract, increment, decrement), (3) Logic (bitwise AND, OR, XOR, NOT), and (4) Shift (logical, circular, and arithmetic shifts).',
      ],
      examTip: 'Include the timing labels T0, T1, T2 for the Fetch micro-operations and remember that the Indirect sub-cycle sits between Decode and Execute.',
    },
    rubricPoints: [
      'Lists Fetch, Decode, Indirect (optional), and Execute sub-cycles',
      'Gives exact Fetch RTL sequence with MAR, MDR, IR, and PC',
      'Defines micro-operations and names all 4 types accurately',
    ],
  },
  {
    id: 'coa-u3-q6',
    subjectId: 'coa',
    unitNumber: 3,
    questionNumber: 6,
    topic: 'RISC vs. CISC Architecture',
    tag: 'Conceptual',
    examPrompt: 'Explain RISC architecture, its features, and advantages. Differentiate between RISC and CISC architectures.',
    quizStem: 'Which set of architectural characteristics exclusively defines a RISC (Reduced Instruction Set Computer) processor compared to CISC?',
    options: [
      {
        id: 'A',
        text: 'Small set of simple fixed-length instructions, Load/Store memory architecture, single-cycle pipelined execution, hardwired control unit, and a large register file.',
        explanation: 'Correct. RISC simplifies hardware by enforcing fixed-length instructions, memory access restricted to Load/Store, hardwired control for deep pipelining, and abundant general-purpose registers to minimize RAM traffic.',
      },
      {
        id: 'B',
        text: 'Large set of variable-length instructions, direct memory-to-memory arithmetic, microprogrammed control unit, and very few general-purpose registers.',
        explanation: 'Incorrect. Every single one of those attributes characterizes CISC (Complex Instruction Set Computer), not RISC.',
      },
      {
        id: 'C',
        text: 'Microprogrammed ROM control unit combined with variable-length instructions so that compilers are never needed.',
        explanation: 'Incorrect. RISC actually relies heavily on optimizing compilers while keeping the control unit hardwired and instructions fixed-length.',
      },
      {
        id: 'D',
        text: 'No instruction pipelining support, because fixed-length instructions cannot be overlapped.',
        explanation: 'Incorrect. Fixed-length, uniform instructions make RISC dramatically easier and cleaner to pipeline than variable-length CISC instructions.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'RISC (Reduced Instruction Set Computer) philosophy simplifies processor hardware by using a compact, uniform set of instructions that execute in a single clock cycle, shifting complexity to the optimizing compiler.',
      keyPoints: [
        'Key RISC Features: Fixed-length instruction format (easy decoding), Load/Store architecture (only LOAD/STORE touch RAM; ALU operates purely on registers), large general-purpose register bank (often with register windows), Hardwired Control Unit, and few addressing modes.',
        'Advantages of RISC: High clock speeds, clean single-cycle pipelining, simpler chip layout leaving more die area for cache/registers, and lower power consumption (ARM, RISC-V, MIPS).',
        'CISC Contrast: Uses rich, variable-length instructions capable of multi-cycle memory-to-memory operations driven by Microprogrammed control (e.g., classic x86) to reduce code size.',
      ],
      comparisonTable: {
        headers: ['Feature', 'RISC', 'CISC'],
        rows: [
          ['Instructions', 'Small set of simple, fixed-length instructions', 'Large set of complex, variable-length instructions'],
          ['Execution', 'Single-cycle execution; Load/Store architecture', 'Multi-cycle execution; memory-to-memory operations'],
          ['Control Unit', 'Hardwired; easy to pipeline', 'Microprogrammed; harder to pipeline'],
          ['Registers', 'Large number of general-purpose registers', 'Fewer general-purpose registers'],
        ],
      },
      examTip: 'Always mention "Load/Store architecture" and "hardwired control enabling efficient pipelining" as the core pillars of RISC.',
    },
    rubricPoints: [
      'Defines RISC and lists at least 4 architectural features',
      'Explains advantages (pipelining, speed, chip area)',
      'Contrasts RISC vs. CISC across Instructions, Execution, CU, and Registers',
    ],
  },

  // UNIT 4
  {
    id: 'coa-u4-q1',
    subjectId: 'coa',
    unitNumber: 4,
    questionNumber: 1,
    topic: 'Cache Mapping Techniques',
    tag: 'Conceptual',
    examPrompt: 'Explain Cache Mapping Techniques: Direct Mapping, Associative Mapping, and Set-Associative Mapping.',
    quizStem: 'Which cache mapping technique eliminates conflict misses by allowing any main memory block into any cache line, and which technique balances hardware cost and conflict misses using k lines per set?',
    options: [
      {
        id: 'A',
        text: 'Direct Mapping eliminates all conflict misses, while Associative Mapping restricts each block to (Block Address) mod (Lines).',
        explanation: 'Incorrect. Direct Mapping suffers severely from conflict misses (thrashing) because each block maps to exactly one fixed line.',
      },
      {
        id: 'B',
        text: 'Fully Associative Mapping allows any block in any cache line (no conflict misses, expensive parallel tag comparators), while Set-Associative Mapping maps a block to set (Block mod S) where it can occupy any of k lines.',
        explanation: 'Correct. Associative mapping splits the address into Tag + Word and searches all tags in parallel; Set-Associative (k-way) compromises by indexing one of S sets and comparing only k tags in parallel.',
      },
      {
        id: 'C',
        text: 'Set-Associative Mapping requires zero tag bits, while Direct Mapping requires a parallel comparator for every cache line.',
        explanation: 'Incorrect. All three mapping schemes store Tag bits to identify which memory block occupies a line; Direct Mapping only needs a single tag comparator, not parallel comparators for every line.',
      },
      {
        id: 'D',
        text: 'Direct Mapping divides cache into S sets of k lines, while Fully Associative uses Index + Tag + Word fields.',
        explanation: 'Incorrect. Direct Mapping has 1 line per index (no k-way sets), and Fully Associative has NO Index/Set field—only Tag and Word offset.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Cache mapping defines how blocks from large Main Memory are placed into and located within a smaller, high-speed Cache Memory.',
      keyPoints: [
        'Direct Mapping: Each memory block maps to exactly one fixed cache line via Line = (Block Address) mod (Number of Cache Lines). Address format: [Tag | Line/Index | Word]. Pros: Simple, cheapest, fast single-comparator lookup. Cons: High conflict misses (thrashing) if two active blocks map to the same line.',
        'Fully Associative Mapping: Any memory block can be placed in any available cache line. Address format: [Tag | Word]. Pros: Maximum flexibility, zero conflict misses. Cons: Very expensive and power-hungry because every cache line requires a parallel associative tag comparator.',
        'k-Way Set-Associative Mapping: Practical compromise dividing cache into S sets of k lines each (Total Lines = S x k). Block maps to Set = (Block Address) mod S, and can reside in any of the k lines within that set. Address format: [Tag | Set | Word]. Needs only k parallel comparators.',
      ],
      examTip: 'Sketch the address bit-field breakdown for all three: Direct [Tag | Index | Word], Associative [Tag | Word], Set-Associative [Tag | Set | Word].',
    },
    rubricPoints: [
      'Explains Direct Mapping formula, address fields, and thrashing drawback',
      'Explains Associative Mapping, Tag+Word fields, and comparator cost',
      'Explains k-Way Set-Associative Mapping as the balanced compromise',
    ],
  },
  {
    id: 'coa-u4-q2',
    subjectId: 'coa',
    unitNumber: 4,
    questionNumber: 2,
    topic: 'Cache Bit Fields & Effective Memory Access Time (EMAT)',
    tag: 'Numerical',
    examPrompt: '[Numerical] Main memory = 64K x 16, Cache = 1K words, Direct mapping, Block size = 4 words. Calculate Tag, Index, and Word bits, and Effective Memory Access Time (EMAT) for Tc = 50 ns, Tm = 400 ns, h = 0.95.',
    quizStem: 'For Main Memory = 64K words, Direct-Mapped Cache = 1K words, Block Size = 4 words, Tc = 50 ns, Tm = 400 ns, and hit ratio h = 0.95, what are the (Tag, Index, Word) bit widths and EMAT?',
    options: [
      {
        id: 'A',
        text: 'Tag = 6 bits, Index = 8 bits, Word = 2 bits; EMAT = 70 ns.',
        explanation: 'Correct. Main memory address = log2(64K) = 16 bits. Word offset = log2(4) = 2 bits. Cache blocks = 1K / 4 = 256 -> Index = log2(256) = 8 bits. Tag = 16 - (8 + 2) = 6 bits. EMAT = 0.95(50) + 0.05(50 + 400) = 47.5 + 22.5 = 70 ns.',
      },
      {
        id: 'B',
        text: 'Tag = 4 bits, Index = 10 bits, Word = 2 bits; EMAT = 67.5 ns.',
        explanation: 'Incorrect. 1K words divided by 4 words/block yields 256 blocks (8 index bits, not 10). Also, sequential miss penalty is Tc + Tm = 450 ns, giving 70 ns.',
      },
      {
        id: 'C',
        text: 'Tag = 6 bits, Index = 8 bits, Word = 2 bits; EMAT = 427.5 ns.',
        explanation: 'Incorrect. The bit widths are right, but 427.5 ns swaps hit ratio (0.95) and miss ratio (0.05).',
      },
      {
        id: 'D',
        text: 'Tag = 8 bits, Index = 6 bits, Word = 2 bits; EMAT = 70 ns.',
        explanation: 'Incorrect. This swaps Tag (6 bits) and Index (8 bits); 256 cache lines require log2(256) = 8 Index bits.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Cache address partitioning splits the physical memory address into Tag, Index (Block), and Word (Offset) fields using powers of 2, while Effective Memory Access Time (EMAT) weights hit and miss latencies.',
      keyPoints: [
        'Total Physical Address Bits = log2(Main Memory Words) = log2(64 x 1024) = log2(2^16) = 16 bits.',
        'Word Offset Field = log2(Block Size) = log2(4) = 2 bits.',
        'Number of Cache Lines/Blocks = Cache Size / Block Size = 1024 / 4 = 256 blocks -> Index (Block) Field = log2(256) = 8 bits.',
        'Tag Field = Total Address Bits - (Index + Word) = 16 - (8 + 2) = 6 bits.',
        'EMAT (hierarchical/sequential access) = h x Tc + (1 - h) x (Tc + Tm) = 0.95 x 50 + 0.05 x (50 + 400) = 47.5 + 22.5 = 70 ns.',
      ],
      workedExample: `1. Main Memory Address = log2(64K) = log2(2^16) = 16 bits\n2. Word (Offset) Field = log2(4) = 2 bits\n3. Cache Blocks = 1K / 4 = 256 -> Block (Index) Field = log2(256) = 8 bits\n4. Tag Field = 16 - (8 + 2) = 6 bits\n5. EMAT = h * Tc + (1 - h) * (Tc + Tm)\n        = 0.95 * 50 + 0.05 * (50 + 400) = 47.5 + 22.5 = 70 ns`,
      examTip: 'Always verify Tag + Index + Word equals the Main Memory address width (6 + 8 + 2 = 16) before finishing.',
    },
    rubricPoints: [
      'Computes total address width = 16 bits',
      'Computes Word = 2 bits, Cache Blocks = 256, Index = 8 bits, Tag = 6 bits',
      'Applies EMAT formula correctly to obtain 70 ns',
    ],
  },
  {
    id: 'coa-u4-q3',
    subjectId: 'coa',
    unitNumber: 4,
    questionNumber: 3,
    topic: 'Memory Hierarchy & Memory Chip Design',
    tag: 'Numerical',
    examPrompt: 'Discuss the Memory Hierarchy in terms of Speed, Size, and Cost. [Numerical] Design a 256K x 16 memory system using 64K x 8 chips.',
    quizStem: 'How many address lines does each 64K x 8 chip require, and how many chips (rows x columns) are needed to construct a 256K x 16 memory system?',
    options: [
      {
        id: 'A',
        text: '16 address lines per chip, and 8 chips arranged as 4 rows x 2 columns.',
        explanation: 'Correct. 64K = 2^16 requires 16 address lines per chip. Total chips = (256K x 16) / (64K x 8) = 4 (depth/rows) x 2 (width/columns) = 8 chips (with a 2x4 decoder selecting the active row from A16, A17).',
      },
      {
        id: 'B',
        text: '18 address lines per chip, and 4 chips arranged as 2 rows x 2 columns.',
        explanation: 'Incorrect. 18 address lines belong to the full 256K system (log2(256K) = 18), not each 64K chip, and 4 chips only supply 128K x 16.',
      },
      {
        id: 'C',
        text: '16 address lines per chip, and 16 chips arranged as 8 rows x 2 columns.',
        explanation: 'Incorrect. 256K / 64K = 4 rows, not 8 rows; 16 chips would yield 512K x 16.',
      },
      {
        id: 'D',
        text: '8 address lines per chip, and 8 chips arranged as 2 rows x 4 columns.',
        explanation: 'Incorrect. 8 is the data-bus width (bits per word) of the chip, not the address line count, and word expansion is 16 / 8 = 2 columns (not 4).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'The Memory Hierarchy balances cost, capacity, and access speed by arranging storage in a pyramid: Registers -> Cache (L1/L2/L3) -> Main Memory (RAM) -> Secondary Storage (SSD/HDD) -> Tertiary Storage (Tape).',
      keyPoints: [
        'Hierarchy Trade-off Moving Downward: Capacity increases dramatically, Cost per bit decreases, and Access Time increases (speed decreases).',
        'Hierarchy Trade-off Moving Upward: Faster access, smaller capacity, higher cost per bit, and higher CPU access frequency (exploiting Locality of Reference).',
        'Memory Expansion Design (256K x 16 from 64K x 8): System needs log2(256K) = 18 address lines (A0–A17) and 16 data lines. Each 64K x 8 chip uses lower 16 address lines (A0–A15). The upper 2 address lines (A16, A17) feed a 2x4 decoder to chip-select 1 of 4 rows, while 2 chips side-by-side in each row supply 8 + 8 = 16 data bits.',
      ],
      workedExample: `(i)  Address lines per 64K x 8 chip = log2(64K) = log2(2^16) = 16 address lines\n(ii) Rows (word-count expansion)    = 256K / 64K = 4 rows (selected by 2x4 decoder)\n(iii) Columns (word-width expansion) = 16 / 8 = 2 columns\n(iv) Total chips required           = 4 x 2 = 8 chips`,
      examTip: 'Draw the triangular Memory Hierarchy pyramid with arrows on both sides showing Speed/Cost increasing upward and Capacity/Access Time increasing downward.',
    },
    rubricPoints: [
      'Lists all 5 levels of the Memory Hierarchy in order',
      'Explains Speed, Capacity, and Cost-per-bit trends',
      'Computes 16 address lines per chip and 8 chips (4 rows x 2 columns)',
    ],
  },
  {
    id: 'coa-u4-q4',
    subjectId: 'coa',
    unitNumber: 4,
    questionNumber: 4,
    topic: '2D and 2.5D Memory Organization',
    tag: 'Conceptual',
    examPrompt: 'Explain 2D and 2½D Memory Organization with diagrams, along with their advantages and disadvantages.',
    quizStem: 'What is the primary hardware advantage of 2½D Memory Organization over 2D Memory Organization for a 1024-word memory?',
    options: [
      {
        id: 'A',
        text: '2½D eliminates all address decoders and accesses memory sequentially like magnetic tape.',
        explanation: 'Incorrect. 2½D is still random-access RAM; it replaces one massive decoder with two compact X and Y decoders.',
      },
      {
        id: 'B',
        text: '2½D splits decoding into an X-decoder (row) and Y-decoder (column), drastically reducing decoder hardware size and gate count (e.g., two 5x32 decoders instead of one huge 10x1024 decoder).',
        explanation: 'Correct. In 2D, 1024 words need a single 10x1024 decoder (1024 outputs). In 2½D, a 32x32 cell grid only needs two 5x32 decoders (64 decoder outputs total), slashing hardware cost and complexity.',
      },
      {
        id: 'C',
        text: '2D requires fewer decoder output lines than 2½D, making 2D cheaper for large gigabyte memories.',
        explanation: 'Incorrect. 2D decoder outputs grow linearly with total words (2^n), making it prohibitively expensive for large memories.',
      },
      {
        id: 'D',
        text: '2½D stores 2.5 bits per memory cell using ternary flip-flops.',
        explanation: 'Incorrect. "2½D" refers to the two-dimensional X-Y coincidence selection across bit planes, not fractional bits per cell.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Internal RAM chip arrays organize storage cells into either 2D (single word-line decoder) or 2½D (coincident X-row and Y-column decoders) structures to optimize decoder area and access speed.',
      keyPoints: [
        '2D Memory Organization: Arranges memory as a matrix where each row represents one full word and columns represent bit positions. A single k-to-2^k decoder activates one word line. Pros: Simple cell design and selection logic. Cons: Decoder size explodes exponentially for large memory (e.g., 1024 words need a 10x1024 decoder with 1024 wide AND gates).',
        '2½D Memory Organization: Splits the address bus into half X (row) and half Y (column) lines feeding two much smaller decoders. A cell is selected only when both its X and Y select lines are active simultaneously (coincident selection).',
        '2½D Pros & Cons: Drastically shrinks decoder hardware and chip cost (1024 locations need two 5x32 decoders = 64 lines instead of 1024 lines), with slightly more complex 2-input selection logic per cell/column.',
      ],
      examTip: 'Always include the concrete 1024-word numerical contrast: 10x1024 decoder (1024 lines) in 2D vs. two 5x32 decoders (32 + 32 = 64 lines) in 2½D.',
    },
    rubricPoints: [
      'Explains 2D single row-decoder structure + pros/cons',
      'Explains 2½D X-decoder & Y-decoder coincident selection',
      'Illustrates decoder savings with concrete 1024-word comparison',
    ],
  },
  {
    id: 'coa-u4-q5',
    subjectId: 'coa',
    unitNumber: 4,
    questionNumber: 5,
    topic: 'SRAM vs. DRAM & ROM Memories',
    tag: 'Conceptual',
    examPrompt: 'Differentiate between Static RAM (SRAM) and Dynamic RAM (DRAM), and explain the purpose of ROM memories.',
    quizStem: 'Why is SRAM chosen for CPU Cache while DRAM is chosen for Main Memory (RAM)?',
    options: [
      {
        id: 'A',
        text: 'SRAM uses 6-transistor flip-flops requiring no refresh (very fast, expensive, lower density -> Cache), while DRAM uses 1 transistor + 1 capacitor requiring periodic refresh (slower, cheaper, higher density -> Main Memory).',
        explanation: 'Correct. Flip-flop cells hold bits statically while powered and switch rapidly for L1/L2/L3 cache; single-capacitor DRAM cells leak charge and need refresh cycles, but pack far more gigabytes cheaply for main RAM.',
      },
      {
        id: 'B',
        text: 'SRAM is non-volatile like ROM and stores BIOS firmware, whereas DRAM uses flip-flops and needs no refresh.',
        explanation: 'Incorrect. Both SRAM and DRAM are volatile memories (lose data on power loss), and DRAM (not SRAM) uses leaky capacitors requiring refresh.',
      },
      {
        id: 'C',
        text: 'DRAM is faster than SRAM because capacitors discharge faster than transistors switch.',
        explanation: 'Incorrect. DRAM is slower due to capacitor charge/sense-amp latency and periodic refresh overhead; SRAM is substantially faster.',
      },
      {
        id: 'D',
        text: 'ROM is volatile cache memory used to refresh DRAM capacitors automatically.',
        explanation: 'Incorrect. ROM (Read-Only Memory) is non-volatile permanent memory (PROM, EPROM, EEPROM) storing bootloaders/BIOS firmware.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Semiconductor primary memory divides into volatile Read/Write RAM (SRAM and DRAM) for active computation and non-volatile ROM for permanent firmware storage.',
      keyPoints: [
        'Static RAM (SRAM): Stores each bit in a bistable 6-transistor flip-flop latch. Retains data indefinitely while power is supplied with zero refresh cycles. Extremely fast, lower bit density, higher cost per GB -> used in L1/L2/L3 CPU Caches.',
        'Dynamic RAM (DRAM): Stores each bit as electrical charge on a microscopic capacitor paired with 1 MOSFET access transistor. Because capacitor charge leaks away in milliseconds, refresh circuitry must periodically read and rewrite every row. Higher density, lower cost -> used in Main Memory.',
        'ROM (Read-Only Memory): Non-volatile memory retaining data without power, essential for permanent firmware like BIOS/UEFI bootloaders. Types include Masked ROM, PROM (one-time fuse programmable), EPROM (UV-erasable), and EEPROM/Flash (electrically erasable).',
      ],
      comparisonTable: {
        headers: ['Feature', 'Static RAM (SRAM)', 'Dynamic RAM (DRAM)'],
        rows: [
          ['Storage Element', 'Flip-flops (6 transistors per cell)', '1 MOSFET + 1 Capacitor per cell'],
          ['Refreshing', 'Not required', 'Periodic refreshing required (charge leaks)'],
          ['Speed & Cost', 'Faster, expensive, lower density', 'Slower, cheaper, higher density'],
          ['Primary Usage', 'CPU Cache memory', 'Main memory (System RAM)'],
        ],
      },
      examTip: 'Always list the ROM subtypes (PROM, EPROM, EEPROM) after your 4-row SRAM vs. DRAM table.',
    },
    rubricPoints: [
      'Compares cell structure (6T flip-flop vs. 1T+1C)',
      'Explains DRAM capacitor leakage and refresh requirement',
      'Maps SRAM to Cache and DRAM to Main Memory',
      'Explains non-volatile ROM purpose and subtypes',
    ],
  },
  {
    id: 'coa-u4-q6',
    subjectId: 'coa',
    unitNumber: 4,
    questionNumber: 6,
    topic: 'Auxiliary Memories (Magnetic Disk, Tape, Optical)',
    tag: 'Conceptual',
    examPrompt: 'Write short notes on Auxiliary Memories: Magnetic Disk (construction, working, and disk access time), Magnetic Tape, and Optical Disk.',
    quizStem: 'Which equation correctly defines Magnetic Disk (HDD) Access Time, and how does Magnetic Tape differ in access mode?',
    options: [
      {
        id: 'A',
        text: 'Disk Access Time = Seek Time + Rotational Latency + Data Transfer Time; Magnetic Tape is a sequential-access archival medium.',
        explanation: 'Correct. Reading a disk sector requires moving the arm to the target track (Seek Time), waiting for the sector to spin beneath the head (Rotational Latency), and reading bits (Transfer Time). Tape is strictly sequential access.',
      },
      {
        id: 'B',
        text: 'Disk Access Time = Cache Hit Time + Refresh Time; Magnetic Tape supports O(1) random access via laser beams.',
        explanation: 'Incorrect. Lasers are used in Optical Disks (CD/DVD/Blu-ray), not Magnetic Tape, and HDDs do not have capacitor refresh time.',
      },
      {
        id: 'C',
        text: 'Disk Access Time = Seek Time x Track Count; Optical Disks rely on magnetic oxide coatings vulnerable to magnets.',
        explanation: 'Incorrect. Disk access components are summed (not multiplied by track count), and Optical Disks use laser reflections off microscopic pits/lands, making them immune to magnetic fields.',
      },
      {
        id: 'D',
        text: 'Disk Access Time = Rotational Latency only; Magnetic Disks have no moving mechanical parts.',
        explanation: 'Incorrect. Magnetic HDDs rely on spinning platters and moving actuator arms, so Seek Time is typically the largest latency component.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Auxiliary (secondary/tertiary) memories provide high-capacity, non-volatile, low-cost storage outside primary RAM, spanning Magnetic Disks, Magnetic Tapes, and Optical Disks.',
      keyPoints: [
        'Magnetic Disk (HDD): Consists of rigid rotating platters coated with magnetic oxide, organized into concentric tracks divided into sectors (vertical aligned tracks across platters form a cylinder). Read/write heads mounted on an actuator arm access sectors directly (semi-random access).',
        'Disk Access Time Formula: Disk Access Time = Seek Time (arm moves to track) + Rotational Latency (average 1/2 revolution for sector to reach head) + Data Transfer Time.',
        'Magnetic Tape: Flexible plastic ribbon coated with magnetic material wound on reels/cartridges. Strictly sequential access (slow random search), but ultra-low cost per TB and long shelf life -> ideal for enterprise archival backups.',
        'Optical Disk (CD, DVD, Blu-ray): Stores binary data as microscopic pits and lands along a spiral track on a polycarbonate disc, read/written via focused laser beams. Portable, inexpensive, and completely immune to magnetic fields.',
      ],
      examTip: 'Highlight the three additive components of Disk Access Time clearly—Seek Time + Rotational Latency + Transfer Time—as examiners frequently turn this into a quick numerical.',
    },
    rubricPoints: [
      'Explains Magnetic Disk platters, tracks, sectors, and read/write heads',
      'States Disk Access Time = Seek + Rotational Latency + Transfer Time',
      'Covers Magnetic Tape sequential archival role and Optical Disk laser pits/lands',
    ],
  },
  {
    id: 'coa-u4-q7',
    subjectId: 'coa',
    unitNumber: 4,
    questionNumber: 7,
    topic: 'Virtual Memory & Locality of Reference',
    tag: 'Conceptual',
    examPrompt: 'What is Virtual Memory? Explain how a virtual address is mapped into a physical address, and write a short note on Locality of Reference.',
    quizStem: 'During Virtual-to-Physical address translation in a paged Virtual Memory system, which part of the Virtual Address is translated via the Page Table (accelerated by a TLB) and which part remains unchanged?',
    options: [
      {
        id: 'A',
        text: 'The Page Offset is translated into a Frame Offset, while the Virtual Page Number stays unchanged.',
        explanation: 'Incorrect. It is the exact opposite: the Page Number changes into a Physical Frame Number, while the Offset inside the page stays identical.',
      },
      {
        id: 'B',
        text: 'The MMU translates the Virtual Page Number into a Physical Frame Number using the Page Table (cached in the TLB), while the Page Offset passes through unchanged; Temporal Locality captures repeated loop accesses and Spatial Locality captures contiguous array accesses.',
        explanation: 'Correct. Paging maps Page Number -> Frame Number while keeping byte Offset unchanged. Locality of Reference explains why small caches/TLBs achieve >95% hit rates.',
      },
      {
        id: 'C',
        text: 'Virtual Memory requires the entire program to reside in RAM simultaneously before execution starts.',
        explanation: 'Incorrect. Virtual Memory explicitly allows programs larger than physical RAM to execute by loading only active pages on demand (demand paging).',
      },
      {
        id: 'D',
        text: 'Temporal Locality refers to accessing adjacent array elements, whereas Spatial Locality refers to re-executing the same loop variable.',
        explanation: 'Incorrect. This swaps Temporal (time—recently used items used again soon) and Spatial (space—nearby memory addresses used soon).',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Virtual Memory creates the illusion of a vast contiguous main memory larger than physical RAM by keeping only actively used pages in RAM frames and storing inactive pages on secondary disk.',
      keyPoints: [
        'Address Translation (Paging): The CPU generates a Virtual Address split into [Virtual Page Number (p) | Page Offset (d)]. The Memory Management Unit (MMU) looks up page p in the Page Table (accelerated by a fast hardware cache called the Translation Lookaside Buffer, TLB) to retrieve the corresponding Physical Frame Number (f).',
        'Physical Address Formation: Frame Number f is concatenated with the unchanged Page Offset d -> [Frame Number (f) | Offset (d)]. If the page’s valid bit is 0, a Page Fault occurs and the OS loads the page from disk.',
        'Locality of Reference: Empirical property that programs spend most of their time accessing a small, localized subset of addresses.',
        'Temporal Locality (Locality in Time): A memory location referenced recently is very likely to be referenced again shortly (e.g., loop counters, frequently called functions).',
        'Spatial Locality (Locality in Space): Memory locations physically near a recently accessed address are likely to be accessed soon (e.g., sequential instruction fetches, iterating through array elements).',
      ],
      examTip: 'Draw the clean MMU translation flow: Virtual Address [Page # | Offset] -> TLB / Page Table -> Physical Address [Frame # | Offset].',
    },
    rubricPoints: [
      'Defines Virtual Memory and execution of programs larger than RAM',
      'Explains MMU, Page Table, TLB, Page Number -> Frame Number, unchanged Offset',
      'Distinguishes Temporal Locality (loops) and Spatial Locality (arrays)',
    ],
  },

  // UNIT 5
  {
    id: 'coa-u5-q1',
    subjectId: 'coa',
    unitNumber: 5,
    questionNumber: 1,
    topic: 'Direct Memory Access (DMA) Controller & Modes',
    tag: 'Conceptual',
    examPrompt: 'Explain Direct Memory Access (DMA) with a neat block diagram of a DMA controller. Discuss its modes of data transfer and explain why DMA is superior to other I/O modes (and why it gets priority over the CPU).',
    quizStem: 'Which three internal registers reside inside a DMA Controller, and why is DMA granted bus priority over the CPU?',
    options: [
      {
        id: 'A',
        text: 'Address Register, Word Count Register, and Control Register; DMA gets priority because high-speed I/O devices stream data at fixed hardware rates and lose data if delayed, whereas the CPU can pause safely.',
        explanation: 'Correct. The CPU initializes those three registers once, then DMA asserts BR and takes over after CPU grants BG. Disk/network interfaces cannot stall mid-sector without data overrun, whereas the CPU safely waits in high-impedance state.',
      },
      {
        id: 'B',
        text: 'Program Counter, Instruction Register, and Stack Pointer; DMA gets priority because it executes user C programs faster than the CPU.',
        explanation: 'Incorrect. PC, IR, and SP belong to the CPU, and DMA only transfers raw blocks of data without executing user arithmetic/logic programs.',
      },
      {
        id: 'C',
        text: 'Tag Register, Page Table Register, and Carry Register; DMA transfers data through the CPU Accumulator one byte at a time.',
        explanation: 'Incorrect. DMA bypasses the CPU completely to move blocks directly between I/O and Main Memory.',
      },
      {
        id: 'D',
        text: 'Address Register, Word Count Register, and Control Register; DMA only supports Burst Mode and never releases the bus until reboot.',
        explanation: 'Incorrect. DMA supports three modes—Burst Mode, Cycle Stealing, and Transparent Mode—and always releases the bus and interrupts the CPU once Word Count hits zero.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Direct Memory Access (DMA) enables high-speed I/O peripherals to transfer large blocks of data directly between I/O devices and Main Memory without continuous CPU involvement.',
      keyPoints: [
        'DMA Controller Registers: (1) Address Register (target RAM address, auto-incremented), (2) Word Count Register (remaining words to transfer, decremented to 0), and (3) Control Register (direction Read/Write, transfer mode, interrupt enable).',
        'Bus Handshake Protocol: CPU initializes DMA registers and resumes other tasks. When I/O is ready, DMA asserts Bus Request (BR); CPU finishes current bus cycle, puts its address/data/control buses in High-Impedance (Z) state, and asserts Bus Grant (BG). On completion (Word Count = 0), DMA drops BR and interrupts CPU.',
        'Three DMA Transfer Modes: (1) Burst Mode (transfers entire block uninterrupted—fastest I/O, pauses CPU longest), (2) Cycle Stealing (transfers 1 word per bus cycle then returns bus to CPU—balanced), (3) Transparent Mode (transfers only during CPU internal cycles when bus is idle—zero CPU slowdown).',
        'Why DMA Is Superior & Gets Priority: High-speed peripherals (disks, NICs) operate at fixed electromechanical/line rates and suffer irreversible data loss (overrun) if not serviced immediately, while the CPU can pause cleanly without losing state. DMA eliminates per-byte polling/interrupt overhead.',
      ],
      examTip: 'Always list all three DMA modes (Burst, Cycle Stealing, Transparent) and explain BR/BG + High-Impedance bus release.',
    },
    rubricPoints: [
      'Names Address, Word Count, and Control registers in DMA controller',
      'Explains BR, BG, high-impedance state, and end-of-transfer interrupt',
      'Defines Burst, Cycle Stealing, and Transparent modes',
      'Explains why DMA gets bus priority over CPU and outperforms polling/interrupts',
    ],
  },
  {
    id: 'coa-u5-q2',
    subjectId: 'coa',
    unitNumber: 5,
    questionNumber: 2,
    topic: 'Modes of I/O Data Transfer',
    tag: 'Conceptual',
    examPrompt: 'Explain the various Modes of Data Transfer (Programmed I/O, Interrupt-Initiated I/O, and DMA) and differentiate between Programmed I/O and Interrupt-Initiated I/O.',
    quizStem: 'How does Interrupt-Initiated I/O improve upon Programmed I/O, and how does DMA further improve upon Interrupt-Initiated I/O?',
    options: [
      {
        id: 'A',
        text: 'Programmed I/O eliminates busy-waiting, Interrupt I/O polls flags continuously, and DMA routes every byte through the ALU.',
        explanation: 'Incorrect. Programmed I/O IS the mode that continuously polls (busy-waits), Interrupt I/O eliminates polling, and DMA bypasses the CPU.',
      },
      {
        id: 'B',
        text: 'Interrupt-Initiated I/O eliminates CPU busy-waiting by letting the CPU execute other work until an I/O interrupt fires, while DMA eliminates per-word CPU data movement altogether by transferring blocks directly between I/O and Memory.',
        explanation: 'Correct. Programmed I/O wastes CPU cycles polling status flags; Interrupt I/O removes polling but still moves words through CPU (I/O <-> CPU <-> Memory); DMA moves entire blocks directly (I/O <-> Memory).',
      },
      {
        id: 'C',
        text: 'Programmed I/O and Interrupt-Initiated I/O both bypass the CPU completely and achieve higher throughput than DMA.',
        explanation: 'Incorrect. Both Programmed I/O and Interrupt-Initiated I/O route data through CPU registers, whereas DMA achieves the highest throughput.',
      },
      {
        id: 'D',
        text: 'Interrupt-Initiated I/O requires no hardware support and cannot handle multiple peripherals.',
        explanation: 'Incorrect. Interrupt I/O relies on INTR/INTA hardware lines and priority interrupt controllers to serve multiple peripherals cleanly.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Data transfers between peripherals and main memory use three progressively more efficient I/O modes: Programmed I/O, Interrupt-Initiated I/O, and Direct Memory Access (DMA).',
      keyPoints: [
        'Programmed I/O: The CPU executes an explicit software loop repeatedly polling the peripheral’s status flag until ready, then reads/writes one word through CPU registers. Simple hardware, but severely wastes CPU cycles (busy-waiting).',
        'Interrupt-Initiated I/O: The CPU issues an I/O command and continues executing useful programs. When the device is ready, the interface asserts an Interrupt Request (INTR), prompting the CPU to pause, run an Interrupt Service Routine (ISR) to transfer the word, and resume.',
        'DMA: The CPU configures the DMA controller once; DMA directly transfers the entire block between I/O and Memory without CPU per-word involvement, interrupting only once at completion.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Programmed I/O', 'Interrupt-Initiated I/O', 'DMA'],
        rows: [
          ['CPU Involvement', 'Continuous polling (busy-waiting)', 'Works on other tasks; interrupted when ready', 'Only initializes transfer; DMA handles movement'],
          ['Data Path', 'I/O <-> CPU <-> Memory', 'I/O <-> CPU <-> Memory', 'I/O <-> Memory directly'],
          ['Speed / Efficiency', 'Lowest (wastes CPU cycles)', 'Moderate', 'Highest (optimal for large blocks)'],
        ],
      },
      examTip: 'Present the 3-column comparison table showing CPU Involvement, Data Path, and Efficiency—it answers both parts of the question cleanly.',
    },
    rubricPoints: [
      'Explains Programmed I/O busy-waiting mechanism',
      'Explains Interrupt-Initiated I/O ISR mechanism',
      'Contrasts all three modes across CPU Involvement, Data Path, and Efficiency',
    ],
  },
  {
    id: 'coa-u5-q3',
    subjectId: 'coa',
    unitNumber: 5,
    questionNumber: 3,
    topic: 'Interrupts: Hardware, Types & Exceptions',
    tag: 'Conceptual',
    examPrompt: 'Define Interrupt. Describe interrupt hardware and explain the different types of interrupts and exceptions.',
    quizStem: 'Which classification accurately distinguishes External Interrupts, Internal Interrupts (Exceptions/Traps), Software Interrupts, and Non-Maskable Interrupts (NMIs)?',
    options: [
      {
        id: 'A',
        text: 'External interrupts come from I/O/timers, Internal interrupts (exceptions) come from CPU runtime faults like divide-by-zero, Software interrupts are intentionally triggered by instructions (syscalls), and NMIs (e.g., power failure) cannot be disabled by the CPU.',
        explanation: 'Correct. Each category originates from a distinct source: external hardware pins (INTR), internal CPU fault detection, explicit trap/INT instructions, and unignorable emergency NMIs.',
      },
      {
        id: 'B',
        text: 'Internal interrupts are generated by keyboards, Software interrupts are caused by power failure, and Non-Maskable Interrupts can be freely disabled in software.',
        explanation: 'Incorrect. Keyboards generate External (Hardware) interrupts, power failure triggers a Non-Maskable Interrupt (NMI), and by definition an NMI cannot be masked/disabled.',
      },
      {
        id: 'C',
        text: 'Interrupt hardware uses only a Data Bus without INTR, INTA, or Priority Interrupt Controllers.',
        explanation: 'Incorrect. Interrupt hardware specifically uses INTR (Interrupt Request), INTA (Interrupt Acknowledge), and a Priority Interrupt Controller (daisy-chain or parallel) to arbitrate and supply vector addresses.',
      },
      {
        id: 'D',
        text: 'When an interrupt fires, the CPU discards the current Program Counter permanently and reboots.',
        explanation: 'Incorrect. The CPU saves the current PC and processor status flags onto the stack, executes the Interrupt Service Routine (ISR), and restores context on Return from Interrupt (IRET).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'An Interrupt is an asynchronous or synchronous signal that temporarily suspends normal CPU program execution to handle an urgent event via an Interrupt Service Routine (ISR), after which execution resumes seamlessly.',
      keyPoints: [
        'Interrupt Hardware: Consists of Interrupt Request (INTR) lines, an Interrupt Acknowledge (INTA) line from the CPU, and a Priority Interrupt Controller (using daisy-chain or parallel priority logic) to resolve simultaneous requests and supply the Interrupt Vector Address pointing to the ISR.',
        'External (Hardware) Interrupts: Initiated by outside devices such as keyboards, disk controllers, system timers, or power-fail sensors.',
        'Internal Interrupts (Exceptions / Traps): Generated synchronously inside the CPU upon illegal or erroneous conditions such as divide-by-zero, arithmetic overflow, invalid opcode, or page fault.',
        'Software Interrupts: Triggered deliberately by executing a special machine instruction (e.g., INT / SYSCALL) to request Operating System services.',
        'Maskable vs. Non-Maskable (NMI): Maskable interrupts can be temporarily ignored by clearing the CPU Interrupt Enable flag during critical sections; Non-Maskable Interrupts (e.g., imminent power loss, parity error) cannot be disabled.',
      ],
      examTip: 'Always mention saving PC + Status Flags to the stack before jumping to the ISR vector address, and clearly contrast Maskable vs. NMI.',
    },
    rubricPoints: [
      'Defines Interrupt and ISR save/restore flow',
      'Describes INTR, INTA, and Priority Interrupt Controller + vector address',
      'Explains External, Internal (Exceptions), Software, and Maskable vs. NMI',
    ],
  },
  {
    id: 'coa-u5-q4',
    subjectId: 'coa',
    unitNumber: 5,
    questionNumber: 4,
    topic: 'I/O Interface & CPU-IOP Communication',
    tag: 'Conceptual',
    examPrompt: 'What is an I/O Interface? Discuss its design, functions, and why it is required between the CPU and peripheral devices (including CPU-IOP communication).',
    quizStem: 'Why is an I/O Interface mandatory between the CPU and peripheral devices, and how does CPU–IOP (Input-Output Processor) communication work?',
    options: [
      {
        id: 'A',
        text: 'An I/O Interface resolves speed, data format (serial/parallel), signal-level, and mode mismatches via address decoding, buffering, and status registers; in CPU–IOP communication, the CPU sends a start command pointing to an I/O program in memory, and the IOP executes it independently via DMA before interrupting the CPU.',
        explanation: 'Correct. Peripherals are slow, electromechanical, and often serial, unlike the fast electronic parallel CPU. An IOP acts as a specialized processor fetching and running I/O channel programs autonomously.',
      },
      {
        id: 'B',
        text: 'Peripherals connect directly to CPU ALU pins without buffering; the IOP forces the CPU to execute every individual I/O byte transfer manually.',
        explanation: 'Incorrect. Direct connection is impossible due to speed/voltage/format mismatches, and the entire purpose of an IOP is offloading I/O program execution from the CPU.',
      },
      {
        id: 'C',
        text: 'An I/O Interface only converts AC wall power to DC, while the IOP replaces Main Memory.',
        explanation: 'Incorrect. An I/O interface handles logical address decoding, data buffering, status reporting, and error detection, and the IOP shares Main Memory with the CPU.',
      },
      {
        id: 'D',
        text: 'CPU–IOP communication prevents DMA from ever accessing Main Memory.',
        explanation: 'Incorrect. IOPs rely directly on DMA paths into Main Memory to execute I/O commands and move data blocks.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'An I/O Interface is specialized hardware bridging the CPU system bus and peripheral devices to resolve major electrical, timing, and data-format disparities.',
      keyPoints: [
        'Why Required: (1) Speed mismatch (nanosecond CPU vs. millisecond electromechanical peripherals), (2) Signal mismatch (electronic logic vs. electromechanical/optical transducers), (3) Data format differences (parallel CPU words vs. serial peripheral streams), and (4) Independent operating modes.',
        'Core Functions of an I/O Interface: Chip-select address decoding, bidirectional data buffering (Port A/B registers), status & control flag reporting, timing synchronization, and error detection (parity/checksum).',
        'CPU–IOP Communication Sequence: (1) CPU prepares an I/O program in main memory and sends a "Start I/O" instruction to the I/O Processor (IOP). (2) IOP independently fetches and executes I/O channel commands directly from memory and transfers data via DMA. (3) Upon completion or error, IOP writes a status word to memory and sends an interrupt to the CPU, which checks the status.',
      ],
      examTip: 'Draw the 4-step handshake sequence between CPU and IOP (Test IOP -> Start IOP -> IOP runs I/O program & DMA -> Interrupt CPU + Read Status).',
    },
    rubricPoints: [
      'Lists the 4 reasons I/O interfaces are required (speed, format, signal, mode)',
      'Describes interface functions (decoding, buffering, status, error detection)',
      'Traces the CPU-IOP autonomous command and completion interrupt sequence',
    ],
  },
  {
    id: 'coa-u5-q5',
    subjectId: 'coa',
    unitNumber: 5,
    questionNumber: 5,
    topic: 'Asynchronous Data Transfer (Strobe vs. Handshaking)',
    tag: 'Conceptual',
    examPrompt: 'What is Asynchronous Data Transfer? Explain Strobe Control and Handshaking mechanisms in detail.',
    quizStem: 'What key limitation of Strobe Control is solved by the two-wire Handshaking protocol during Asynchronous Data Transfer?',
    options: [
      {
        id: 'A',
        text: 'Strobe Control uses two control wires whereas Handshaking uses a shared global clock signal.',
        explanation: 'Incorrect. Strobe Control uses a single control wire (Strobe), and Handshaking is asynchronous (no shared clock) using two mutual acknowledgment wires.',
      },
      {
        id: 'B',
        text: 'Strobe Control uses a single Strobe line and provides no confirmation that the destination received the data, whereas Handshaking uses Data Valid and Data Accepted lines for reliable mutual acknowledgment.',
        explanation: 'Correct. In Handshaking: Source puts data + asserts Data Valid -> Destination reads data + asserts Data Accepted -> Source drops Data Valid -> Destination drops Data Accepted. This self-timed cycle guarantees reliable receipt.',
      },
      {
        id: 'C',
        text: 'Strobe Control only works for Destination-Initiated transfers and cannot support Source-Initiated transfers.',
        explanation: 'Incorrect. Strobe Control supports both Source-Initiated and Destination-Initiated variants; its drawback is lack of receiver confirmation.',
      },
      {
        id: 'D',
        text: 'Handshaking eliminates the Data Bus and transmits both data and timing on a single Strobe pin.',
        explanation: 'Incorrect. Handshaking uses dedicated Data Bus lines plus two control wires (Data Valid and Data Accepted).',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'When two communicating units operate with independent internal clocks, they use Asynchronous Data Transfer coordinated by control signals (Strobe Control or Handshaking) rather than a shared clock.',
      keyPoints: [
        'Strobe Control (1 Control Line): Uses a single Strobe pulse to signify valid bus data. In Source-Initiated Strobe, the source places data on the bus then activates Strobe; in Destination-Initiated Strobe, the destination activates Strobe requesting the source to place data. Limitation: No feedback confirmation that the receiver actually captured the data (or that the sender placed it in time).',
        'Handshaking (2 Control Lines — Data Valid & Data Accepted): Adds a return acknowledgment line for full self-timed reliability.',
        'Source-Initiated Handshaking Cycle: (1) Source places data on bus and enables Data Valid -> (2) Destination accepts data and enables Data Accepted -> (3) Source disables Data Valid and removes data -> (4) Destination disables Data Accepted, ready for next transfer.',
        'Advantage of Handshaking: Immune to varying circuit delays; if one unit fails, a timeout mechanism cleanly detects the fault.',
      ],
      examTip: 'Always sketch the 4-step timing diagram / arrow sequence for Source-Initiated Handshaking (Data Valid ↑ -> Data Accepted ↑ -> Data Valid ↓ -> Data Accepted ↓).',
    },
    rubricPoints: [
      'Defines Asynchronous transfer (independent clocks)',
      'Explains Source- and Destination-Initiated Strobe + lack-of-ACK flaw',
      'Traces all 4 steps of Handshaking with Data Valid and Data Accepted',
    ],
  },
  {
    id: 'coa-u5-q6',
    subjectId: 'coa',
    unitNumber: 5,
    questionNumber: 6,
    topic: 'Synchronous vs. Asynchronous Serial Communication',
    tag: 'Conceptual',
    examPrompt: 'Define and differentiate between Synchronous and Asynchronous Serial Communication with examples.',
    quizStem: 'Which comparison accurately distinguishes Synchronous Serial Communication from Asynchronous Serial Communication?',
    options: [
      {
        id: 'A',
        text: 'Synchronous sends one byte at a time framed by Start/Stop bits (e.g., UART, RS-232), whereas Asynchronous uses a shared clock for continuous frames (e.g., SPI, I2C).',
        explanation: 'Incorrect. This reverses the two modes: Start/Stop bits per character belong to Asynchronous serial (UART/RS-232), while shared clock continuous frames belong to Synchronous serial (SPI/I2C/Ethernet).',
      },
      {
        id: 'B',
        text: 'Synchronous uses a shared clock signal to transmit continuous blocks/frames with low overhead and high speed (SPI, I2C, Ethernet), whereas Asynchronous uses no shared clock and frames each byte with Start/Stop bits (UART, RS-232, Keyboard).',
        explanation: 'Correct. Synchronous protocols eliminate per-byte start/stop framing overhead by synchronizing via a shared clock or sync preamble, while Asynchronous protocols resynchronize per character using Start (0) and Stop (1) bits.',
      },
      {
        id: 'C',
        text: 'Asynchronous serial communication has lower framing overhead and higher throughput than Synchronous serial communication.',
        explanation: 'Incorrect. Adding 1 Start bit + 1–2 Stop bits to every 8-bit byte adds 20–30% overhead, making Asynchronous slower than Synchronous block transfers.',
      },
      {
        id: 'D',
        text: 'Both Synchronous and Asynchronous serial communication transmit 32 bits simultaneously across 32 parallel wires.',
        explanation: 'Incorrect. Serial communication transmits bits sequentially one at a time over a single data channel (unlike parallel buses).',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'Serial communication transmits binary data one bit at a time over a single communication line, synchronized either continuously via a shared clock (Synchronous) or character-by-character via Start/Stop framing bits (Asynchronous).',
      keyPoints: [
        'Synchronous Serial Communication: Sender and receiver share a common clock line (or embed clock timing into the signal) and exchange continuous streams/frames of bytes preceded by sync headers. Very low bit overhead and high data rates.',
        'Asynchronous Serial Communication: No shared clock wire between transmitter and receiver; both agree on a baud rate. Each individual character (byte) is framed with a Start bit (logic 0), 7–8 data bits, optional parity bit, and 1–2 Stop bits (logic 1). Simple and inexpensive for sporadic data, but higher overhead.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Synchronous Communication', 'Asynchronous Communication'],
        rows: [
          ['Clock Signal', 'Shared clock signal between sender & receiver', 'No shared clock; uses Start & Stop bits per character'],
          ['Data Unit', 'Continuous blocks / frames of data', 'One character (byte) at a time'],
          ['Overhead & Speed', 'Low overhead, high speed', 'Higher overhead (start/stop bits), slower'],
          ['Examples', 'SPI, I2C, Ethernet', 'UART, RS-232, Keyboard'],
        ],
      },
      examTip: 'Draw a quick asynchronous character frame ([Idle 1] [Start 0] [D0..D7] [Parity] [Stop 1]) next to your comparison table.',
    },
    rubricPoints: [
      'Defines serial communication (bit-by-bit)',
      'Contrasts Clock Signal, Data Unit, Overhead/Speed in a table',
      'Gives real protocol examples for both (SPI/I2C/Ethernet vs. UART/RS-232)',
    ],
  },
];
