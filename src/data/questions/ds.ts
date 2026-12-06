import type { QuestionItem } from '../../types/study';

export const DS_QUESTIONS: QuestionItem[] = [
  // UNIT 1
  {
    id: 'ds-u1-q1',
    subjectId: 'ds',
    unitNumber: 1,
    questionNumber: 1,
    topic: '2D Array Address Calculation (Row & Column Major)',
    tag: 'Numerical',
    examPrompt: '[Numerical] Given ARR[-5..15, 10..20], base address B = 2500, and element size w = 2 bytes, find dimension lengths, total elements, and LOC(ARR[10][15]) in Row Major Order.',
    quizStem: 'For 2D array ARR[-5..15, 10..20] with B = 2500 and w = 2 bytes, what are the total elements and the Row Major address LOC(ARR[10][15])?',
    options: [
      {
        id: 'A',
        text: 'Total elements = 231 (21 rows x 11 columns), and LOC(ARR[10][15]) = 2840.',
        explanation: 'Correct. Rows M = 15 - (-5) + 1 = 21, Cols N = 20 - 10 + 1 = 11 -> 231 elements. Row Major: 2500 + 2 x [(10 - (-5)) x 11 + (15 - 10)] = 2500 + 2 x [165 + 5] = 2500 + 340 = 2840.',
      },
      {
        id: 'B',
        text: 'Total elements = 200 (20 rows x 10 columns), and LOC(ARR[10][15]) = 2810.',
        explanation: 'Incorrect. Dimension length is U - L + 1 (inclusive of both bounds), not U - L. Forgetting "+ 1" yields 20 and 10 instead of 21 and 11.',
      },
      {
        id: 'C',
        text: 'Total elements = 231, and LOC(ARR[10][15]) = 2740 (computed using Column Major Order).',
        explanation: 'Incorrect. 2500 + 2 x [(15 - 10) x 21 + (10 - (-5))] = 2500 + 2 x 120 = 2740 is the Column Major address, whereas the question asked for Row Major Order.',
      },
      {
        id: 'D',
        text: 'Total elements = 231, and LOC(ARR[10][15]) = 2670 (forgetting to multiply by element size w = 2).',
        explanation: 'Incorrect. Offset 170 must be multiplied by w = 2 bytes per element before adding to Base Address 2500 (2500 + 340 = 2840).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Multidimensional arrays are linearized into contiguous 1D memory either row-by-row (Row Major Order, used in C/C++) or column-by-column (Column Major Order, used in Fortran/MATLAB).',
      keyPoints: [
        'For A[L1..U1, L2..U2], number of rows M = U1 - L1 + 1 and number of columns N = U2 - L2 + 1; Total Elements = M x N.',
        'Row Major Order Formula: LOC(A[i][j]) = B + w x [ (i - L1) x N + (j - L2) ].',
        'Column Major Order Formula: LOC(A[i][j]) = B + w x [ (j - L2) x M + (i - L1) ].',
        'Notice the quick check: Row Major multiplies row offset (i - L1) by column count N; Column Major multiplies column offset (j - L2) by row count M.',
      ],
      workedExample: `Given: ARR[-5..15, 10..20], B = 2500, w = 2 bytes\nRows M = 15 - (-5) + 1 = 21\nCols N = 20 - 10 + 1 = 11\nTotal elements = 21 x 11 = 231\n\nRow Major LOC(ARR[10][15]):\n= 2500 + 2 x [ (10 - (-5)) x 11 + (15 - 10) ]\n= 2500 + 2 x [ 15 x 11 + 5 ]\n= 2500 + 2 x [ 165 + 5 ] = 2500 + 340 = 2840\n\n(For comparison, Column Major = 2500 + 2 x [ 5 x 21 + 15 ] = 2740)`,
      examTip: 'Always double-check negative lower bounds: 10 - (-5) = 15, NOT 5! That sign mistake is the #1 error in BCS301 exams.',
    },
    rubricPoints: [
      'Computes M = 21, N = 11, and total elements = 231 using U - L + 1',
      'Writes both Row Major and Column Major formulas cleanly',
      'Substitutes negative lower bound properly to reach 2840',
    ],
  },
  {
    id: 'ds-u1-q2',
    subjectId: 'ds',
    unitNumber: 1,
    questionNumber: 2,
    topic: 'Asymptotic Notations, Time-Space Trade-off & ADT',
    tag: 'Conceptual',
    examPrompt: 'Explain Asymptotic Notations (Big Oh, Big Theta, Big Omega) with suitable diagrams. Define Time-Space Trade-off, Abstract Data Types (ADT), and Best/Average/Worst-case complexity.',
    quizStem: 'Which formal inequality accurately pairs Big-Oh, Big-Omega, and Big-Theta with their respective asymptotic bounds?',
    options: [
      {
        id: 'A',
        text: 'Big-Oh O(g(n)) gives the asymptotic upper bound (f(n) <= c·g(n)), Big-Omega Ω(g(n)) gives the asymptotic lower bound (f(n) >= c·g(n)), and Big-Theta Θ(g(n)) gives the tight bound (c1·g(n) <= f(n) <= c2·g(n)) for all n >= n0.',
        explanation: 'Correct. Big-Oh bounds worst-case upper growth, Big-Omega bounds best-case lower growth, and Big-Theta sandwiches f(n) tightly between two constant multiples of g(n).',
      },
      {
        id: 'B',
        text: 'Big-Oh gives the lower bound, Big-Omega gives the upper bound, and Big-Theta applies only to O(1) constant algorithms.',
        explanation: 'Incorrect. This swaps Big-Oh and Big-Omega, and Big-Theta applies to any growth rate where upper and lower bounds match asymptotically.',
      },
      {
        id: 'C',
        text: 'Time-Space Trade-off means reducing memory always reduces execution time simultaneously, and an ADT specifies exact C pointer layout in RAM.',
        explanation: 'Incorrect. Time-Space Trade-off means improving speed often consumes more memory (e.g., hash tables/caching), and an ADT hides implementation details behind behavior/operations.',
      },
      {
        id: 'D',
        text: 'Asymptotic notations measure exact CPU runtime in nanoseconds for n = 10.',
        explanation: 'Incorrect. Asymptotic notations ignore machine-dependent constants and small inputs (n < n0) to capture growth rate as n -> infinity.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Asymptotic notations describe how an algorithm’s running time or memory scales as input size n grows large, independent of hardware speed or compiler optimizations.',
      keyPoints: [
        'Big-Oh O(g(n)) — Asymptotic Upper Bound: f(n) = O(g(n)) iff there exist constants c > 0 and n0 >= 1 such that 0 <= f(n) <= c·g(n) for all n >= n0. Commonly used for Worst-Case analysis.',
        'Big-Omega Ω(g(n)) — Asymptotic Lower Bound: f(n) = Ω(g(n)) iff 0 <= c·g(n) <= f(n) for all n >= n0. Describes minimum work required (Best-Case).',
        'Big-Theta Θ(g(n)) — Asymptotic Tight Bound: f(n) = Θ(g(n)) iff c1·g(n) <= f(n) <= c2·g(n) for all n >= n0. Captures exact growth order when upper and lower bounds coincide.',
        'Time-Space Trade-off: Designing an algorithm to run faster by using extra memory (e.g., Hash Tables, Memoization, Lookup Tables) or saving memory by recomputing results on the fly.',
        'Abstract Data Type (ADT): A mathematical specification of data values and allowed operations (e.g., Stack with push/pop/peek) completely decoupled from whether it is implemented via arrays or linked lists.',
      ],
      examTip: 'Draw three clean f(n) vs. n graphs marking the crossover point n0 for Big-Oh (c·g above f), Big-Omega (c·g below f), and Big-Theta (f sandwiched between c1·g and c2·g).',
    },
    rubricPoints: [
      'States formal definitions & inequalities for O, Ω, and Θ with constants c, n0',
      'Defines Best, Average, and Worst-case complexity',
      'Explains Time-Space Trade-off with a concrete example',
      'Defines Abstract Data Type (ADT) clearly',
    ],
  },
  {
    id: 'ds-u1-q3',
    subjectId: 'ds',
    unitNumber: 1,
    questionNumber: 3,
    topic: 'Polynomial Addition Using Linked List',
    tag: 'Coding',
    examPrompt: 'Explain how to represent a polynomial using a Linked List and write a C program/algorithm to add two polynomials.',
    quizStem: 'When adding two polynomials stored as linked lists sorted in descending order of exponents (p1 and p2), what is the correct merge logic when p1->exp == p2->exp versus p1->exp > p2->exp?',
    options: [
      {
        id: 'A',
        text: 'If p1->exp == p2->exp, add coefficients (p1->coeff + p2->coeff) with that exponent and advance both pointers; if p1->exp > p2->exp, copy p1’s term and advance only p1; finally append any remaining terms of p1 or p2.',
        explanation: 'Correct. This single-pass O(m + n) merge aligns matching exponents, preserves descending order by emitting the larger exponent first, and drains any leftover tail list.',
      },
      {
        id: 'B',
        text: 'Multiply both exponents when p1->exp == p2->exp and stop immediately as soon as either list becomes NULL.',
        explanation: 'Incorrect. Adding like terms adds coefficients while keeping the exponent unchanged, and stopping early drops all remaining terms of the longer polynomial.',
      },
      {
        id: 'C',
        text: 'Store only coefficients in each node without an exponent field so sparse polynomials like x^100 + 1 require 101 nodes.',
        explanation: 'Incorrect. The whole advantage of Linked List polynomial representation is storing (coeff, exp, next) per non-zero term so x^100 + 1 uses only 2 nodes.',
      },
      {
        id: 'D',
        text: 'Use nested O(m x n) loops even when both lists are already sorted in descending order.',
        explanation: 'Incorrect. Sorted linked lists allow a clean linear O(m + n) two-pointer merge rather than quadratic scanning.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A polynomial such as 5x^3 + 4x^2 + 2 is represented space-efficiently as a Singly Linked List where each node stores three fields: coeff, exp, and a next pointer, ordered by decreasing exponents.',
      keyPoints: [
        'Node Structure: struct Node { int coeff, exp; struct Node *next; }; avoids wasting memory on zero-coefficient terms.',
        'Addition Algorithm: Traverse p1 and p2 simultaneously using a merge pattern. Emit the term with the larger exponent, or sum coefficients when exponents match (advancing both).',
        'Cleanup Loops: After the main while (p1 && p2) loop exits, copy any remaining nodes from whichever polynomial is non-empty.',
        'Time Complexity: O(m + n) where m and n are the numbers of terms in the two polynomials.',
      ],
      codeBlock: {
        language: 'c',
        code: `struct Node { int coeff, exp; struct Node *next; };

struct Node* addPoly(struct Node* p1, struct Node* p2) {
    struct Node *res = NULL, *tail = NULL;
    while (p1 && p2) {
        int c, e;
        if (p1->exp > p2->exp) {
            c = p1->coeff; e = p1->exp; p1 = p1->next;
        } else if (p2->exp > p1->exp) {
            c = p2->coeff; e = p2->exp; p2 = p2->next;
        } else {
            c = p1->coeff + p2->coeff; e = p1->exp;
            p1 = p1->next; p2 = p2->next;
        }
        if (c != 0) appendNode(&res, &tail, c, e);
    }
    while (p1) { appendNode(&res, &tail, p1->coeff, p1->exp); p1 = p1->next; }
    while (p2) { appendNode(&res, &tail, p2->coeff, p2->exp); p2 = p2->next; }
    return res;
}`,
      },
      examTip: 'Include the `if (c != 0)` guard when adding equal-exponent terms so cancelling terms (e.g., +3x^2 and -3x^2) are cleanly omitted.',
    },
    rubricPoints: [
      'Defines struct Node with coeff, exp, and next fields',
      'Handles all 3 comparison branches (p1->exp > p2->exp, <, and ==)',
      'Copies remaining tail nodes of p1 and p2 after main loop',
    ],
  },
  {
    id: 'ds-u1-q4',
    subjectId: 'ds',
    unitNumber: 1,
    questionNumber: 4,
    topic: 'Arrays vs. Linked Lists',
    tag: 'Conceptual',
    examPrompt: 'Differentiate between Arrays and Linked Lists (advantages and disadvantages).',
    quizStem: 'Which statement accurately compares memory layout, element access, and mid-sequence insertion/deletion between Arrays and Linked Lists?',
    options: [
      {
        id: 'A',
        text: 'Arrays use contiguous fixed-size memory with O(1) random access and costly O(n) insertions/deletions due to shifting; Linked Lists use non-contiguous dynamic nodes with O(n) sequential access, O(1) insertion/deletion once positioned, and extra pointer memory overhead.',
        explanation: 'Correct. Contiguous allocation enables direct address arithmetic (O(1) lookup) but forces shifting on inserts; linked nodes grow dynamically and rewire pointers in O(1) at the cost of sequential traversal and pointer bytes.',
      },
      {
        id: 'B',
        text: 'Linked Lists support O(1) random index access via base + i*w and require zero extra memory beyond the payload.',
        explanation: 'Incorrect. O(1) index calculation requires contiguous array storage, and every linked list node needs extra memory for next (and prev) pointers.',
      },
      {
        id: 'C',
        text: 'Arrays grow and shrink dynamically in O(1) without reallocation and never waste unused pre-allocated slots.',
        explanation: 'Incorrect. Static arrays have fixed size at allocation, causing either wasted unused slots or expensive reallocation/copying.',
      },
      {
        id: 'D',
        text: 'Binary search runs in O(log n) equally well on both Arrays and Singly Linked Lists.',
        explanation: 'Incorrect. Binary search requires O(1) middle-element random access, which arrays provide but linked lists do not (finding the midpoint takes O(n)).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Arrays and Linked Lists are the two foundational linear data structures, offering opposite trade-offs between direct indexed access and dynamic structural modification.',
      keyPoints: [
        'Arrays excel when size is known in advance, cache locality matters, and fast O(1) indexed lookup or Binary Search is needed.',
        'Linked Lists excel when dataset size fluctuates unpredictably and frequent insertions or deletions occur at the front or middle once a node pointer is known.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Array', 'Linked List'],
        rows: [
          ['Memory Allocation', 'Contiguous, static (fixed size)', 'Non-contiguous, dynamic (grows/shrinks at runtime)'],
          ['Access Time', 'Random access in O(1) via index', 'Sequential access in O(n)'],
          ['Insertion / Deletion', 'Costly O(n) due to element shifting', 'Fast O(1) once pointer to position is known'],
          ['Memory Overhead', 'No extra pointer memory needed', 'Extra memory required per node for pointer(s)'],
        ],
      },
      examTip: 'Add one extra row noting Cache Locality (Arrays have high spatial cache locality; Linked Lists suffer cache misses due to scattered heap nodes).',
    },
    rubricPoints: [
      'Compares Memory Allocation (contiguous vs. dynamic non-contiguous)',
      'Compares Access Time (O(1) vs. O(n))',
      'Compares Insertion/Deletion (O(n) shifting vs. O(1) pointer update)',
      'Notes pointer memory overhead in Linked Lists',
    ],
  },
  {
    id: 'ds-u1-q5',
    subjectId: 'ds',
    unitNumber: 1,
    questionNumber: 5,
    topic: 'Doubly Linked List & SLL Node Insertion',
    tag: 'Coding',
    examPrompt: 'Discuss Doubly Linked List and its advantages over Singly Linked List. Write an algorithm/C function to insert a node after a given node in a singly linked list.',
    quizStem: 'When inserting `newNode` right after `prevNode` in a Singly Linked List, what is the ONLY safe pointer assignment order (to avoid losing the rest of the list)?',
    options: [
      {
        id: 'A',
        text: 'First set prevNode->next = newNode; then set newNode->next = prevNode->next.',
        explanation: 'Incorrect. Overwriting prevNode->next first creates a self-loop (newNode->next = newNode) and permanently leaks the entire remaining tail of the list!',
      },
      {
        id: 'B',
        text: 'First set newNode->next = prevNode->next; then set prevNode->next = newNode.',
        explanation: 'Correct. Linking newNode to the existing successor first preserves the list tail before rewiring prevNode->next to point to newNode.',
      },
      {
        id: 'C',
        text: 'Set newNode->next = NULL; then set prevNode->next = newNode.',
        explanation: 'Incorrect. Setting newNode->next = NULL truncates and leaks every node that previously followed prevNode.',
      },
      {
        id: 'D',
        text: 'Traverse from head to tail and swap all data fields right by one position.',
        explanation: 'Incorrect. Shifting data defeats the O(1) pointer-insertion benefit of linked lists.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary: 'A Doubly Linked List (DLL) stores both `prev` and `next` pointers alongside `data` in every node, trading one extra pointer per node for flexible two-way navigation and O(1) deletion of a known node.',
      keyPoints: [
        'Advantages of DLL over SLL: (1) Bidirectional traversal (forward and backward), (2) O(1) deletion of a given node pointer without needing to traverse from head to locate its predecessor, (3) Direct insertion immediately before a given node in O(1).',
        'Disadvantage of DLL: Extra memory per node for the `prev` pointer and slightly more pointer updates during insert/delete.',
        'SLL Insert-After Logic: Validate `prevNode != NULL`, allocate `newNode`, assign `newNode->data = x`, preserve the tail via `newNode->next = prevNode->next`, and finally link `prevNode->next = newNode`.',
      ],
      codeBlock: {
        language: 'c',
        code: `// Insert a new node with value 'x' after a given node 'prevNode' in SLL
void insertAfter(struct Node* prevNode, int x) {
    if (prevNode == NULL) return;
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = x;
    newNode->next = prevNode->next;
    prevNode->next = newNode;
}`,
      },
      examTip: 'Draw a quick 3-node before/after pointer diagram numbering Step 1 (`newNode->next`) and Step 2 (`prevNode->next`) to prove you never lose the tail pointer.',
    },
    rubricPoints: [
      'Defines DLL node structure (prev, data, next)',
      'States 3 concrete advantages of DLL over SLL',
      'Writes null-checked C code with safe pointer order',
    ],
  },
  {
    id: 'ds-u1-q6',
    subjectId: 'ds',
    unitNumber: 1,
    questionNumber: 6,
    topic: 'Sparse Matrix & 3-Tuple Representation',
    tag: 'Conceptual',
    examPrompt: 'Define a Sparse Matrix and explain its space-efficient representation.',
    quizStem: 'In the 3-Tuple (Triplet) array representation of an R x C Sparse Matrix containing K non-zero elements, what is stored in Row 0 and how many total rows does the triplet table have?',
    options: [
      {
        id: 'A',
        text: 'Row 0 stores the header (Total Rows, Total Cols, Non-Zero Count K), and each of the subsequent K rows stores (Row Index, Col Index, Value), giving K + 1 rows total.',
        explanation: 'Correct. The header row records matrix dimensions and non-zero count K, followed by one triplet row per non-zero entry, saving memory whenever 3(K + 1) < R x C.',
      },
      {
        id: 'B',
        text: 'Row 0 stores only the zero elements, and the table always has R x C rows.',
        explanation: 'Incorrect. Storing zero elements or R x C rows defeats the entire purpose of sparse compression.',
      },
      {
        id: 'C',
        text: 'Row 0 stores the determinant and inverse of the matrix, followed by diagonal entries only.',
        explanation: 'Incorrect. Sparse matrices need not be square or diagonal; triplet form stores arbitrary non-zero (row, col, value) entries.',
      },
      {
        id: 'D',
        text: 'Each row stores 2 values (Row Index, Value) and omits Column Index.',
        explanation: 'Incorrect. Without the Column Index, the original matrix cannot be reconstructed unambiguously.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A Sparse Matrix is a matrix in which the vast majority of elements are zero. Storing all zero entries in a standard 2D array wastes both memory and CPU traversal time.',
      keyPoints: [
        '3-Tuple (Triplet) Array Representation: Uses a compact (K + 1) x 3 matrix where K is the count of non-zero elements.',
        'Header Row (Row 0): Stores (Total Rows, Total Columns, Count of Non-Zero Elements K).',
        'Data Rows (Rows 1 to K): Each row stores (Row Index, Column Index, Non-Zero Value) in row-major order.',
        'Linked List Alternative: When non-zero entries change frequently, each non-zero element is stored as a node (row, col, value, next) or orthogonal row/column circular lists.',
        'Space Savings Condition: Triplet representation saves memory whenever 3(K + 1) < R x C.',
      ],
      workedExample: `Example 4x5 Matrix with 4 non-zeros: (0,2)=3, (1,0)=5, (2,4)=7, (3,1)=9\nTriplet Table (5 rows x 3 cols):\nRow 0 (Header): [ 4,  5,  4 ]\nRow 1:          [ 0,  2,  3 ]\nRow 2:          [ 1,  0,  5 ]\nRow 3:          [ 2,  4,  7 ]\nRow 4:          [ 3,  1,  9 ]`,
      examTip: 'Show a small 4x5 sparse matrix alongside its 5x3 triplet table and state the memory break-even condition 3(K+1) < R*C.',
    },
    rubricPoints: [
      'Defines Sparse Matrix accurately',
      'Explains 3-Tuple header row (Rows, Cols, Non-Zeros) and data rows (Row, Col, Val)',
      'Gives a worked example showing space savings',
    ],
  },

  // UNIT 2
  {
    id: 'ds-u2-q1',
    subjectId: 'ds',
    unitNumber: 2,
    questionNumber: 1,
    topic: 'Infix to Postfix Conversion & Stack Trace',
    tag: 'Numerical',
    examPrompt: 'Write an algorithm to convert an Infix expression to a Postfix expression and trace it for A + (B * C - (D / E ^ F) * G) * H.',
    quizStem: 'What is the exact Postfix expression produced from the Infix expression A + (B * C - (D / E ^ F) * G) * H, and how is the right-associative exponent operator `^` handled on the stack?',
    options: [
      {
        id: 'A',
        text: 'A B C * D E F ^ / G * - H * + ; for right-associative `^`, pop only operators with strictly higher precedence (never pop an equal-precedence `^`).',
        explanation: 'Correct. Evaluating inside-out: E ^ F -> E F ^, D / (E^F) -> D E F ^ /, times G -> D E F ^ / G *, subtracted from B*C -> B C * D E F ^ / G * -, times H -> ... H *, plus A -> A B C * D E F ^ / G * - H * +.',
      },
      {
        id: 'B',
        text: 'A B + C * D E / F ^ G * - H * ; pop equal-precedence `^` immediately.',
        explanation: 'Incorrect. This fails parentheses grouping (evaluating A + B first instead of last) and mishandles right-associativity of `^`.',
      },
      {
        id: 'C',
        text: 'A B C * D E / F ^ G * - H * + ; `/` has higher precedence than `^`.',
        explanation: 'Incorrect. Exponentiation `^` has strictly higher precedence than `*` and `/`, so `E ^ F` must appear as `E F ^` before `/`.',
      },
      {
        id: 'D',
        text: 'A B C D E F ^ / G * - * H * + ; operands are pushed onto the operator stack.',
        explanation: 'Incorrect. Operands go straight to the output stream, and `B * C` must output `*` before `D` when `-` is encountered.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Infix-to-Postfix conversion uses an operator stack to reorder operators according to precedence (`^` > `*, /` > `+, -`), associativity, and parentheses so the expression can be evaluated in a single left-to-right pass without brackets.',
      keyPoints: [
        'Step 1 (Operand): Append directly to postfix output.',
        'Step 2 (Opening `(`): Push onto operator stack.',
        'Step 3 (Closing `)`): Pop and output operators until matching `(` is popped and discarded.',
        'Step 4 (Operator op): Pop and output stack top operators while top has higher or equal precedence (for left-associative `+,-,*,/`) or strictly higher precedence (for right-associative `^`), then push `op`.',
        'Step 5 (End of input): Pop and output all remaining operators from the stack.',
      ],
      workedExample: `Trace for: A + (B * C - (D / E ^ F) * G) * H\nScan A            -> Stack: (empty) | Out: A\nScan + ( B * C    -> Stack: + ( *   | Out: A B C\nScan -            -> Pop *          | Stack: + ( - | Out: A B C *\nScan ( D / E ^ F ) -> Pop ^ / (     | Stack: + ( - | Out: A B C * D E F ^ /\nScan * G )        -> Pop * - (      | Stack: +     | Out: A B C * D E F ^ / G * -\nScan * H          -> Push * then end -> Pop * +\nFinal Postfix: A B C * D E F ^ / G * - H * +`,
      examTip: 'Draw a 3-column trace table (Scanned Symbol | Stack | Postfix Output) — examiners award step-by-step marks directly from that table.',
    },
    rubricPoints: [
      'States all 5 conversion rules including right-associativity of ^',
      'Traces parentheses and operator pops cleanly',
      'Produces exact final postfix: A B C * D E F ^ / G * - H * +',
    ],
  },
  {
    id: 'ds-u2-q2',
    subjectId: 'ds',
    unitNumber: 2,
    questionNumber: 2,
    topic: 'Postfix Evaluation & Balanced Parentheses',
    tag: 'Conceptual',
    examPrompt: 'Write an algorithm to evaluate a Postfix expression using a stack, and explain balanced parentheses checking using a stack.',
    quizStem: 'During Postfix evaluation of `8 2 -`, when operator `-` is scanned and two values are popped from the stack, which subtraction order is correct?',
    options: [
      {
        id: 'A',
        text: 'Pop first operand as B (2) and second popped operand as A (8), compute A - B = 8 - 2 = 6, and push 6 back onto the stack.',
        explanation: 'Correct. Because stacks are LIFO, the right-hand operand B sits on top and is popped first, while the left-hand operand A is popped second. Computing A op B preserves non-commutative operators (`-`, `/`, `^`).',
      },
      {
        id: 'B',
        text: 'Pop first operand as A (2) and second as B (8), compute 2 - 8 = -6, and push -6.',
        explanation: 'Incorrect. Reversing popped operands breaks non-commutative operations like subtraction (`8 - 2`) and division (`8 / 2`).',
      },
      {
        id: 'C',
        text: 'Push operators onto the stack and ignore operands until the end of the string.',
        explanation: 'Incorrect. Postfix evaluation pushes OPERANDS onto the stack (whereas Infix-to-Postfix pushes operators).',
      },
      {
        id: 'D',
        text: 'For balanced parentheses, an expression is balanced even if opening brackets remain on the stack at the end.',
        explanation: 'Incorrect. Remaining opening brackets mean unmatched delimiters (e.g., `((a+b)`), so the stack MUST be empty at the end to be balanced.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Stacks naturally evaluate Reverse Polish (Postfix) expressions in O(n) time and validate nested delimiters via LIFO matching.',
      keyPoints: [
        'Postfix Evaluation Algorithm: Scan left-to-right. If token is an operand, push it onto the stack. If token is a binary operator `op`, pop B (first pop = right operand) then pop A (second pop = left operand), compute `A op B`, and push the result back. When scanning finishes, the single remaining stack element is the final answer.',
        'Balanced Parentheses Algorithm: Scan string left-to-right. Push every opening bracket `(`, `{`, `[` onto the stack. On any closing bracket `)`, `}`, `]`, if the stack is empty or the top opening bracket does not match its type, immediately return Unbalanced; otherwise pop. After scanning all characters, return Balanced iff the stack is empty.',
      ],
      workedExample: `Evaluate Postfix: 6 2 3 + - 3 8 2 / + *\n6, 2, 3 pushed -> '+' pops 3, 2 -> push 5 (Stack: 6, 5)\n'-' pops B=5, A=6 -> 6 - 5 = 1 (Stack: 1)\n3, 8, 2 pushed -> '/' pops B=2, A=8 -> 8 / 2 = 4 (Stack: 1, 3, 4)\n'+' pops 4, 3 -> push 7 (Stack: 1, 7)\n'*' pops 7, 1 -> push 7 -> Final Answer = 7`,
      examTip: 'Explicitly warn about popping B first and A second (`A op B`) for subtraction and division—it shows mastery of LIFO stack order.',
    },
    rubricPoints: [
      'Pushes operands and pops B (first), A (second) to compute A op B',
      'Explains Balanced Parentheses push/match/pop rules',
      'States final empty-stack check for balanced expressions',
    ],
  },
  {
    id: 'ds-u2-q3',
    subjectId: 'ds',
    unitNumber: 2,
    questionNumber: 3,
    topic: 'Stack Implementation Using Singly Linked List',
    tag: 'Coding',
    examPrompt: 'Write a C program to implement a Stack using a Singly Linked List (showing PUSH and POP operations).',
    quizStem: 'Why should PUSH and POP be performed at the `head` (`top`) of a Singly Linked List rather than at the tail?',
    options: [
      {
        id: 'A',
        text: 'Both PUSH (insert at head) and POP (delete at head) execute in O(1) constant time without traversing the list, and dynamic allocation prevents fixed-size array overflow.',
        explanation: 'Correct. Inserting/deleting at `top` updates only a single pointer in O(1) time, whereas popping from the tail of a singly linked list would require an O(n) traversal to find the penultimate node.',
      },
      {
        id: 'B',
        text: 'Inserting at the tail is O(1) for both PUSH and POP without needing a previous pointer.',
        explanation: 'Incorrect. Even with a tail pointer, POP at the tail cannot move `tail` backward in O(1) in a singly linked list.',
      },
      {
        id: 'C',
        text: 'Linked-list stacks cannot experience Underflow even when `top == NULL`.',
        explanation: 'Incorrect. Calling `pop()` when `top == NULL` is Stack Underflow and must be guarded before dereferencing `top`.',
      },
      {
        id: 'D',
        text: 'POP does not need `free(temp)` because C has automatic garbage collection.',
        explanation: 'Incorrect. C requires explicit `free(temp)` after advancing `top = top->next` to prevent memory leaks.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Implementing a Stack with a Singly Linked List keeps both PUSH and POP operations O(1) at the `top` pointer while growing dynamically on the heap.',
      keyPoints: [
        'PUSH(val): Allocate a new node via `malloc`, set `n->data = val`, link `n->next = top`, and update `top = n`. Time: O(1).',
        'POP(): Check underflow (`if (top == NULL)`), save `temp = top` and `val = temp->data`, advance `top = top->next`, release memory with `free(temp)`, and return `val`. Time: O(1).',
        'Advantage over Array Stack: No fixed `MAX` limit (overflow occurs only if heap memory is exhausted).',
      ],
      codeBlock: {
        language: 'c',
        code: `struct Node { int data; struct Node *next; };
struct Node *top = NULL;

void push(int val) {
    struct Node *n = (struct Node*)malloc(sizeof(struct Node));
    if (n == NULL) { printf("Heap Overflow\\n"); return; }
    n->data = val;
    n->next = top;
    top = n;
}

int pop() {
    if (top == NULL) { printf("Stack Underflow\\n"); return -1; }
    struct Node *temp = top;
    int val = temp->data;
    top = top->next;
    free(temp);
    return val;
}`,
      },
      examTip: 'Always include both the `NULL` check for Underflow and `free(temp)` in `pop()`—graders check specifically for memory-leak safety.',
    },
    rubricPoints: [
      'Defines struct Node and global/passed top pointer',
      'Implements O(1) push at head with malloc',
      'Implements O(1) pop with underflow check and free(temp)',
    ],
  },
  {
    id: 'ds-u2-q4',
    subjectId: 'ds',
    unitNumber: 2,
    questionNumber: 4,
    topic: 'Recursion, Tail Recursion & Tower of Hanoi',
    tag: 'Coding',
    examPrompt: 'What is Recursion and Tail Recursion? Discuss advantages/disadvantages of recursion, and write an algorithm for Tower of Hanoi (for 3 or 4 disks).',
    quizStem: 'What makes a function Tail Recursive, and how many total disk moves are required by Tower of Hanoi for n = 3 and n = 4 disks?',
    options: [
      {
        id: 'A',
        text: 'Tail Recursion occurs when the recursive call is the very last operation in the function (enabling compiler loop optimization to O(1) stack space); Tower of Hanoi takes 2^n - 1 moves (7 for 3 disks, 15 for 4 disks).',
        explanation: 'Correct. With no pending computation after the recursive call, compilers reuse the current stack frame (Tail Call Optimization). Tower of Hanoi recurrence T(n) = 2T(n-1) + 1 solves to 2^n - 1: 7 moves (n=3) and 15 moves (n=4).',
      },
      {
        id: 'B',
        text: 'Tail Recursion occurs when a function makes two or more recursive calls (like Tower of Hanoi); Tower of Hanoi takes n^2 moves (9 for 3 disks, 16 for 4 disks).',
        explanation: 'Incorrect. Tower of Hanoi makes two recursive calls with a print statement between them, so it is NOT tail recursive, and its move count is exponential 2^n - 1, not n^2.',
      },
      {
        id: 'C',
        text: 'Tail Recursion has no base case and runs infinitely; Tower of Hanoi takes 2n moves.',
        explanation: 'Incorrect. Every valid recursive function must have a base case to terminate, and Tower of Hanoi requires 2^n - 1 moves.',
      },
      {
        id: 'D',
        text: 'Recursion always uses less memory and runs faster than iteration because it skips the call stack.',
        explanation: 'Incorrect. Standard recursion uses the call stack for every frame, risking stack overflow and adding call overhead compared to iteration.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Recursion solves a problem by reducing it to smaller self-similar subproblems until reaching a base condition, managed internally by the runtime call stack.',
      keyPoints: [
        'Tail Recursion: A special form where the recursive call is the final action executed before returning (no pending arithmetic or operations afterward). Optimizing compilers transform it into an iterative loop requiring O(1) stack space.',
        'Advantages of Recursion: Concise, expressive code for naturally recursive structures like Trees, DFS, Divide-and-Conquer (Merge/Quick Sort), and Tower of Hanoi.',
        'Disadvantages: Function call overhead (pushing/popping activation records), higher stack memory consumption, and risk of Stack Overflow on deep inputs.',
        'Tower of Hanoi Recurrence: T(n) = 2T(n-1) + 1, T(1) = 1 => T(n) = 2^n - 1 moves (n=3 -> 7 moves, n=4 -> 15 moves).',
      ],
      codeBlock: {
        language: 'c',
        code: `void TOH(int n, char src, char aux, char dest) {
    if (n == 1) {
        printf("Move disk 1 from %c to %c\\n", src, dest);
        return;
    }
    TOH(n - 1, src, dest, aux);
    printf("Move disk %d from %c to %c\\n", n, src, dest);
    TOH(n - 1, aux, src, dest);
}`,
      },
      examTip: 'For n = 3 (A -> C using B), explicitly list all 7 moves: 1:A->C, 2:A->B, 1:C->B, 3:A->C, 1:B->A, 2:B->C, 1:A->C.',
    },
    rubricPoints: [
      'Defines Recursion & Tail Recursion (including O(1) TCO benefit)',
      'Lists pros and cons of recursion',
      'Writes accurate TOH C function and states 2^n - 1 formula (7 and 15 moves)',
    ],
  },
  {
    id: 'ds-u2-q5',
    subjectId: 'ds',
    unitNumber: 2,
    questionNumber: 5,
    topic: 'Circular Queue Conditions & Operations',
    tag: 'Coding',
    examPrompt: 'What is a Circular Queue? Write the empty and full conditions, C code for insertion/deletion, and explain how it overcomes the limitations of a simple queue.',
    quizStem: 'In an array-based Circular Queue of capacity `MAX`, what are the exact Empty and Full conditions, and how is `rear` incremented on enqueue?',
    options: [
      {
        id: 'A',
        text: 'Empty: front == -1; Full: (rear + 1) % MAX == front; Increment: rear = (rear + 1) % MAX.',
        explanation: 'Correct. Modulo wrap-around lets `rear` reuse freed slots at indices 0..front-1, eliminating the false-overflow problem of a linear queue.',
      },
      {
        id: 'B',
        text: 'Empty: rear == MAX - 1; Full: front == -1; Increment: rear = rear + 1.',
        explanation: 'Incorrect. That swaps empty/full logic and uses linear increment without modulo wrap-around.',
      },
      {
        id: 'C',
        text: 'Empty: front == rear; Full: rear == MAX - 1; Increment: rear = (rear - 1) % MAX.',
        explanation: 'Incorrect. `front == rear` (when not -1) indicates a single element left in the queue, not empty, and `rear == MAX - 1` is the linear-queue limitation that Circular Queue fixes.',
      },
      {
        id: 'D',
        text: 'Empty: (front + 1) % MAX == rear; Full: front == 0 && rear == 0.',
        explanation: 'Incorrect. `front == 0 && rear == 0` means one item is stored at index 0, not full.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A linear array queue suffers from "false overflow": once `rear` reaches `MAX - 1`, no new insertions are possible even after multiple dequeues free up slots at the front. A Circular Queue connects the last index back to index 0 using modulo arithmetic.',
      keyPoints: [
        'Empty Condition: `front == -1` (reset both `front = rear = -1` when deleting the very last element where `front == rear`).',
        'Full Condition: `(rear + 1) % MAX == front` (next circular slot after rear collides with front).',
        'Pointer Wrap-Around: Enqueue updates `rear = (rear + 1) % MAX`; Dequeue updates `front = (front + 1) % MAX`.',
        'Benefit: 100% space reuse of vacated front array positions in O(1) time without shifting elements.',
      ],
      codeBlock: {
        language: 'c',
        code: `void enqueue(int x) {
    if ((rear + 1) % MAX == front) { printf("Queue Overflow\\n"); return; }
    if (front == -1) front = 0;
    rear = (rear + 1) % MAX;
    q[rear] = x;
}

int dequeue() {
    if (front == -1) { printf("Queue Underflow\\n"); return -1; }
    int val = q[front];
    if (front == rear) front = rear = -1;
    else front = (front + 1) % MAX;
    return val;
}`,
      },
      examTip: 'Never forget the single-element dequeue edge case (`if (front == rear) front = rear = -1;`)—otherwise your queue can never return to the Empty state!',
    },
    rubricPoints: [
      'Explains linear queue false-overflow limitation',
      'States exact Empty and Full modulo conditions',
      'Writes enqueue and dequeue with single-element reset edge case',
    ],
  },
  {
    id: 'ds-u2-q6',
    subjectId: 'ds',
    unitNumber: 2,
    questionNumber: 6,
    topic: 'Priority Queue & Double-Ended Queue (Deque)',
    tag: 'Conceptual',
    examPrompt: 'Explain Priority Queue and Double-Ended Queue (Deque) (with array representation and insert/delete operations).',
    quizStem: 'How do Input-Restricted Deque, Output-Restricted Deque, and Priority Queue differ in their insertion and deletion rules?',
    options: [
      {
        id: 'A',
        text: 'Priority Queue dequeues strictly by priority value regardless of arrival order (used in CPU scheduling, Dijkstra, Huffman); Input-Restricted Deque allows insertion at one end only (deletion at both), whereas Output-Restricted Deque allows deletion at one end only (insertion at both).',
        explanation: 'Correct. Deques generalize both stacks and queues by exposing front and rear ends, with restricted variants locking one operation to one end; Priority Queues serve the highest/lowest priority item first.',
      },
      {
        id: 'B',
        text: 'Priority Queue strictly obeys FIFO order ignoring priority values, while Deque forbids deletion from both ends.',
        explanation: 'Incorrect. Priority Queue overrides FIFO based on priority (only breaking ties via FIFO), and Deque allows deletion from both ends.',
      },
      {
        id: 'C',
        text: 'Input-Restricted Deque allows insertion at both ends and deletion at one end only.',
        explanation: 'Incorrect. This reverses Input-Restricted and Output-Restricted Deques: "Input-Restricted" restricts input (insertion) to one end.',
      },
      {
        id: 'D',
        text: 'Priority Queues cannot be implemented using heaps or arrays.',
        explanation: 'Incorrect. Binary Heaps (stored in arrays) are the canonical O(log n) implementation of Priority Queues.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Priority Queues and Double-Ended Queues (Deques) extend the standard FIFO queue model to support priority-driven scheduling and bidirectional end operations.',
      keyPoints: [
        'Priority Queue: Every element carries an associated priority. The highest-priority (or lowest-key in a min-priority queue) element is always dequeued first regardless of arrival order; equal priorities follow FIFO. Implemented via Binary Heap (O(log n) insert/delete), sorted array, or linked list. Applications: OS CPU Scheduling, Dijkstra’s Shortest Path, Prim’s MST, Huffman Coding.',
        'Double-Ended Queue (Deque): Linear structure permitting insertion and deletion at BOTH `front` and `rear` ends using circular array indexing (`front = (front - 1 + MAX) % MAX` for insertFront, `rear = (rear - 1 + MAX) % MAX` for deleteRear).',
        'Input-Restricted Deque: Insertion permitted at only ONE end (rear), while deletion is permitted at BOTH ends.',
        'Output-Restricted Deque: Deletion permitted at only ONE end (front), while insertion is permitted at BOTH ends.',
      ],
      examTip: 'Show the wrap-around decrement formula `(front - 1 + MAX) % MAX` when inserting at the front of a circular-array Deque.',
    },
    rubricPoints: [
      'Defines Priority Queue + at least 3 real algorithms/applications',
      'Defines Deque and circular-array front/rear operations',
      'Distinguishes Input-Restricted vs. Output-Restricted Deque accurately',
    ],
  },

  // UNIT 3
  {
    id: 'ds-u3-q1',
    subjectId: 'ds',
    unitNumber: 3,
    questionNumber: 1,
    topic: 'Hashing, Collision Resolution & Linear Probing',
    tag: 'Numerical',
    examPrompt: 'What is Hashing? Explain the division method and Collision Resolution Techniques (Linear vs. Quadratic Probing). [Numerical] Insert 43, 165, 62, 123, 142 into a hash table of size 10 using h(k) = k mod 10 and linear probing.',
    quizStem: 'After inserting keys 43, 165, 62, 123, and 142 into a hash table of size 10 using h(k) = k mod 10 with Linear Probing, which slot index holds key 142 and what clustering flaw does Linear Probing suffer from?',
    options: [
      {
        id: 'A',
        text: 'Key 142 lands at Index 6 (after colliding at slots 2, 3, 4, and 5); Linear Probing suffers from Primary Clustering.',
        explanation: 'Correct. 43->3, 165->5, 62->2, 123->3(collides)->4, 142->2(collides at 2,3,4,5)->6. Contiguous occupied runs grow rapidly under linear probing, causing Primary Clustering.',
      },
      {
        id: 'B',
        text: 'Key 142 lands at Index 2 (overwriting 62); Linear Probing suffers from Secondary Clustering only.',
        explanation: 'Incorrect. Collision resolution never overwrites an existing key; it probes forward to the next empty slot (Index 6), and Linear Probing specifically causes Primary Clustering (Quadratic Probing causes Secondary Clustering).',
      },
      {
        id: 'C',
        text: 'Key 142 lands at Index 4; Linear Probing eliminates all collisions completely.',
        explanation: 'Incorrect. Index 4 is already occupied by 123, and no open-addressing probing scheme eliminates collisions—it only resolves them.',
      },
      {
        id: 'D',
        text: 'Key 142 lands at Index 7; Quadratic Probing uses h(k, i) = (h(k) + i) mod m.',
        explanation: 'Incorrect. Slot 6 is empty so 142 stops at 6, and (h(k) + i) mod m is Linear Probing, not Quadratic Probing.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Hashing maps arbitrary keys directly into fixed array slots via a hash function (such as the Division Method h(k) = k mod m) to achieve O(1) average-case search, insertion, and deletion.',
      keyPoints: [
        'Collision: Occurs when two distinct keys k1 != k2 map to the same slot h(k1) == h(k2).',
        'Linear Probing: h(k, i) = (h(k) + i) mod m for i = 0, 1, 2, ... Simple and cache-friendly, but builds long contiguous blocks of filled slots known as Primary Clustering.',
        'Quadratic Probing: h(k, i) = (h(k) + c1·i + c2·i^2) mod m. Eliminates primary clustering by jumping quadratically, though keys with the exact same initial hash still follow identical probe sequences (Secondary Clustering).',
        'Choosing Table Size m: Picking a prime number not close to a power of 2 minimizes systematic collisions under the Division Method.',
      ],
      workedExample: `Insert [43, 165, 62, 123, 142] with m = 10, h(k) = k mod 10 (Linear Probing):\n1. 43  % 10 = 3 -> Slot 3 = 43\n2. 165 % 10 = 5 -> Slot 5 = 165\n3. 62  % 10 = 2 -> Slot 2 = 62\n4. 123 % 10 = 3 (Collision at 3!) -> Probe Slot 4 -> Slot 4 = 123\n5. 142 % 10 = 2 (Collisions at 2, 3, 4, 5!) -> Probe Slot 6 -> Slot 6 = 142\nFinal Location of 142 = Index 6.`,
      examTip: 'Draw the 10-slot indexed array [0..9] showing every inserted key and explicitly circle the primary cluster at slots 2-3-4-5-6.',
    },
    rubricPoints: [
      'Defines Hashing and Division Method h(k) = k mod m',
      'Distinguishes Linear Probing (Primary Clustering) vs. Quadratic Probing (Secondary Clustering)',
      'Traces all 5 insertions cleanly to place 142 at Index 6',
    ],
  },
  {
    id: 'ds-u3-q2',
    subjectId: 'ds',
    unitNumber: 3,
    questionNumber: 2,
    topic: 'Sorting Algorithms Complexity, Pivot & Stability',
    tag: 'Conceptual',
    examPrompt: 'Compare Merge Sort, Quick Sort, Heap Sort, and Insertion Sort (time/space complexity, stability, and how Quick Sort pivot selection affects running time).',
    quizStem: 'Which sorting algorithm guarantees O(n log n) worst-case time with O(1) auxiliary space (in-place) but is unstable, and what causes Quick Sort to degrade to O(n^2)?',
    options: [
      {
        id: 'A',
        text: 'Heap Sort achieves O(n log n) worst-case time with O(1) space (unstable); Quick Sort degrades to O(n^2) when pivot selection repeatedly picks the smallest or largest element (e.g., already sorted array with first/last pivot).',
        explanation: 'Correct. Heap Sort sorts in-place in O(n log n) worst case (unstable). Quick Sort suffers maximally unbalanced (0, n-1) partitions -> O(n^2) on sorted input when picking endpoint pivots, whereas median/randomized pivots keep it O(n log n).',
      },
      {
        id: 'B',
        text: 'Merge Sort uses O(1) space and is unstable; Quick Sort degrades to O(n^2) when choosing the exact median pivot.',
        explanation: 'Incorrect. Merge Sort is STABLE and requires O(n) auxiliary merge space, and picking the median pivot gives Quick Sort its BEST-case O(n log n) performance.',
      },
      {
        id: 'C',
        text: 'Insertion Sort guarantees O(n log n) worst-case time and is unstable.',
        explanation: 'Incorrect. Insertion Sort is O(n^2) worst-case (O(n) best-case on sorted input) and is STABLE.',
      },
      {
        id: 'D',
        text: 'Quick Sort is stable and runs in O(n log n) worst-case time regardless of pivot choice.',
        explanation: 'Incorrect. Quick Sort is unstable (long-range swaps reorder equal keys) and has O(n^2) worst-case time on unbalanced partitions.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Choosing a sorting algorithm requires balancing worst-case time complexity, best-case adaptivity, auxiliary memory usage, and stability (preserving relative order of equal keys).',
      keyPoints: [
        'Insertion Sort: Builds sorted prefix one element at a time. O(n) best-case on nearly sorted inputs, O(n^2) average/worst, O(1) space, Stable.',
        'Merge Sort: Divide-and-conquer splitting array in half and merging sorted halves. Guaranteed O(n log n) in all cases, Stable, requires O(n) extra array space.',
        'Quick Sort: Partitions around a pivot. Average/Best O(n log n) with balanced splits, Worst O(n^2) if pivot is always min/max (mitigated by Median-of-Three or Randomized pivot). Space O(log n) recursion stack, Unstable.',
        'Heap Sort: Builds a Max-Heap in O(n) then repeatedly extracts max in O(log n). Guaranteed O(n log n) all cases, O(1) in-place space, Unstable.',
      ],
      comparisonTable: {
        headers: ['Algorithm', 'Best Case', 'Average Case', 'Worst Case', 'Space', 'Stable?'],
        rows: [
          ['Insertion Sort', 'O(n)', 'O(n^2)', 'O(n^2)', 'O(1)', 'Yes'],
          ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
          ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n^2)', 'O(log n)', 'No'],
          ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No'],
        ],
      },
      examTip: 'Always memorize the full 4-algorithm complexity & stability matrix—it answers multiple short and long questions in Unit 3.',
    },
    rubricPoints: [
      'Correctly states Best, Average, Worst, Space, and Stability for all 4 sorts',
      'Explains Quick Sort pivot effect (balanced vs. unbalanced O(n^2))',
      'Explains why Quick Sort is unstable (swaps across non-adjacent equal keys)',
    ],
  },
  {
    id: 'ds-u3-q3',
    subjectId: 'ds',
    unitNumber: 3,
    questionNumber: 3,
    topic: 'Linear Search, Binary Search & Indexed Sequential Search',
    tag: 'Coding',
    examPrompt: 'Differentiate between Linear Search and Binary Search. Write a recursive or iterative C function for Binary Search, and explain Indexed Sequential Search.',
    quizStem: 'In recursive Binary Search, why is `mid = low + (high - low) / 2` preferred over `(low + high) / 2`, and how does Indexed Sequential Search work?',
    options: [
      {
        id: 'A',
        text: '`low + (high - low) / 2` prevents signed integer overflow on large arrays; Indexed Sequential Search binary-searches a small block index table first, then runs a linear search inside the located block.',
        explanation: 'Correct. Adding two large indices `low + high` can overflow 32-bit `int`, whereas `low + (high - low)/2` stays safely within bounds. Indexed Sequential Search combines fast block lookup with localized linear scan.',
      },
      {
        id: 'B',
        text: 'Binary Search works directly on unsorted arrays in O(log n); Indexed Sequential Search hashes every key into a linked list.',
        explanation: 'Incorrect. Binary Search strictly requires a SORTED dataset, and Indexed Sequential Search uses a sorted index table over blocks, not hashing.',
      },
      {
        id: 'C',
        text: '`low + (high - low) / 2` makes Binary Search O(1) constant time; Linear Search requires a sorted array.',
        explanation: 'Incorrect. Binary Search is O(log n), and Linear Search works on unsorted arrays in O(n).',
      },
      {
        id: 'D',
        text: 'Binary Search base case is `if (low == high) return -1;`.',
        explanation: 'Incorrect. When `low == high`, one valid element remains to be checked! The correct not-found base case is `if (low > high) return -1;`.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Linear Search checks elements sequentially in O(n) on any dataset, while Binary Search halves a sorted search interval each step for O(log n) lookup.',
      keyPoints: [
        'Linear Search: Works on unsorted arrays and linked lists; Best O(1), Average/Worst O(n).',
        'Binary Search: Requires sorted random-access array; compares key to `a[mid]` and discards half the interval every step -> O(log n) worst-case time.',
        'Indexed Sequential Search: Maintains a compact auxiliary index table storing the highest/lowest key and starting offset of each fixed-size block in a large sorted file. Binary search on the small index locates the target block, followed by a short linear search within that block.',
      ],
      codeBlock: {
        language: 'c',
        code: `int binarySearch(int a[], int low, int high, int key) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid])
        return binarySearch(a, low, mid - 1, key);
    return binarySearch(a, mid + 1, high, key);
}`,
      },
      examTip: 'Always double-check the base case `low > high` (NOT `low >= high`) and the recursive bounds `mid - 1` and `mid + 1`.',
    },
    rubricPoints: [
      'Compares Linear Search (O(n), unsorted) vs. Binary Search (O(log n), sorted)',
      'Writes bug-free recursive or iterative Binary Search in C',
      'Explains Indexed Sequential Search (index table + block linear search)',
    ],
  },
  {
    id: 'ds-u3-q4',
    subjectId: 'ds',
    unitNumber: 3,
    questionNumber: 4,
    topic: 'Internal vs. External & Stable vs. Unstable Sorting',
    tag: 'Conceptual',
    examPrompt: 'Differentiate between Internal vs. External Sorting and Stable vs. Unstable Sorting with examples.',
    quizStem: 'Which pairing of sorting classifications and examples is completely accurate?',
    options: [
      {
        id: 'A',
        text: 'Internal Sorting fits entirely in RAM (Quick Sort, Insertion Sort) while External Sorting sorts disk-resident datasets larger than RAM (External Merge Sort); Stable Sorting preserves equal-key relative order (Merge Sort, Insertion Sort, Bubble Sort) while Unstable may reorder them (Quick Sort, Heap Sort, Selection Sort).',
        explanation: 'Correct. External Merge Sort creates sorted runs in RAM and performs k-way disk merges. Stability matters heavily in multi-key sorting (e.g., sorting students by grade while keeping alphabetical order intact).',
      },
      {
        id: 'B',
        text: 'External Sorting means sorting inside CPU registers, and Stable Sorting means the algorithm never crashes on negative numbers.',
        explanation: 'Incorrect. External sorting specifically handles data exceeding RAM using disk/tape storage, and stability refers strictly to preserving the initial relative order of duplicate keys.',
      },
      {
        id: 'C',
        text: 'Quick Sort and Heap Sort are classic Stable sorts, while Merge Sort is Unstable.',
        explanation: 'Incorrect. Merge Sort is stable (when merging `left[i] <= right[j]` picks from left first), whereas Quick Sort and Heap Sort are unstable.',
      },
      {
        id: 'D',
        text: 'Insertion Sort is an External sort, and Selection Sort is always Stable.',
        explanation: 'Incorrect. Insertion Sort is an internal in-memory sort, and standard Selection Sort is unstable due to non-adjacent swaps.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Sorting algorithms are categorized by where the dataset resides during sorting (Internal vs. External) and whether duplicate keys retain their original input order (Stable vs. Unstable).',
      keyPoints: [
        'Internal Sorting: The entire collection fits inside main memory (RAM), allowing fast random access. Examples: Quick Sort, Insertion Sort, Heap Sort, Shell Sort.',
        'External Sorting: The dataset is far too large to fit into RAM and resides on secondary disk/tape. Data is read in chunks, sorted into "runs", and combined using multi-way merging. Primary example: External k-Way Merge Sort.',
        'Stable Sorting: If two records have equal sort keys and record A appeared before record B in the input, A is guaranteed to appear before B in the sorted output. Examples: Merge Sort, Insertion Sort, Bubble Sort, Counting/Radix Sort.',
        'Unstable Sorting: Equal keys may have their original relative positions reversed during long-distance swaps. Examples: Quick Sort, Heap Sort, Selection Sort.',
      ],
      examTip: 'Give a crisp concrete stability example: sorting `[(5, "A"), (2, "B"), (5, "C")]` by number must output `(5, "A")` before `(5, "C")` in any stable sort.',
    },
    rubricPoints: [
      'Defines Internal vs. External sorting with memory context and examples',
      'Defines Stable vs. Unstable sorting with duplicate-key example',
      'Classifies Merge/Insertion/Bubble as stable and Quick/Heap/Selection as unstable',
    ],
  },

  // UNIT 4
  {
    id: 'ds-u4-q1',
    subjectId: 'ds',
    unitNumber: 4,
    questionNumber: 1,
    topic: 'AVL Tree Construction & Rotations',
    tag: 'Numerical',
    examPrompt: '[Numerical] Construct an AVL Tree by inserting: 71, 41, 91, 56, 60, 30, 40, 80, 50, 55, showing all rotations.',
    quizStem: 'When inserting the sequence `71, 41, 91, 56, 60, 30, 40, 80, 50, 55` into an empty AVL Tree, which exact sequence of three rotations restores balance?',
    options: [
      {
        id: 'A',
        text: 'Insert 60 triggers RR (Left Rotate at 41 -> 56 rises); insert 40 triggers LR at 41 (40 rises above 30 and 41); insert 55 triggers RR (Left Rotate at 41 -> 50 becomes parent of 41 and 55).',
        explanation: 'Correct. Every insertion checks BF = Height(Left) - Height(Right) in {-1, 0, +1}: 41-56-60 is RR (Left Rotate), 41-30-40 is LR (Left-Right Rotate), and 41-50-55 is RR (Left Rotate).',
      },
      {
        id: 'B',
        text: 'No rotations are needed because AVL trees allow Balance Factors from -2 to +2.',
        explanation: 'Incorrect. Valid AVL Balance Factors are strictly {-1, 0, +1}; any node reaching +2 or -2 immediately triggers a rotation.',
      },
      {
        id: 'C',
        text: 'Insert 60 triggers LL (Right Rotate at 71), and insert 40 triggers RL at 91.',
        explanation: 'Incorrect. 60 is inserted into the Right subtree of Right child 56 (under 41), which is an RR imbalance at 41, not LL at 71.',
      },
      {
        id: 'D',
        text: 'Insert 56 triggers an immediate RL rotation at 71, making 56 the root of the entire tree.',
        explanation: 'Incorrect. After inserting 71, 41, 91, 56, node 71 has Left height 2 and Right height 1 (BF = +1), which is still completely balanced.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'An AVL Tree is a height-balanced Binary Search Tree in which every node maintains a Balance Factor BF = Height(Left Subtree) - Height(Right Subtree) within {-1, 0, +1}, guaranteeing O(log n) search, insertion, and deletion.',
      keyPoints: [
        'Four AVL Rotations: LL (Single Right Rotation), RR (Single Left Rotation), LR (Left Rotation on left child, then Right Rotation on unbalanced node), and RL (Right Rotation on right child, then Left Rotation on unbalanced node).',
        'Always rebalance at the LOWEST ancestor node along the insertion path whose |BF| becomes 2.',
      ],
      workedExample: `AVL Insertion Trace for: 71, 41, 91, 56, 60, 30, 40, 80, 50, 55\n1. Insert 71, 41, 91, 56 -> All nodes have BF in {-1, 0, +1}. Balanced.\n2. Insert 60 -> BF(41) = 0 - 2 = -2 (RR case: 41 -> 56 -> 60).\n   Action: Left Rotate at 41 -> 56 becomes left child of 71 (with children 41 and 60).\n3. Insert 30, 40 -> BF(41) = 2 - 0 = +2 (LR case: 41 -> 30 -> 40).\n   Action: LR Rotate at 41 -> 40 becomes root of subtree (left 30, right 41) under 56.\n4. Insert 80 -> Left child of 91. Balanced.\n5. Insert 50 -> Right child of 41. Balanced.\n6. Insert 55 -> BF(41) = 0 - 2 = -2 (RR case: 41 -> 50 -> 55).\n   Action: Left Rotate at 41 -> 50 becomes parent of 41 (left) and 55 (right).`,
      examTip: 'Label the Balance Factor (+1, 0, -1, +2, -2) beside EVERY node at each step where a rotation fires—examiners check those numbers first.',
    },
    rubricPoints: [
      'Defines Balance Factor = H(L) - H(R) in {-1, 0, +1}',
      'Identifies RR rotation on inserting 60',
      'Identifies LR rotation on inserting 40',
      'Identifies RR rotation on inserting 55',
    ],
  },
  {
    id: 'ds-u4-q2',
    subjectId: 'ds',
    unitNumber: 4,
    questionNumber: 2,
    topic: 'B-Tree Properties & Advantage Over BST',
    tag: 'Conceptual',
    examPrompt: 'What is a B-Tree? List its properties and explain why search in a B-Tree is faster than in a BST.',
    quizStem: 'For a B-Tree of order `m`, what are the child/key bounds for a non-root internal node, and why does a B-Tree outperform a BST in database/file systems?',
    options: [
      {
        id: 'A',
        text: 'Each non-root internal node has between ceil(m/2) and m children (max m-1 keys), all leaves sit at the exact same level, and high branching factor m keeps tree height O(log_m n) to minimize expensive disk I/O operations.',
        explanation: 'Correct. Packing hundreds of keys into a single disk-block-sized node shrinks tree height from ~30 (binary tree for 1B keys) down to 3–4 disk reads in a B-Tree.',
      },
      {
        id: 'B',
        text: 'Every node has at most 2 children, leaves can appear at arbitrary depths, and B-Trees eliminate all key comparisons.',
        explanation: 'Incorrect. Having at most 2 children describes a Binary Tree, and B-Trees strictly enforce uniform leaf depth.',
      },
      {
        id: 'C',
        text: 'Root must have at least m children, and B-Trees are faster solely because they require zero disk blocks.',
        explanation: 'Incorrect. The root only needs at least 2 children (unless it is a leaf), and B-Trees are explicitly engineered to optimize disk block reads.',
      },
      {
        id: 'D',
        text: 'Non-root internal nodes can have 1 child (0 keys), making B-Trees identical to skewed BSTs.',
        explanation: 'Incorrect. The minimum fill factor ceil(m/2) children prevents skew and guarantees logarithmic height.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A B-Tree of order m is a self-balancing multi-way search tree engineered for secondary storage (databases and file systems) where disk I/O dominates access time.',
      keyPoints: [
        'Property 1 (Max Capacity): Every node has at most m children and at most m - 1 sorted keys.',
        'Property 2 (Min Fill Factor): Every non-root internal node has at least ceil(m/2) children and at least ceil(m/2) - 1 keys.',
        'Property 3 (Root Rule): The root has at least 2 children unless it is a leaf node (0 children).',
        'Property 4 (Perfect Balance): All leaf nodes appear at the EXACT same depth/level.',
        'Property 5 (Internal Node Split): A non-leaf node with k children stores exactly k - 1 separating keys.',
        'Why Faster Than BST: A BST branches 2-way (height O(log_2 n), worst-case O(n)), requiring many random disk seeks. A B-Tree matches node size to a disk page (high branching factor m), yielding tiny height O(log_m n) and dramatically fewer disk I/O accesses.',
      ],
      examTip: 'When inserting into a B-Tree of order m (e.g., m=4 or m=5), remember that overflow occurs at m keys—promote the middle key upward and split the node into two halves.',
    },
    rubricPoints: [
      'States max m children / m-1 keys and min ceil(m/2) children rules',
      'States root >= 2 children rule and uniform leaf depth property',
      'Explains O(log_m n) height and minimized disk I/O advantage over BST',
    ],
  },
  {
    id: 'ds-u4-q3',
    subjectId: 'ds',
    unitNumber: 4,
    questionNumber: 3,
    topic: 'Binary Tree Reconstruction from Traversals',
    tag: 'Numerical',
    examPrompt: '[Numerical] Construct a Binary Tree from Inorder = B, I, D, A, C, G, E, H, F and Postorder = I, D, B, G, C, H, F, E, A, and write the Preorder traversal.',
    quizStem: 'Given Inorder = `B, I, D, A, C, G, E, H, F` and Postorder = `I, D, B, G, C, H, F, E, A`, what is the root node and the resulting Preorder (Root-Left-Right) traversal?',
    options: [
      {
        id: 'A',
        text: 'Root is A; Preorder traversal is A, B, D, I, E, C, G, F, H.',
        explanation: 'Correct. Last element of Postorder is Root = A. In Inorder, Left = {B, I, D} (root B, right child D, D’s left child I) and Right = {C, G, E, H, F} (root E, left C->right G, right F->left H). Preorder = A, B, D, I, E, C, G, F, H.',
      },
      {
        id: 'B',
        text: 'Root is B; Preorder traversal is B, I, D, A, C, G, E, H, F.',
        explanation: 'Incorrect. B is the first element of Inorder (leftmost node), not the root; the root of a tree is ALWAYS the last element of Postorder (or first element of Preorder).',
      },
      {
        id: 'C',
        text: 'Root is A; Preorder traversal is A, B, I, D, E, C, G, H, F.',
        explanation: 'Incorrect. Checking Postorder for {B, I, D} shows order I, D, B -> B is root, then {I, D} has D last so D is right child of B and I is left child of D -> Preorder for left subtree is B, D, I (not B, I, D). Same for F, H.',
      },
      {
        id: 'D',
        text: 'A unique binary tree cannot be constructed from Inorder and Postorder.',
        explanation: 'Incorrect. Inorder + Preorder OR Inorder + Postorder ALWAYS uniquely determines a binary tree (only Preorder + Postorder alone is ambiguous).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A binary tree is uniquely reconstructed from Inorder paired with either Preorder or Postorder by repeatedly locating the subtree root from Preorder/Postorder and partitioning left/right subtrees in Inorder.',
      keyPoints: [
        'Rule 1: The LAST element of Postorder (or FIRST element of Preorder) is always the root of the current subtree.',
        'Rule 2: Locate that root in the Inorder sequence—everything to its left belongs to the Left Subtree, and everything to its right belongs to the Right Subtree.',
        'Rule 3: Recursively apply Rules 1 & 2 to each partition until single-node leaves remain, then read off Preorder (Root -> Left -> Right).',
      ],
      workedExample: `Inorder:   B, I, D, [A], C, G, E, H, F\nPostorder: I, D, B, G, C, H, F, E, [A]\n\n1. Root = A (last in Postorder).\n   Left of A = {B, I, D} (Postorder: I, D, B)\n   Right of A = {C, G, E, H, F} (Postorder: G, C, H, F, E)\n2. Left Subtree: Root = B -> Left = empty, Right = {I, D} (Post: I, D) -> Root D, Left child I.\n3. Right Subtree: Root = E -> Left = {C, G} (Post: G, C => Root C, Right child G); Right = {H, F} (Post: H, F => Root F, Left child H).\n4. Preorder (Root-Left-Right): A, B, D, I, E, C, G, F, H`,
      examTip: 'Always double-check your drawn tree by regenerating BOTH the given Inorder and Postorder sequences from it before writing down Preorder.',
    },
    rubricPoints: [
      'Identifies Root = A from Postorder end and splits Inorder correctly',
      'Reconstructs Left subtree (B -> right D -> left I)',
      'Reconstructs Right subtree (E -> left C->right G, right F->left H)',
      'Outputs exact Preorder: A, B, D, I, E, C, G, F, H',
    ],
  },
  {
    id: 'ds-u4-q4',
    subjectId: 'ds',
    unitNumber: 4,
    questionNumber: 4,
    topic: 'Binary Search Tree (BST) & Tree Traversals',
    tag: 'Coding',
    examPrompt: 'What is a Binary Search Tree (BST)? Construct a BST from a given sequence and perform Inorder, Preorder, and Postorder traversals.',
    quizStem: 'Which traversal of ANY valid Binary Search Tree (BST) is guaranteed to visit every node in strictly sorted ascending order?',
    options: [
      {
        id: 'A',
        text: 'Inorder Traversal (Left -> Root -> Right), because every left subtree key is smaller than the root and every right subtree key is larger.',
        explanation: 'Correct. Visiting Left completely, then Root, then Right prints keys in non-decreasing sorted order for every BST.',
      },
      {
        id: 'B',
        text: 'Preorder Traversal (Root -> Left -> Right), because the smallest element is always at the root.',
        explanation: 'Incorrect. In a BST the root holds a middle key, not the minimum (the minimum is the leftmost node; min-at-root is a Min-Heap, not a BST).',
      },
      {
        id: 'C',
        text: 'Postorder Traversal (Left -> Right -> Root), because leaves are always smaller than internal nodes.',
        explanation: 'Incorrect. Rightmost leaves in a BST contain the largest keys, not the smallest.',
      },
      {
        id: 'D',
        text: 'Level-Order Traversal (BFS), because BSTs sort elements row by row.',
        explanation: 'Incorrect. Level-Order outputs keys by depth, not sorted value.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A Binary Search Tree (BST) is an ordered binary tree satisfying the invariant that for every node N, all keys in N’s left subtree are strictly less than N->data and all keys in N’s right subtree are greater than N->data.',
      keyPoints: [
        'Search & Insert Complexity: O(h), which is O(log n) for a balanced BST and degrades to O(n) for a skewed BST.',
        'Inorder (L-Root-R): Always yields elements in sorted ascending order.',
        'Preorder (Root-L-R): Useful for cloning/serializing a tree structure.',
        'Postorder (L-R-Root): Useful for deleting/freeing a tree bottom-up and evaluating expression trees.',
      ],
      codeBlock: {
        language: 'c',
        code: `void inorder(struct Node* r) {
    if (!r) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

void preorder(struct Node* r) {
    if (!r) return;
    printf("%d ", r->data);
    preorder(r->left);
    preorder(r->right);
}

void postorder(struct Node* r) {
    if (!r) return;
    postorder(r->left);
    postorder(r->right);
    printf("%d ", r->data);
}`,
      },
      examTip: 'Remember the root position mnemonic: PRE = Root first, IN = Root in middle, POST = Root last (Left always comes before Right!).',
    },
    rubricPoints: [
      'States BST ordering invariant clearly',
      'Writes recursive C functions for Inorder, Preorder, and Postorder',
      'Highlights that Inorder produces ascending sorted output',
    ],
  },
  {
    id: 'ds-u4-q5',
    subjectId: 'ds',
    unitNumber: 4,
    questionNumber: 5,
    topic: 'Huffman Coding & Average Code Length',
    tag: 'Numerical',
    examPrompt: '[Numerical] Given probabilities a: 0.07, b: 0.09, c: 0.12, d: 0.22, e: 0.23, f: 0.27, construct a Huffman Tree, find optimal Huffman codes, and calculate the average code length.',
    quizStem: 'For symbol probabilities `a:0.07, b:0.09, c:0.12, d:0.22, e:0.23, f:0.27`, what is the optimal Huffman Average Code Length (in bits/symbol)?',
    options: [
      {
        id: 'A',
        text: '2.44 bits/symbol (with 2-bit codes for d, e, f; 3-bit code for c; 4-bit codes for a, b).',
        explanation: 'Correct. Merging smallest pairs: ab(0.16) -> cab(0.28) -> de(0.45) -> fcab(0.55) -> Root(1.00). Avg Length = 2(0.22+0.23+0.27) + 3(0.12) + 4(0.07+0.09) = 1.44 + 0.36 + 0.64 = 2.44 bits.',
      },
      {
        id: 'B',
        text: '3.00 bits/symbol (using fixed-length 3-bit encoding for all 6 symbols).',
        explanation: 'Incorrect. 3.00 bits is fixed-length encoding (ceil(log2(6)) = 3), not variable-length Huffman compression.',
      },
      {
        id: 'C',
        text: '2.00 bits/symbol (assigning 2-bit codes to all 6 symbols).',
        explanation: 'Incorrect. Only 2^2 = 4 distinct 2-bit codes exist, so 6 symbols cannot all have prefix-free 2-bit codes.',
      },
      {
        id: 'D',
        text: '2.72 bits/symbol (merging largest probabilities first instead of smallest).',
        explanation: 'Incorrect. Huffman’s greedy algorithm MUST always merge the two SMALLEST probability nodes at every step to place rare symbols deepest.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Huffman Coding is a greedy lossless data compression algorithm that constructs an optimal prefix-free binary tree by assigning shorter bit strings to more frequent symbols and longer bit strings to rare symbols.',
      keyPoints: [
        'Greedy Rule: Place all symbols in a Min-Priority Queue ordered by frequency/probability. Repeatedly extract the TWO smallest nodes, merge them into a parent node with weight = w1 + w2, and re-insert until one root remains.',
        'Prefix-Free Property: Because every symbol sits strictly at a leaf node, no valid codeword is ever a prefix of another codeword, enabling unambiguous decoding.',
        'Average Code Length: L_avg = Sum( p_i x len(code_i) ).',
      ],
      workedExample: `Given: a=0.07, b=0.09, c=0.12, d=0.22, e=0.23, f=0.27\n1. Merge a(0.07) + b(0.09) = ab(0.16)\n2. Merge c(0.12) + ab(0.16) = cab(0.28)\n3. Merge d(0.22) + e(0.23) = de(0.45)\n4. Merge f(0.27) + cab(0.28) = fcab(0.55)\n5. Merge de(0.45) + fcab(0.55) = Root(1.00)\n\nAssign 0 to left edge, 1 to right edge:\nd = 00 (2 bits), e = 01 (2 bits), f = 10 (2 bits),\nc = 110 (3 bits), a = 1110 (4 bits), b = 1111 (4 bits)\n\nAverage Code Length:\nL_avg = 2(0.22 + 0.23 + 0.27) + 3(0.12) + 4(0.07 + 0.09)\n      = 1.44 + 0.36 + 0.64 = 2.44 bits/symbol`,
      examTip: 'Verify that all probabilities sum to 1.00 and that the most frequent symbols (f, e, d) have the shortest bit lengths (2 bits).',
    },
    rubricPoints: [
      'Performs all 5 greedy smallest-pair merges in exact order',
      'Assigns prefix-free 0/1 codes to all 6 leaves',
      'Computes Average Code Length = 2.44 bits accurately',
    ],
  },
  {
    id: 'ds-u4-q6',
    subjectId: 'ds',
    unitNumber: 4,
    questionNumber: 6,
    topic: 'Threaded, Complete, Extended & Skewed Binary Trees',
    tag: 'Conceptual',
    examPrompt: 'Explain the significance of Threaded Binary Trees. Write short notes on Complete Binary Tree, Extended Binary Tree, and Skewed Binary Tree.',
    quizStem: 'What wasted resource do Threaded Binary Trees repurpose, and what performance consequence occurs in a Skewed Binary Tree?',
    options: [
      {
        id: 'A',
        text: 'Threaded Binary Trees replace wasted NULL left/right links with threads pointing to the inorder predecessor/successor for stack-free O(1)-space traversal; Skewed Binary Trees have only left or only right children, degrading BST search to O(n).',
        explanation: 'Correct. An n-node binary tree has n + 1 NULL pointers; threading converts them into direct traversal links requiring no recursion stack. Skewed trees behave like linked lists with height n - 1 -> O(n) search.',
      },
      {
        id: 'B',
        text: 'Threaded Binary Trees run traversal on multiple CPU threads simultaneously; Skewed Binary Trees guarantee O(1) search.',
        explanation: 'Incorrect. "Threaded" refers to pointer threads (repurposed NULL links), not OS multithreading, and skewed trees have the WORST search time O(n).',
      },
      {
        id: 'C',
        text: 'In a Complete Binary Tree every node must have exactly 2 children, whereas an Extended Binary Tree fills only the last level left-to-right.',
        explanation: 'Incorrect. This reverses Complete Binary Tree (all levels full except possibly the last filled left-to-right) and Extended Binary Tree / 2-Tree (every node has 0 or 2 children).',
      },
      {
        id: 'D',
        text: 'An Extended Binary Tree replaces all internal nodes with NULL links.',
        explanation: 'Incorrect. An Extended Binary Tree replaces NULL links with special external (failure) nodes so every internal node has exactly 2 children.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Special binary tree variants optimize traversal memory (Threaded), array heap mapping (Complete), path-length analysis (Extended), or represent worst-case degenerate shapes (Skewed).',
      keyPoints: [
        'Threaded Binary Tree: In any n-node binary tree, n + 1 pointer fields are NULL. Threading replaces NULL left pointers with threads to the inorder predecessor and NULL right pointers with threads to the inorder successor (distinguished using boolean `lthread`/`rthread` flags). Significance: Enables fast non-recursive Inorder traversal in O(1) extra space without a stack.',
        'Complete Binary Tree: Every level is completely filled except possibly the last level, whose nodes are filled strictly from left to right. Ideal for array-based Binary Heap storage with zero gaps.',
        'Extended Binary Tree (2-Tree): Every node has strictly 0 or 2 children, constructed by replacing every NULL link with an external (failure) node (square node). Satisfies E = I + 2n for external/internal path length.',
        'Skewed Binary Tree: Every node has only a left child (Left-Skewed) or only a right child (Right-Skewed), reducing the tree to a linear linked list and degrading BST search from O(log n) to O(n).',
      ],
      examTip: 'Always mention the boolean flag bits (`lthread`, `rthread`) needed in a Threaded Binary Tree so traversal knows whether a pointer leads to a real child or a thread.',
    },
    rubricPoints: [
      'Explains Threaded Binary Tree NULL replacement & stack-free traversal',
      'Defines Complete Binary Tree accurately',
      'Defines Extended Binary Tree (2-Tree) and Skewed Binary Tree (O(n) degradation)',
    ],
  },

  // UNIT 5
  {
    id: 'ds-u5-q1',
    subjectId: 'ds',
    unitNumber: 5,
    questionNumber: 1,
    topic: "Minimum Spanning Tree (MST) & Prim's Algorithm",
    tag: 'Conceptual',
    examPrompt: "What is a Minimum Spanning Tree (MST)? Write Prim's Algorithm and apply it to find the MST of a weighted graph.",
    quizStem: "For a connected undirected weighted graph with V vertices, how many edges does its Minimum Spanning Tree contain, and how does Prim's Algorithm greedily select the next edge?",
    options: [
      {
        id: 'A',
        text: 'Exactly V - 1 edges (no cycles); Prim’s Algorithm starts from an arbitrary vertex in set S and repeatedly adds the minimum-weight edge (u, v) crossing the cut with u in S and v not in S.',
        explanation: 'Correct. Any spanning tree over V vertices has V - 1 edges. Prim grows a single connected tree by picking the lightest cut edge connecting a visited vertex to an unvisited vertex in O(V^2) or O(E log V).',
      },
      {
        id: 'B',
        text: 'Exactly V edges (forming one cycle); Prim’s Algorithm always picks the maximum-weight edge first.',
        explanation: 'Incorrect. A tree is acyclic and always has V - 1 edges, and MST minimizes total weight by picking minimum-weight edges.',
      },
      {
        id: 'C',
        text: 'Exactly V - 1 edges; Prim’s Algorithm sorts all edges globally and uses Union-Find without growing from a single starting vertex.',
        explanation: 'Incorrect. Sorting all edges globally and merging forests with Union-Find describes Kruskal’s Algorithm, whereas Prim’s grows one tree from an initial vertex.',
      },
      {
        id: 'D',
        text: 'Exactly E / 2 edges; Prim’s Algorithm works only on directed acyclic graphs.',
        explanation: 'Incorrect. MSTs are defined on connected UNDIRECTED weighted graphs and always have exactly V - 1 edges.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'A Spanning Tree of a connected undirected graph G = (V, E) is an acyclic connected subgraph containing all V vertices and exactly V - 1 edges. A Minimum Spanning Tree (MST) minimizes the sum of its edge weights.',
      keyPoints: [
        'Prim’s Algorithm Steps: (1) Initialize MST vertex set S with any arbitrary starting vertex; (2) Among all edges (u, v) with u in S and v not in S, select the edge of minimum weight; (3) Add vertex v to S and edge (u, v) to the MST; (4) Repeat Steps 2–3 until |S| = V (i.e., V - 1 edges added).',
        'Time Complexity: O(V^2) with an adjacency matrix and linear scan, or O(E log V) with an adjacency list and Min-Heap.',
        'Comparison with Kruskal’s: Prim’s grows a single connected tree (great for dense graphs); Kruskal’s sorts all edges and adds the lightest non-cycle edge via Disjoint Set Union (great for sparse graphs).',
      ],
      examTip: 'When tracing Prim’s on an exam graph, maintain a clear step table: Step | Selected Edge (u,v) | Weight | Visited Set S, and sum the V-1 weights at the end.',
    },
    rubricPoints: [
      'Defines Spanning Tree (V vertices, V-1 edges, acyclic) and MST',
      'Writes all 4 steps of Prim’s greedy cut algorithm',
      'States O(V^2) and O(E log V) time complexities',
    ],
  },
  {
    id: 'ds-u5-q2',
    subjectId: 'ds',
    unitNumber: 5,
    questionNumber: 2,
    topic: "Dijkstra's Shortest Path Algorithm",
    tag: 'Conceptual',
    examPrompt: "Write Dijkstra's Algorithm and explain how it finds the shortest path from a single source vertex to all other vertices in a weighted graph.",
    quizStem: "Which edge-weight constraint is required for Dijkstra's Algorithm to remain correct, and what is its exact edge-relaxation condition?",
    options: [
      {
        id: 'A',
        text: 'Requires non-negative edge weights; relaxation updates dist[v] = dist[u] + weight(u, v) whenever dist[u] + weight(u, v) < dist[v].',
        explanation: 'Correct. Once Dijkstra pops the unvisited vertex u with smallest dist[u], non-negative weights guarantee no future path can shorten dist[u]. Relaxation checks if going via u beats the current best dist[v].',
      },
      {
        id: 'B',
        text: 'Supports arbitrary negative edge weights and negative cycles; relaxation updates dist[v] whenever dist[u] + weight(u, v) > dist[v].',
        explanation: 'Incorrect. Dijkstra fails on negative edge weights (use Bellman-Ford instead), and shortest path relaxes on `<`, never `>`.',
      },
      {
        id: 'C',
        text: 'Computes all-pairs shortest paths in O(V^3) using a 3D matrix without a source vertex.',
        explanation: 'Incorrect. That describes the Floyd-Warshall algorithm; Dijkstra is a Single-Source Shortest Path algorithm running in O(V^2) or O((V+E) log V).',
      },
      {
        id: 'D',
        text: 'Initializes dist[s] = infinity and dist[v] = 0 for all other vertices.',
        explanation: 'Incorrect. Initialization MUST set dist[s] = 0 (distance from source to itself) and dist[v] = infinity for all other vertices.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: "Dijkstra's Algorithm is a greedy Single-Source Shortest Path (SSSP) algorithm that finds minimum-cost paths from a source vertex `s` to all other vertices in a weighted graph with non-negative edge weights.",
      keyPoints: [
        'Step 1 (Initialize): Set `dist[s] = 0` and `dist[v] = infinity` for every other vertex v. Mark all vertices unvisited.',
        'Step 2 (Greedy Pick): Select the unvisited vertex `u` having the smallest tentative `dist[u]` and mark `u` as visited (finalized).',
        'Step 3 (Relax Neighbors): For each unvisited neighbor `v` of `u`, if `dist[u] + weight(u, v) < dist[v]`, update `dist[v] = dist[u] + weight(u, v)` and record `parent[v] = u`.',
        'Step 4 (Repeat): Repeat Steps 2–3 until all vertices are visited.',
        'Complexity & Limitation: O(V^2) with adjacency matrix or O((V + E) log V) with Min-Heap. Fails if any edge has negative weight (Bellman-Ford handles negative weights).',
      ],
      examTip: 'State the non-negative edge weight requirement upfront and show the relaxation inequality `dist[u] + w(u,v) < dist[v]` clearly.',
    },
    rubricPoints: [
      'States non-negative edge weight precondition',
      'Writes initialization (dist[s]=0, others=infinity)',
      'Explains min-distance selection and edge relaxation condition',
      'States O(V^2) / O((V+E) log V) complexity',
    ],
  },
  {
    id: 'ds-u5-q3',
    subjectId: 'ds',
    unitNumber: 5,
    questionNumber: 3,
    topic: 'Floyd-Warshall All-Pairs Shortest Path',
    tag: 'Conceptual',
    examPrompt: 'Write and explain the Floyd-Warshall Algorithm to find the all-pairs shortest path for a given weighted directed graph.',
    quizStem: 'What is the Dynamic Programming recurrence relation, loop nesting order, and time complexity of the Floyd-Warshall algorithm?',
    options: [
      {
        id: 'A',
        text: 'D[i][j] = min(D[i][j], D[i][k] + D[k][j]), with intermediate vertex k as the OUTERMOST loop (k = 1..V), running in O(V^3) time.',
        explanation: 'Correct. Iterating k outermost progressively allows vertices {1..k} as intermediates between every pair (i, j) across three nested loops -> O(V^3) time and O(V^2) space. Works with negative edges (no negative cycles).',
      },
      {
        id: 'B',
        text: 'D[i][j] = max(D[i][j], D[i][k] * D[k][j]), with k as the innermost loop, running in O(V^2) time.',
        explanation: 'Incorrect. Shortest paths minimize sums (not maximize products), k MUST be the outermost loop, and three V-sized loops take O(V^3).',
      },
      {
        id: 'C',
        text: 'D[i][j] = min(D[i][j], D[i][k] + D[k][j]), running in O(E log V) time and failing on all negative edge weights.',
        explanation: 'Incorrect. Floyd-Warshall takes O(V^3) time and DOES work on negative edge weights provided there are no negative-weight cycles.',
      },
      {
        id: 'D',
        text: 'Initializes diagonal entries D[i][i] = infinity and non-edges = 0.',
        explanation: 'Incorrect. Direct distance from any vertex to itself is 0 (D[i][i] = 0), and missing edges are initialized to infinity.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'The Floyd-Warshall Algorithm uses Dynamic Programming to compute shortest-path distances between EVERY pair of vertices (i, j) in a weighted directed graph in O(V^3) time.',
      keyPoints: [
        'Initialization (D^0): Set D[i][i] = 0 on the main diagonal, D[i][j] = weight(i, j) if a direct edge exists, and D[i][j] = infinity otherwise.',
        'DP Recurrence: For each intermediate vertex k = 1 to V, check every pair (i, j): D[i][j] = min( D[i][j], D[i][k] + D[k][j] ).',
        'Crucial Loop Order: The `k` loop MUST be the outermost loop so D^(k-1) values are already finalized before computing D^(k).',
        'Negative Weights & Detection: Handles negative edge weights accurately; if any diagonal entry D[i][i] becomes < 0 at completion, a negative-weight cycle exists.',
        'Complexity: Time O(V^3), Space O(V^2).',
      ],
      codeBlock: {
        language: 'c',
        code: `for (int k = 0; k < V; k++) {
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (D[i][k] + D[k][j] < D[i][j])
                D[i][j] = D[i][k] + D[k][j];
        }
    }
}`,
      },
      examTip: 'Remember that row k and column k never change during step D^k (assuming no negative cycles), which lets you compute each matrix D^1, D^2, ... rapidly in exams.',
    },
    rubricPoints: [
      'Explains D^0 initialization (0 diagonal, direct weights, infinity)',
      'Writes recurrence D[i][j] = min(D[i][j], D[i][k] + D[k][j]) with k outermost',
      'States O(V^3) time, O(V^2) space, and negative-cycle condition',
    ],
  },
  {
    id: 'ds-u5-q4',
    subjectId: 'ds',
    unitNumber: 5,
    questionNumber: 4,
    topic: 'BFS vs. DFS Graph Traversals',
    tag: 'Conceptual',
    examPrompt: 'Explain Breadth-First Search (BFS) and Depth-First Search (DFS) algorithms with examples. Differentiate between BFS and DFS, and state which data structure is used for each.',
    quizStem: 'Which pairing of data structure, traversal pattern, and primary application accurately distinguishes BFS from DFS?',
    options: [
      {
        id: 'A',
        text: 'BFS uses a Queue (FIFO) to explore level-by-level (shortest path in unweighted graphs); DFS uses a Stack (LIFO) or Recursion to explore as deep as possible before backtracking (cycle detection, topological sort). Both run in O(V + E) with an Adjacency List.',
        explanation: 'Correct. Queue FIFO order expands all distance-d neighbors before distance-(d+1), guaranteeing shortest hop counts in unweighted graphs. Stack/Recursion plunges along branches for topological sorting and cycle/SCC detection.',
      },
      {
        id: 'B',
        text: 'BFS uses a Stack (LIFO) for topological sorting, while DFS uses a Queue (FIFO) for unweighted shortest paths.',
        explanation: 'Incorrect. This swaps the data structures and applications of BFS and DFS.',
      },
      {
        id: 'C',
        text: 'BFS runs in O(V + E) while DFS always takes O(V^3) on an Adjacency List.',
        explanation: 'Incorrect. Both BFS and DFS visit every vertex once and inspect every edge at most twice, so BOTH run in O(V + E) using an Adjacency List (or O(V^2) with an Adjacency Matrix).',
      },
      {
        id: 'D',
        text: 'Neither BFS nor DFS needs a `visited[]` array on cyclic graphs.',
        explanation: 'Incorrect. Without a `visited[]` tracker, both BFS and DFS will loop infinitely on any graph containing a cycle.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Breadth-First Search (BFS) and Depth-First Search (DFS) are the two fundamental O(V + E) graph traversal strategies, differing in the frontier data structure they maintain.',
      keyPoints: [
        'BFS Algorithm: Mark source visited and enqueue it. Repeatedly dequeue vertex `u`, visit all unvisited neighbors of `u`, mark them visited, and enqueue them. Explores concentric distance layers.',
        'DFS Algorithm: Mark source visited and push onto a stack (or recurse). Repeatedly visit an unvisited neighbor as deeply as possible before backtracking when no unvisited neighbors remain.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Breadth-First Search (BFS)', 'Depth-First Search (DFS)'],
        rows: [
          ['Data Structure', 'Queue (FIFO)', 'Stack (LIFO) or Recursion'],
          ['Traversal Order', 'Level by level (all neighbors first)', 'As deep as possible before backtracking'],
          ['Applications', 'Shortest path in unweighted graphs, level-order traversal', 'Cycle detection, topological sort, connected components'],
          ['Time Complexity', 'O(V + E) using Adjacency List', 'O(V + E) using Adjacency List'],
        ],
      },
      examTip: 'Always specify BOTH complexities: O(V + E) for Adjacency List and O(V^2) for Adjacency Matrix.',
    },
    rubricPoints: [
      'Identifies Queue (FIFO) for BFS and Stack/Recursion (LIFO) for DFS',
      'Explains level-by-level vs. deep-backtracking order',
      'Lists concrete applications and O(V + E) complexity for both',
    ],
  },
  {
    id: 'ds-u5-q5',
    subjectId: 'ds',
    unitNumber: 5,
    questionNumber: 5,
    topic: 'Graph Representations & Terminologies',
    tag: 'Conceptual',
    examPrompt: 'Explain Graph Representations in memory (Adjacency Matrix vs. Adjacency List) and compare their advantages. Explain basic graph terminologies.',
    quizStem: 'When representing a sparse graph (E << V^2) versus a dense graph (E ~ V^2), how do Adjacency Matrix and Adjacency List compare in space and edge-existence lookup?',
    options: [
      {
        id: 'A',
        text: 'Adjacency Matrix uses O(V^2) space (best for dense graphs) with O(1) edge lookup; Adjacency List uses O(V + E) space (best for sparse graphs) with O(degree(v)) edge lookup.',
        explanation: 'Correct. A V x V matrix lets you check `adj[u][v]` in O(1) but wastes space when most entries are 0. An array of V neighbor lists stores only real edges in O(V + E), ideal for sparse real-world graphs.',
      },
      {
        id: 'B',
        text: 'Adjacency Matrix uses O(V + E) space and O(V) edge lookup, while Adjacency List uses O(V^2) space and O(1) edge lookup.',
        explanation: 'Incorrect. This reverses the space and lookup profiles of the two representations.',
      },
      {
        id: 'C',
        text: 'Adjacency List cannot represent weighted or directed graphs.',
        explanation: 'Incorrect. Adjacency Lists easily represent directed and weighted graphs by storing `(neighbor, weight)` pairs in each node’s outgoing list.',
      },
      {
        id: 'D',
        text: 'In an undirected graph, the degree of a vertex is the total number of vertices in the graph.',
        explanation: 'Incorrect. The degree of a vertex is the number of edges incident to that vertex (or split into indegree/outdegree for directed graphs).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary: 'Graphs are represented in memory primarily as either a 2D Adjacency Matrix or an array of linked Adjacency Lists, chosen based on graph density and dominant query operations.',
      keyPoints: [
        'Adjacency Matrix: 2D array `A[V][V]` where `A[i][j] = 1` (or edge weight) if edge (i, j) exists, else 0. Symmetric for undirected graphs. Space O(V^2), edge lookup O(1), iterating all neighbors O(V).',
        'Adjacency List: Array of V linked lists where `list[i]` stores all vertices adjacent to vertex i. Space O(V + E), edge lookup O(degree(v)), iterating all neighbors O(degree(v)).',
        'Key Terminologies: Weighted Graph (edges carry numerical costs), Directed vs. Undirected (one-way vs. two-way edges), Degree (edges incident to a vertex; indegree/outdegree in digraphs), Connected Graph (path exists between every vertex pair), Cycle (closed path starting and ending at the same vertex).',
      ],
      comparisonTable: {
        headers: ['Feature', 'Adjacency Matrix', 'Adjacency List'],
        rows: [
          ['Structure', '2D array of size V x V (1/weight or 0)', 'Array of V linked lists storing neighbors'],
          ['Space Complexity', 'O(V^2) — best for dense graphs', 'O(V + E) — best for sparse graphs'],
          ['Edge Lookup', 'O(1) time', 'O(degree(v)) time'],
        ],
      },
      examTip: 'Draw a small 4-vertex graph and show BOTH its 4x4 Adjacency Matrix and its 4-row Adjacency List side by side.',
    },
    rubricPoints: [
      'Compares Structure, Space (O(V^2) vs O(V+E)), and Edge Lookup (O(1) vs O(deg(v)))',
      'Identifies dense vs. sparse suitability',
      'Defines Weighted, Directed/Undirected, Degree, Connected, and Cycle',
    ],
  },
];
