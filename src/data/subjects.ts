import type { SubjectMeta, SubjectId } from '../types/study';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'ds',
    code: 'BCS301',
    name: 'Data Structure',
    shortName: 'Data Structures',
    chartColor: '#0F5132',
    questionsPdf: '/assets/aistudio/Data_Structure__BCS301__High-Probability_Questions_dcb06910.pdf',
    solutionsPdf: '/assets/aistudio/Data_Structure__BCS301__Unit-Wise_Solutions_dc4d121e.pdf',
    units: [
      { unitNumber: 1, title: 'Introduction, Arrays & Linked Lists', shortTitle: 'Arrays & Lists' },
      { unitNumber: 2, title: 'Stacks, Recursion & Queues', shortTitle: 'Stacks & Queues' },
      { unitNumber: 3, title: 'Searching, Hashing & Sorting', shortTitle: 'Hashing & Sorting' },
      { unitNumber: 4, title: 'Trees', shortTitle: 'Trees' },
      { unitNumber: 5, title: 'Graphs', shortTitle: 'Graphs' },
    ],
  },
  {
    id: 'coa',
    code: 'BCS302',
    name: 'Computer Organization and Architecture',
    shortName: 'COA',
    chartColor: '#0E7490',
    questionsPdf: '/assets/aistudio/COA__BCS302__High-Probability_Questions_654ac9e6.pdf',
    solutionsPdf: '/assets/aistudio/COA__BCS302__Unit-Wise_Solutions_2743ba95.pdf',
    units: [
      { unitNumber: 1, title: 'Introduction, Bus Architecture & Processor Organization', shortTitle: 'Buses & CPU' },
      { unitNumber: 2, title: 'Arithmetic and Logic Unit (ALU)', shortTitle: 'ALU & Arithmetic' },
      { unitNumber: 3, title: 'Control Unit & Pipelining', shortTitle: 'Control & Pipeline' },
      { unitNumber: 4, title: 'Memory Organization', shortTitle: 'Memory Hierarchy' },
      { unitNumber: 5, title: 'Input / Output Organization', shortTitle: 'I/O & DMA' },
    ],
  },
  {
    id: 'de',
    code: 'BOE310 / KOE039',
    name: 'Digital Electronics',
    shortName: 'Digital Electronics',
    chartColor: '#B45309',
    questionsPdf: '/assets/aistudio/Digital_Electronics__BOE310__High-Probability_Questions_91e95e87.pdf',
    solutionsPdf: '/assets/aistudio/Digital_Electronics__BOE310__Unit-Wise_Solutions_13115b8e.pdf',
    units: [
      { unitNumber: 1, title: 'Number Systems, Boolean Algebra & K-Map Simplification', shortTitle: 'Boolean & K-Map' },
      { unitNumber: 2, title: 'Combinational Logic Circuits', shortTitle: 'Combinational' },
      { unitNumber: 3, title: 'Sequential Logic Circuits (Flip-Flops, Shift Registers & Counters)', shortTitle: 'Sequential Logic' },
      { unitNumber: 4, title: 'Synchronous & Asynchronous Sequential Circuits & Hazards', shortTitle: 'Hazards & FSM' },
      { unitNumber: 5, title: 'Digital Logic Families, Memory & Programmable Logic Devices', shortTitle: 'Logic Families & PLD' },
    ],
  },
  {
    id: 'dstl',
    code: 'BCS303',
    name: 'Discrete Structures & Theory of Logic',
    shortName: 'DSTL',
    chartColor: '#4338CA',
    questionsPdf: '/assets/aistudio/DSTL__BCS303__High-Probability_Questions_20e0107a.pdf',
    solutionsPdf: '/assets/aistudio/DSTL__BCS303__Unit-Wise_Solutions_3b3b099b.pdf',
    units: [
      { unitNumber: 1, title: 'Set Theory, Relations, POSET & Lattices', shortTitle: 'Relations & Lattices' },
      { unitNumber: 2, title: 'Functions & Boolean Algebra', shortTitle: 'Functions & Boolean' },
      { unitNumber: 3, title: 'Theory of Logics (Propositional & Predicate Logic)', shortTitle: 'Logic & Inference' },
      { unitNumber: 4, title: 'Algebraic Structures', shortTitle: 'Groups & Fields' },
      { unitNumber: 5, title: 'Graphs & Combinatorics', shortTitle: 'Graphs & Counting' },
    ],
  },
  {
    id: 'python',
    code: 'BCC302',
    name: 'Python Programming',
    shortName: 'Python',
    chartColor: '#0D9488',
    questionsPdf: '/assets/aistudio/Python_Programming__BCC302__High-Probability_Questions_7c900791.pdf',
    solutionsPdf: '/assets/aistudio/Python_Programming__BCC302__Unit-Wise_Solutions_4b054b9b.pdf',
    units: [
      { unitNumber: 1, title: 'Introduction, Operators, Expressions & Conditional Statements', shortTitle: 'Basics & Control' },
      { unitNumber: 2, title: 'Loops, Functions & Strings', shortTitle: 'Loops & Strings' },
      { unitNumber: 3, title: 'Lists, Tuples, Dictionaries & Sets', shortTitle: 'Data Collections' },
      { unitNumber: 4, title: 'File Handling, Exceptions, Modules & Regular Expressions', shortTitle: 'Files, RegEx & Errors' },
      { unitNumber: 5, title: 'NumPy, Pandas, Matplotlib, Tkinter & OOP', shortTitle: 'Libraries & OOP' },
    ],
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectMeta> = SUBJECTS.reduce(
  (acc, subject) => {
    acc[subject.id] = subject;
    return acc;
  },
  {} as Record<SubjectId, SubjectMeta>
);

export function getUnitTitle(subjectId: SubjectId, unitNumber: number): string {
  const unit = SUBJECT_MAP[subjectId]?.units.find((u) => u.unitNumber === unitNumber);
  return unit ? unit.title : `Unit ${unitNumber}`;
}
