import type { QuestionItem } from '../../types/study';

export const PYTHON_QUESTIONS: QuestionItem[] = [
  // UNIT 1: Introduction, Operators, Expressions & Conditional Statements
  {
    id: 'py-u1-q1',
    subjectId: 'python',
    unitNumber: 1,
    questionNumber: 1,
    topic: 'Python Programming Cycle & Execution Modes',
    tag: 'Conceptual',
    examPrompt:
      'Explain the programming cycle of Python and the internal execution process (source code, bytecode, PVM). Differentiate between Interactive Mode and Script Mode.',
    quizStem:
      'During standard CPython execution of a `.py` file, what is the role of the `.pyc` bytecode file and the Python Virtual Machine (PVM)?',
    options: [
      {
        id: 'A',
        text: 'Python compiles `.py` source code into platform-independent bytecode (`.pyc`), which the PVM interprets line-by-line into machine operations.',
        explanation:
          'Correct. CPython first parses and compiles source code into intermediate bytecode (`.pyc` stored in `__pycache__` for imported modules), and the Python Virtual Machine (PVM) executes those bytecode instructions at runtime.',
      },
      {
        id: 'B',
        text: 'Python compiles `.py` directly into a standalone native `.exe` binary with no virtual machine required at runtime.',
        explanation:
          'Incorrect. Standard CPython does not produce standalone native machine-code executables; it executes intermediate bytecode inside the PVM.',
      },
      {
        id: 'C',
        text: 'The PVM converts `.pyc` bytecode back into C source code and invokes GCC on every run.',
        explanation:
          'Incorrect. Although CPython itself is implemented in C, the PVM is a bytecode evaluation loop—it does not generate C source code or call GCC at runtime.',
      },
      {
        id: 'D',
        text: 'Interactive Mode creates `.pyc` files for every expression typed at the `>>>` prompt, whereas Script Mode cannot run loops.',
        explanation:
          'Incorrect. Interactive Mode evaluates single statements immediately without saving files, and Script Mode supports full multi-line programs, loops, functions, and modules.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Python follows a rapid edit-run-test programming cycle without explicit manual compilation or linking steps. Internally, CPython compiles `.py` source files into platform-independent intermediate bytecode (`.pyc`) and runs them on the Python Virtual Machine (PVM).',
      keyPoints: [
        'Programming Cycle Steps: Write/Edit code -> Run via Python interpreter -> Observe output/errors -> Debug & Edit (significantly faster than C/C++ because there is no separate compile-link step).',
        'Internal Execution Pipeline: Source Code (`.py`) -> Lexical Analysis & Parser (AST) -> Bytecode Compiler (`.pyc` in `__pycache__`) -> Python Virtual Machine (PVM) -> Hardware Output.',
        'Interactive Mode (`>>>` REPL): Executes one statement at a time immediately; ideal for quick calculations, inspecting expressions, and testing library snippets.',
        'Script Mode (`python app.py`): Code is saved in a `.py` file and executed top-to-bottom as a reusable, structured program.',
        'Key Characteristics: Interpreted, dynamically typed, high-level, object-oriented, cross-platform, and batteries-included standard library.',
      ],
      comparisonTable: {
        headers: ['Feature', 'Interactive Mode (REPL)', 'Script Mode (`.py` File)'],
        rows: [
          ['Execution', 'Statement-by-statement at `>>>` prompt', 'Entire file executed sequentially'],
          ['Persistence', 'Code is lost when session closes', 'Saved permanently on disk for reuse'],
          ['Editing Multi-line Code', 'Inconvenient for long programs', 'Easy to edit, version-control, and debug'],
          ['Best Use Case', 'Experimentation and quick checks', 'Production scripts, assignments, and apps'],
        ],
      },
      examTip:
        'Draw a 4-box horizontal pipeline diagram (`source.py` -> Compiler -> `bytecode.pyc` -> PVM -> Output) alongside the Interactive vs. Script comparison table.',
    },
    rubricPoints: [
      'Diagram/sequence of Source -> Bytecode (`.pyc`) -> PVM',
      'Explain why Python programming cycle is faster than C/C++',
      'At least 4 points comparing Interactive Mode vs. Script Mode',
    ],
  },
  {
    id: 'py-u1-q2',
    subjectId: 'python',
    unitNumber: 1,
    questionNumber: 2,
    topic: 'Operators, Precedence & Associativity',
    tag: 'Numerical',
    examPrompt:
      'Explain Python arithmetic, relational, logical, membership, and identity operators. State operator precedence and associativity rules, and evaluate `2 ** 3 ** 2` and `3 + 4 * 2 ** 2 // 3`.',
    quizStem:
      'What are the exact results of evaluating `2 ** 3 ** 2` and `3 + 4 * 2 ** 2 // 3` in Python 3?',
    options: [
      {
        id: 'A',
        text: '`64` and `8`',
        explanation:
          'Incorrect. `64` comes from evaluating `(2 ** 3) ** 2` left-to-right, which violates Python’s rule that exponentiation (`**`) is right-associative.',
      },
      {
        id: 'B',
        text: '`512` and `8`',
        explanation:
          'Correct. `**` is right-associative, so `2 ** (3 ** 2) = 2 ** 9 = 512`. In the second expression, `2 ** 2 = 4`, then `4 * 4 = 16`, then `16 // 3 = 5` (floor division), and finally `3 + 5 = 8`.',
      },
      {
        id: 'C',
        text: '`512` and `8.3333`',
        explanation:
          'Incorrect. `//` is integer floor division (`16 // 3 = 5`), whereas `/` produces floating-point division (`16 / 3 = 5.3333`).',
      },
      {
        id: 'D',
        text: '`64` and `9`',
        explanation:
          'Incorrect. Both associativity of `**` and floor division `16 // 3` (which floors to `5`, not rounds to `6`) are misapplied here.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary:
        'Python evaluates expressions according to strict operator precedence (highest to lowest) and associativity rules. Most binary operators associate left-to-right, except exponentiation (`**`) and assignment operators which associate right-to-left.',
      keyPoints: [
        'Division Distinction: `/` always returns a `float` (e.g., `7 / 2 == 3.5`), while `//` performs floor division returning the largest integer `<=` the quotient (e.g., `7 // 2 == 3`, `-7 // 2 == -4`).',
        'Equality vs. Identity: `==` compares values of two objects, whereas `is` checks whether both variables reference the exact same memory address (`id(a) == id(b)`).',
        'Precedence Hierarchy (High -> Low): `()` -> `**` (Right-to-Left) -> Unary `+x, -x, ~x` -> `*, /, //, %` -> `+, -` -> Bitwise shifts/AND/XOR/OR -> Comparisons (`<, <=, >, >=, ==, !=, in, is`) -> `not` -> `and` -> `or`.',
        'Short-Circuit Evaluation: `and` stops at the first falsy operand; `or` stops at the first truthy operand.',
      ],
      workedExample:
        '1) `2 ** 3 ** 2`:\n   Right-to-left associativity => `2 ** (3 ** 2)` = `2 ** 9` = `512`.\n\n2) `3 + 4 * 2 ** 2 // 3`:\n   Step 1 (`**`): `2 ** 2 = 4` -> `3 + 4 * 4 // 3`\n   Step 2 (`*` and `//` have equal precedence, Left-to-Right): `4 * 4 = 16` -> `3 + 16 // 3`\n   Step 3 (`//`): `16 // 3 = 5` -> `3 + 5`\n   Step 4 (`+`): `8`.',
      examTip:
        'Always highlight the two classic traps in exams: `**` is right-associative, and negative floor division `-7 // 2` equals `-4` (towards negative infinity, not `-3`).',
    },
    rubricPoints: [
      'State complete precedence order from parentheses to logical OR',
      'Distinguish `/` vs `//` and `==` vs `is`',
      'Show step-by-step evaluation yielding `512` and `8`',
    ],
  },
  {
    id: 'py-u1-q3',
    subjectId: 'python',
    unitNumber: 1,
    questionNumber: 3,
    topic: 'Type Conversion & Mutable vs Immutable Data Types',
    tag: 'Conceptual',
    examPrompt:
      'Explain implicit and explicit type conversion in Python with examples. Differentiate between mutable and immutable data types using `id()`.',
    quizStem:
      'Which group consists exclusively of IMMUTABLE built-in data types in Python?',
    options: [
      {
        id: 'A',
        text: '`int`, `float`, `str`, `tuple`, `frozenset`',
        explanation:
          'Correct. None of these types can be altered in place after creation; any operation that seems to modify them creates a brand-new object with a new `id()`.',
      },
      {
        id: 'B',
        text: '`list`, `dict`, `set`, `bytearray`',
        explanation:
          'Incorrect. All four of these are MUTABLE containers whose contents can be changed in place while keeping the same memory `id()`.',
      },
      {
        id: 'C',
        text: '`int`, `str`, `list`, `tuple`',
        explanation:
          'Incorrect. `list` is mutable (`lst[0] = 99` modifies the object in place), so this group is mixed.',
      },
      {
        id: 'D',
        text: '`tuple`, `set`, `bool`, `complex`',
        explanation:
          'Incorrect. `set` is mutable (`.add()` and `.remove()` modify the set in place).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Type conversion changes a value from one data type to another either automatically (implicit) or manually via constructor functions (explicit). Mutability determines whether an object’s internal state can be modified in place after allocation.',
      keyPoints: [
        'Implicit Type Conversion (Coercion): Python automatically promotes narrower numeric types to wider ones in mixed expressions to prevent data loss (e.g., `5 + 2.5` -> `7.5` of type `float`; `True + 4` -> `5`).',
        'Explicit Type Conversion (Type Casting): Programmer converts types using `int()`, `float()`, `str()`, `bool()`, `list()`, `tuple()`, `set()`. Essential because `input()` always returns a `str`.',
        'Immutable Types (`int`, `float`, `bool`, `str`, `tuple`): Cannot be modified after creation. Reassigning `x = x + 1` binds `x` to a new object with a different `id(x)`. Safe to use as dictionary keys.',
        'Mutable Types (`list`, `dict`, `set`): Can be updated in place (`lst.append(10)`) while retaining the exact same `id(lst)`.',
      ],
      codeBlock: {
        language: 'python',
        code: `# Implicit vs Explicit Conversion
a = 10 + 3.5          # Implicit -> 13.5 (float)
n = int("42") + 8     # Explicit -> 50 (int)

# Immutable proof via id()
s = "hello"
print(id(s))
s = s + "!"           # New string object created -> id(s) changes
print(id(s))

# Mutable proof via id()
nums = [1, 2, 3]
print(id(nums))
nums.append(4)        # Modified in place -> id(nums) stays identical
print(id(nums))`,
      },
      examTip:
        'Mention that only immutable (hashable) objects can serve as dictionary keys or elements of a set—examiners love seeing why mutability matters practically.',
    },
    rubricPoints: [
      'Define implicit vs. explicit conversion with working examples',
      'List mutable (`list, dict, set`) and immutable (`int, float, str, tuple`) types',
      'Demonstrate in-place vs. new-object behavior using `id()`',
    ],
  },
  {
    id: 'py-u1-q4',
    subjectId: 'python',
    unitNumber: 1,
    questionNumber: 4,
    topic: 'Conditional Statements (Leap Year & Largest of Three)',
    tag: 'Coding',
    examPrompt:
      'Explain `if`, `if-else`, `if-elif-else`, and nested `if` statements in Python. Write a Python program to check whether a given year is a leap year.',
    quizStem:
      'Which Boolean condition accurately checks whether an integer `year` is a Gregorian leap year in Python?',
    options: [
      {
        id: 'A',
        text: '`year % 4 == 0`',
        explanation:
          'Incorrect. Century years not divisible by 400 (such as `1900` or `2100`) are divisible by 4 yet are NOT leap years.',
      },
      {
        id: 'B',
        text: '`(year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)`',
        explanation:
          'Correct. A year is a leap year if it is divisible by 4 and not a century year, OR if it is divisible by 400 (correctly classifying `2000` as leap and `1900` as non-leap).',
      },
      {
        id: 'C',
        text: '`(year % 4 == 0 or year % 100 != 0) and (year % 400 == 0)`',
        explanation:
          'Incorrect. Using `and (year % 400 == 0)` rejects normal leap years like `2024` and `2028` because they are not divisible by 400.',
      },
      {
        id: 'D',
        text: '`year % 4 == 0 and year % 400 == 0`',
        explanation:
          'Incorrect. This is true only for multiples of 400, missing 96 out of every 97 leap years per 400-year cycle.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary:
        'Conditional statements control program branching based on truthy or falsy Boolean expressions. Python defines code blocks exclusively through consistent indentation (typically 4 spaces) following a colon (`:`).',
      keyPoints: [
        '`if` statement: Executes an indented suite only when its condition evaluates to `True`.',
        '`if-else`: Provides a mutually exclusive fallback branch when the condition is `False`.',
        '`if-elif-else` ladder: Evaluates conditions top-to-bottom and executes only the first matching branch, avoiding deeply nested `if` blocks.',
        'Conditional (Ternary) Expression: Concise one-line form `val = x if cond else y`.',
        'Leap Year Rule: Divisible by 400 -> Leap; else if divisible by 100 -> Not Leap; else if divisible by 4 -> Leap; else -> Not Leap.',
      ],
      codeBlock: {
        language: 'python',
        code: `# Program 1: Leap Year Check
year = int(input("Enter a year: "))
if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):
    print(f"{year} is a Leap Year")
else:
    print(f"{year} is NOT a Leap Year")

# Program 2: Largest of Three Numbers
a, b, c = 15, 42, 29
if a >= b and a >= c:
    largest = a
elif b >= a and b >= c:
    largest = b
else:
    largest = c
print("Largest:", largest)`,
      },
      examTip:
        'Test your leap-year logic mentally with three boundary years (`2024` -> Leap, `1900` -> Not Leap, `2000` -> Leap) and mention those test cases in your answer.',
    },
    rubricPoints: [
      'Syntax and flow of `if`, `if-else`, `if-elif-else`, and indentation rule',
      'Correct compound condition for leap year handling century exceptions',
      'Clean complete Python code with input casting (`int(input(...))`)',
    ],
  },
  {
    id: 'py-u1-q5',
    subjectId: 'python',
    unitNumber: 1,
    questionNumber: 5,
    topic: 'Dynamic Typing, Indentation & Variables',
    tag: 'Conceptual',
    examPrompt:
      'Explain dynamic typing, variable naming rules, indentation, and the built-in `type()` and `id()` functions in Python.',
    quizStem:
      'What happens when you execute `x = 10` followed by `x = "BCS302"` in Python?',
    options: [
      {
        id: 'A',
        text: 'Python raises a `TypeError` because `x` was initially declared as an `int`.',
        explanation:
          'Incorrect. That behavior describes statically typed languages like C/Java; Python variables have no fixed declared type.',
      },
      {
        id: 'B',
        text: 'It succeeds: `x` is simply rebound to a new `str` object, and `type(x)` changes from `<class \'int\'>` to `<class \'str\'>`.',
        explanation:
          'Correct. Python is dynamically typed—types belong to objects in memory, not to variable names. Reassigning `x` binds the name to a new string object.',
      },
      {
        id: 'C',
        text: 'Python converts `"BCS302"` into its ASCII sum so `x` stays an integer.',
        explanation:
          'Incorrect. Python never silently converts arbitrary strings into integers on assignment.',
      },
      {
        id: 'D',
        text: 'Both `10` and `"BCS302"` are stored simultaneously inside the same memory address `id(x)`.',
        explanation:
          'Incorrect. The variable `x` points to one object at a time; `id(x)` changes to the address of the new string object.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary:
        'Python uses dynamic typing (types are checked at runtime and attached to objects rather than variable declarations) and enforces block structure via mandatory whitespace indentation rather than curly braces.',
      keyPoints: [
        'Dynamic Typing: No need to write `int x = 10`. A variable name is simply a reference label bound to an object in heap memory and can be rebound to another type anytime.',
        'Identifier Naming Rules: Must start with a letter (`a-z`, `A-Z`) or underscore (`_`), followed by letters, digits, or `_`. Case-sensitive (`Age != age`), cannot use reserved keywords (`class`, `def`, `for`), and cannot contain spaces or hyphens.',
        'Mandatory Indentation: Statements inside `if`, `for`, `while`, `def`, and `class` must share uniform indentation (PEP 8 recommends 4 spaces). Mixing tabs and spaces causes `IndentationError` or `TabError`.',
        '`type(obj)` returns the runtime class of an object; `id(obj)` returns its unique identity (memory address in CPython).',
      ],
      codeBlock: {
        language: 'python',
        code: `x = 10
print(type(x), id(x))   # <class 'int'>

x = "Python"            # Dynamic rebinding
print(type(x), id(x))   # <class 'str'> with new id

# Multiple assignment & swapping
a, b = 5, 9
a, b = b, a             # Tuple unpacking swap -> a=9, b=5`,
      },
      examTip:
        'Clarify that Python is dynamically typed AND strongly typed (e.g., `"5" + 3` raises `TypeError` rather than silently coercing like JavaScript).',
    },
    rubricPoints: [
      'Explain dynamic typing (objects have types, names are references)',
      'List identifier rules and reserved keyword restriction',
      'Explain indentation significance and demonstrate `type()` and `id()`',
    ],
  },

  // UNIT 2: Loops, Functions & Strings
  {
    id: 'py-u2-q1',
    subjectId: 'python',
    unitNumber: 2,
    questionNumber: 1,
    topic: 'Loops & Loop Control (break, continue, pass)',
    tag: 'Coding',
    examPrompt:
      'Explain `for` and `while` loops along with `break`, `continue`, `pass`, and loop `else` clauses. Write Python programs for Prime Number check and Fibonacci series.',
    quizStem:
      'When does the `else` block attached to a Python `for` or `while` loop execute?',
    options: [
      {
        id: 'A',
        text: 'Only when the loop terminates early via a `break` statement.',
        explanation:
          'Incorrect. A `break` statement explicitly SKIPS the loop’s `else` clause.',
      },
      {
        id: 'B',
        text: 'Only when the loop finishes all iterations normally without encountering a `break`.',
        explanation:
          'Correct. In Python, a loop’s `else` suite runs if and only if the loop completes naturally (not exited via `break`), which is ideal for prime-number and search loops.',
      },
      {
        id: 'C',
        text: 'Every time a `continue` statement skips an iteration.',
        explanation:
          'Incorrect. `continue` jumps to the next iteration and does not trigger the `else` block immediately.',
      },
      {
        id: 'D',
        text: 'Python does not support an `else` clause on loops—only on `if` statements.',
        explanation:
          'Incorrect. Python uniquely supports `for...else` and `while...else` constructs.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary:
        'Loops repeat blocks of code either over an iterable (`for`) or while a condition holds (`while`). Loop control statements (`break`, `continue`, `pass`) refine iteration flow cleanly.',
      keyPoints: [
        '`for` loop: Iterates over sequences (`range(start, stop, step)`, lists, strings). `range(1, 6)` produces `1, 2, 3, 4, 5` (stop is exclusive).',
        '`while` loop: Condition-controlled loop; must update loop variables inside the body to prevent infinite loops.',
        '`break`: Immediately terminates the innermost enclosing loop and skips its `else` block.',
        '`continue`: Skips the remaining statements of the current iteration and jumps straight to the next iteration.',
        '`pass`: A null placeholder statement that does nothing; prevents `IndentationError` in empty function/loop/class stubs.',
      ],
      codeBlock: {
        language: 'python',
        code: `# Prime Number Check using for...else
n = 29
if n < 2:
    print("Not Prime")
else:
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            print(f"{n} is Not Prime")
            break
    else:
        print(f"{n} is Prime")

# Fibonacci Series up to k terms
def fibonacci(k):
    a, b = 0, 1
    for _ in range(k):
        print(a, end=" ")
        a, b = b, a + b`,
      },
      examTip:
        'Using `range(2, int(n**0.5) + 1)` with `for...else` demonstrates both algorithmic efficiency ($O(\\sqrt{n})$) and idiomatic Python.',
    },
    rubricPoints: [
      'Differentiate `for` vs `while` loops and `range()` parameters',
      'Distinguish `break`, `continue`, and `pass` clearly',
      'Correct Prime check / Fibonacci / Armstrong program',
    ],
  },
  {
    id: 'py-u2-q2',
    subjectId: 'python',
    unitNumber: 2,
    questionNumber: 2,
    topic: 'Functions, Parameter Types & Variable Scope',
    tag: 'Conceptual',
    examPrompt:
      'Explain user-defined functions in Python and all types of function arguments (positional, keyword, default, `*args`, `**kwargs`). Differentiate between local and global scope.',
    quizStem:
      'Inside a Python function definition `def report(title, *scores, **meta):`, what data types do `scores` and `meta` receive?',
    options: [
      {
        id: 'A',
        text: '`scores` is a `list` and `meta` is a `set`.',
        explanation:
          'Incorrect. `*args` collects extra positional arguments as an immutable `tuple`, and `**kwargs` collects extra keyword arguments as a `dict`.',
      },
      {
        id: 'B',
        text: '`scores` is a `tuple` and `meta` is a `dict`.',
        explanation:
          'Correct. `*scores` packs any number of positional arguments into a `tuple`, while `**meta` packs arbitrary `key=value` keyword arguments into a `dict`.',
      },
      {
        id: 'C',
        text: '`scores` is a `dict` and `meta` is a `tuple`.',
        explanation:
          'Incorrect. The single asterisk `*` is for positional tuples and the double asterisk `**` is for keyword dictionaries—this reverses them.',
      },
      {
        id: 'D',
        text: 'Both `scores` and `meta` are `str` values concatenated by commas.',
        explanation:
          'Incorrect. Python preserves all argument types inside the tuple and dictionary without string conversion.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary:
        'Functions encapsulate reusable logic defined with `def`. Python supports flexible argument passing—positional, keyword, default, variable-length `*args`, and keyword-length `**kwargs`—and resolves names via the LEGB scope rule.',
      keyPoints: [
        'Positional Arguments: Matched strictly by order; number of arguments must match parameters.',
        'Keyword Arguments: Passed explicitly as `name=value`, allowing any order (must appear after positional arguments in a call).',
        'Default Arguments: Provide fallback values (e.g., `def power(base, exp=2):`). Default parameters must follow non-default parameters.',
        'Variable-Length Arguments: `*args` collects extra positional arguments into a `tuple`; `**kwargs` collects extra keyword arguments into a `dict`.',
        'LEGB Scope Rule: Local -> Enclosing -> Global -> Built-in. To modify a global variable inside a function, declare `global var_name` first (otherwise assignment creates a new local variable).',
      ],
      codeBlock: {
        language: 'python',
        code: `count = 0  # Global variable

def summary(student, *marks, grade="Pass", **details):
    global count
    count += 1
    avg = sum(marks) / len(marks)
    print(f"{student}: avg={avg:.1f}, status={grade}, info={details}")

summary("Aarav", 85, 92, 88, sem=3, branch="CSE")`,
      },
      examTip:
        'Warn against mutable default arguments like `def add_item(x, lst=[]):`—use `lst=None` instead so state is not shared across calls.',
    },
    rubricPoints: [
      'Define all 5 parameter passing styles with syntax examples',
      'State that `*args` is a tuple and `**kwargs` is a dict',
      'Explain Local vs. Global scope and the `global` keyword',
    ],
  },
  {
    id: 'py-u2-q3',
    subjectId: 'python',
    unitNumber: 2,
    questionNumber: 3,
    topic: 'Recursion & Lambda, Map, Filter, Reduce',
    tag: 'Coding',
    examPrompt:
      'Write recursive Python functions for Factorial and GCD. Explain anonymous (`lambda`) functions along with `map()`, `filter()`, and `functools.reduce()` with examples.',
    quizStem:
      'What does `list(filter(lambda x: x % 2 == 0, map(lambda n: n * n, [1, 2, 3, 4])))` evaluate to?',
    options: [
      {
        id: 'A',
        text: '`[4, 16]`',
        explanation:
          'Correct. `map` squares each element to produce `[1, 4, 9, 16]`, and `filter` retains only the even squares `[4, 16]`.',
      },
      {
        id: 'B',
        text: '`[1, 4, 9, 16]`',
        explanation:
          'Incorrect. This is the output of `map` alone before `filter` removes the odd values `1` and `9`.',
      },
      {
        id: 'C',
        text: '`[2, 4]`',
        explanation:
          'Incorrect. This filters the original list without applying the squaring `map`.',
      },
      {
        id: 'D',
        text: '`20`',
        explanation:
          'Incorrect. `20` would require reducing `[4, 16]` with addition via `functools.reduce`, which is not called here.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Recursion solves a problem by calling a function on smaller subproblems until a base case terminates the call stack. Functional tools (`lambda`, `map`, `filter`, `reduce`) enable concise declarative data transformations.',
      keyPoints: [
        'Recursion Essentials: Must have (1) a Base Case to stop recursion and prevent `RecursionError` (default Python limit is 1000 frames), and (2) a Recursive Step progressing toward the base case.',
        '`lambda arguments: expression`: Single-expression anonymous function returning the evaluated expression automatically without `return`.',
        '`map(func, iterable)`: Applies `func` to every element lazily (returns a map iterator; wrap with `list()`).',
        '`filter(predicate, iterable)`: Keeps only elements for which `predicate(x)` returns truthy.',
        '`functools.reduce(func, iterable)`: Cumulatively folds elements left-to-right into a single value (must be imported from `functools` in Python 3).',
      ],
      codeBlock: {
        language: 'python',
        code: `from functools import reduce

def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)

def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)

nums = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x ** 2, nums))           # [1, 4, 9, 16, 25]
evens   = list(filter(lambda x: x % 2 == 0, squares)) # [4, 16]
total   = reduce(lambda a, b: a + b, evens)           # 20`,
      },
      examTip:
        'Always remember to write `from functools import reduce` when showing `reduce()`—in Python 3 it is no longer a global built-in.',
    },
    rubricPoints: [
      'Recursive Factorial and/or GCD with explicit base case',
      'Syntax of `lambda` (single expression limitation)',
      'Working examples of `map()`, `filter()`, and `functools.reduce()`',
    ],
  },
  {
    id: 'py-u2-q4',
    subjectId: 'python',
    unitNumber: 2,
    questionNumber: 4,
    topic: 'String Slicing, Immutability & Built-in Methods',
    tag: 'Coding',
    examPrompt:
      'Explain string indexing, negative indexing, slicing (`s[start:stop:step]`), and string immutability in Python. Demonstrate important string methods (`split`, `join`, `replace`, `strip`, `find`).',
    quizStem:
      'Given `s = "ENGINEERING"`, what are the outputs of `s[2:9:2]` and `s[::-1][:4]`?',
    options: [
      {
        id: 'A',
        text: '`"GNER"` and `"GNIR"`',
        explanation:
          'Incorrect. Indexing `"ENGINEERING"` gives 0:E, 1:N, 2:G, 3:I, 4:N, 5:E, 6:E, 7:R, 8:I, 9:N, 10:G. Picking indices 2, 4, 6, 8 yields `G, N, E, I` (`"GNEI"`), not `"GNER"` (`R` is at odd index 7).',
      },
      {
        id: 'B',
        text: '`"GNEI"` and `"GNIR"`',
        explanation:
          'Correct. For `s = "ENGINEERING"`, indices 2, 4, 6, 8 are `G, N, E, I` yielding `"GNEI"`. Reversing via `s[::-1]` gives `"GNIREENIGNE"`, whose first 4 characters `[:4]` are `"GNIR"`.',
      },
      {
        id: 'C',
        text: '`"GNEIN"` and `"GNIR"`',
        explanation:
          'Incorrect. In Python slicing `s[2:9:2]`, the stop index `9` is exclusive, so the highest index included is `8` (`I`), not `9` (`N`).',
      },
      {
        id: 'D',
        text: '`"GNEI"` and `"EGN"`',
        explanation:
          'Incorrect. `s[::-1]` reverses the whole string starting from the last character `G` (index -1): `G, N, I, R...`, so `[:4]` is `"GNIR"`, not `"EGN"`.',
      },
    ],
    correctOptionId: 'B',
    longAnswer: {
      summary:
        'Python strings (`str`) are immutable Unicode character sequences supporting zero-based positive indexing, negative indexing from `-1`, and flexible `[start:stop:step]` slicing without raising out-of-bounds errors.',
      keyPoints: [
        'Indexing: Forward indices run `0` to `len(s)-1`; reverse indices run `-1` (last char) to `-len(s)` (first char).',
        'Slicing `s[start:stop:step]`: `start` is inclusive, `stop` is exclusive, `step` defaults to `1`. Negative step reverses traversal (`s[::-1]` reverses a string).',
        'Immutability: `s[0] = "A"` raises `TypeError`. Methods like `s.replace()` or `s.upper()` always return a NEW string without altering the original.',
        'Essential String Methods: `s.split(sep)` (str -> list), `sep.join(iterable)` (list -> str), `s.strip()` (trims whitespace), `s.find(sub)` (returns index or `-1`, whereas `s.index(sub)` raises `ValueError`), `s.replace(old, new)`.',
      ],
      workedExample:
        'Trace `s = "ENGINEERING"`:\nIndices: 0:E  1:N  2:G  3:I  4:N  5:E  6:E  7:R  8:I  9:N  10:G\n`s[2:9:2]` picks indices 2, 4, 6, 8 -> `"GNEI"`.\n`s[::-1]` -> `"GNIREENIGNE"`, and `[:4]` -> `"GNIR"`.',
      codeBlock: {
        language: 'python',
        code: `text = "  Python Programming  "
cleaned = text.strip().upper()         # "PYTHON PROGRAMMING"
words = cleaned.split()                # ["PYTHON", "PROGRAMMING"]
joined = "-".join(words)               # "PYTHON-PROGRAMMING"
print(joined.find("PROG"))             # 7`,
      },
      examTip:
        'Always write the character index table above the string when solving slicing numericals—it prevents off-by-one mistakes on exclusive `stop` indices.',
    },
    rubricPoints: [
      'Explain positive and negative indexing with diagram',
      'Explain `[start:stop:step]` slicing including reversal `[::-1]`',
      'State string immutability and show `split`, `join`, `find`, `strip`, `replace`',
    ],
  },
  {
    id: 'py-u2-q5',
    subjectId: 'python',
    unitNumber: 2,
    questionNumber: 5,
    topic: 'Pattern Printing & Character Classification Program',
    tag: 'Coding',
    examPrompt:
      'Write Python programs to (a) count vowels, consonants, digits, and whitespace in a string, and (b) print a centered star pyramid pattern of `n` rows using nested loops.',
    quizStem:
      'To print a centered star pyramid of `n` rows (1, 3, 5, ..., `2n - 1` stars on row `i` from `1` to `n`), how many leading spaces and stars are printed on row `i`?',
    options: [
      {
        id: 'A',
        text: '`n - i` leading spaces and `2 * i - 1` stars',
        explanation:
          'Correct. For `n = 4`: row 1 prints 3 spaces + 1 star, row 2 prints 2 spaces + 3 stars, row 3 prints 1 space + 5 stars, and row 4 prints 0 spaces + 7 stars.',
      },
      {
        id: 'B',
        text: '`i` leading spaces and `2 * i` stars',
        explanation:
          'Incorrect. Leading spaces must DECREASE as row `i` increases, and `2 * i` gives an even number of stars (2, 4, 6...) instead of a symmetric 1-star peak.',
      },
      {
        id: 'C',
        text: '`n - i` leading spaces and `i` stars',
        explanation:
          'Incorrect. Printing `i` stars without spaces between them produces a right-aligned triangle rather than a centered odd-width pyramid.',
      },
      {
        id: 'D',
        text: '`2 * i - 1` leading spaces and `n - i` stars',
        explanation:
          'Incorrect. This swaps the space and star formulas, printing an inverted misaligned shape.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Nested loops and string character-classification methods (`isalpha()`, `isdigit()`, `isspace()`, `lower()`) are staple university lab and exam coding questions.',
      keyPoints: [
        'Character Classification: Iterate `for ch in s:` and branch with `ch.lower() in "aeiou"`, `ch.isalpha()`, `ch.isdigit()`, and `ch.isspace()`.',
        'Avoid double-counting vowels as consonants by checking vowels first inside an `if-elif` chain (or inside `if ch.isalpha():`).',
        'Pyramid Pattern Formula: For row `i` in `range(1, n + 1)`, print `(n - i)` spaces followed by `(2 * i - 1)` asterisks.',
        'Python string repetition (`" " * (n - i) + "*" * (2 * i - 1)`) achieves the same output cleanly in a single loop, while nested `for` loops show traditional control flow.',
      ],
      codeBlock: {
        language: 'python',
        code: `# (a) Vowel, Consonant, Digit & Space Counter
def analyze_text(s):
    vowels = consonants = digits = spaces = 0
    for ch in s:
        if ch.isalpha():
            if ch.lower() in "aeiou":
                vowels += 1
            else:
                consonants += 1
        elif ch.isdigit():
            digits += 1
        elif ch.isspace():
            spaces += 1
    return vowels, consonants, digits, spaces

# (b) Centered Star Pyramid of n rows
n = 4
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))`,
      },
      examTip:
        'Show a sample input/output dry run next to your Python code (e.g., `n = 4` drawing the 4-row pyramid) to earn full marks on coding questions.',
    },
    rubricPoints: [
      'Correct vowel/consonant separation using `isalpha()` and `lower()`',
      'Accurate digit and whitespace counters',
      'Correct pyramid space `(n - i)` and star `(2 * i - 1)` logic',
    ],
  },

  // UNIT 3: Lists, Tuples, Dictionaries & Sets
  {
    id: 'py-u3-q1',
    subjectId: 'python',
    unitNumber: 3,
    questionNumber: 1,
    topic: 'Lists vs Tuples, Methods & List Comprehensions',
    tag: 'Coding',
    examPrompt:
      'Differentiate between Lists and Tuples in Python. Explain `append()` vs `extend()`, `pop()` vs `remove()`, and List Comprehensions with examples.',
    quizStem:
      'Given `a = [1, 2]` and `b = [1, 2]`, what are the values of `a` and `b` after executing `a.append([3, 4])` and `b.extend([3, 4])`?',
    options: [
      {
        id: 'A',
        text: '`a` is `[1, 2, [3, 4]]` and `b` is `[1, 2, 3, 4]`',
        explanation:
          'Correct. `append(x)` adds `x` as a single element (creating a nested list), whereas `extend(iterable)` unpacks every element of the iterable and appends them individually.',
      },
      {
        id: 'B',
        text: '`a` is `[1, 2, 3, 4]` and `b` is `[1, 2, [3, 4]]`',
        explanation:
          'Incorrect. This reverses the behavior of `append()` and `extend()`.',
      },
      {
        id: 'C',
        text: 'Both `a` and `b` become `[1, 2, 3, 4]`',
        explanation:
          'Incorrect. `append()` never flattens an iterable argument.',
      },
      {
        id: 'D',
        text: '`a.append([3, 4])` raises `TypeError` because lists cannot contain other lists.',
        explanation:
          'Incorrect. Python lists are heterogeneous and freely store nested lists, tuples, or dicts.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Lists are mutable, dynamic ordered sequences (`[...]`), whereas tuples are immutable ordered sequences (`(...)`) offering faster iteration, lower memory overhead, and dictionary-key hashability.',
      keyPoints: [
        '`append(obj)` adds one object at the end (`O(1)` amortized); `extend(iter)` appends each element from another iterable.',
        '`pop(index)` removes and returns the element at `index` (default last); `remove(val)` deletes the first occurrence of value `val` and returns `None` (raises `ValueError` if absent).',
        '`sort()` sorts a list in place and returns `None`; `sorted(iter)` returns a new sorted list leaving the original untouched.',
        'Single-element tuple trap: `(5)` is an `int`; a 1-element tuple requires a trailing comma `(5,)`.',
        'List Comprehension syntax: `[expression for item in iterable if condition]` — more concise and faster than manual `.append()` loops.',
      ],
      comparisonTable: {
        headers: ['Feature', 'List `[...]`', 'Tuple `(...)`'],
        rows: [
          ['Mutability', 'Mutable (in-place updates allowed)', 'Immutable (fixed after creation)'],
          ['Performance & Memory', 'Slightly larger & slower (over-allocated)', 'Compact and faster to iterate'],
          ['Dictionary Key', 'Unhashable (cannot be a key)', 'Hashable if all elements are immutable'],
          ['Built-in Methods', 'Many (`append, extend, pop, sort, remove`)', 'Only two (`count`, `index`)'],
        ],
      },
      codeBlock: {
        language: 'python',
        code: `# List Comprehension: squares of even numbers from 1 to 10
even_squares = [x ** 2 for x in range(1, 11) if x % 2 == 0]
print(even_squares)  # [4, 16, 36, 64, 100]`,
      },
      examTip:
        'Always mention the single-element tuple trailing comma `(10,)` and the `sort()` vs `sorted()` return value difference.',
    },
    rubricPoints: [
      'Tabular comparison of List vs. Tuple (mutability, memory, methods, hashability)',
      'Clear distinction between `append`/`extend` and `pop`/`remove`',
      'Correct List Comprehension with filter condition',
    ],
  },
  {
    id: 'py-u3-q2',
    subjectId: 'python',
    unitNumber: 3,
    questionNumber: 2,
    topic: 'Dictionaries & Word/Character Frequency Program',
    tag: 'Coding',
    examPrompt:
      'Explain Python dictionaries, key constraints, and key methods (`.get()`, `.keys()`, `.values()`, `.items()`, `.update()`). Write a Python program to count word frequencies in a sentence.',
    quizStem:
      'Why is `freq[word] = freq.get(word, 0) + 1` preferred over `freq[word] = freq[word] + 1` when counting frequencies in a dictionary?',
    options: [
      {
        id: 'A',
        text: '`freq[word]` raises a `KeyError` on the first encounter of a new word, whereas `.get(word, 0)` safely returns `0`.',
        explanation:
          'Correct. Direct indexing `freq[word]` fails with `KeyError` if `word` is not yet present; `.get(key, default)` supplies the fallback value `0` cleanly without an `if` branch.',
      },
      {
        id: 'B',
        text: '`.get()` sorts the dictionary alphabetically on every insertion.',
        explanation:
          'Incorrect. `.get()` is a read-only $O(1)$ hash lookup; it does not sort or modify the dictionary.',
      },
      {
        id: 'C',
        text: '`freq[word]` is $O(n)$ linear search while `.get()` is $O(1)$.',
        explanation:
          'Incorrect. Both `d[k]` and `d.get(k)` use the same $O(1)$ average-case hash table lookup.',
      },
      {
        id: 'D',
        text: '`.get()` allows mutable lists to be used as dictionary keys.',
        explanation:
          'Incorrect. All dictionary keys must still be immutable/hashable regardless of how they are accessed.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'A Python dictionary (`dict`) is a mutable hash-map storing `key: value` pairs with $O(1)$ average lookup, insertion, and deletion. Since Python 3.7+, dictionaries preserve insertion order.',
      keyPoints: [
        'Key Rules: Keys must be unique and immutable/hashable (`str`, `int`, `tuple` of immutables). Duplicate keys overwrite previous values. Values can be any type (mutable or immutable).',
        '`.get(key, default)`: Safe lookup returning `default` (or `None`) instead of raising `KeyError`.',
        'View Objects: `.keys()`, `.values()`, and `.items()` return dynamic views used for iteration (`for k, v in d.items():`).',
        '`.update(other_dict)` merges another dictionary in place; `.pop(key, default)` removes and returns the value.',
        'Dictionary Comprehension: `{k: k**2 for k in range(1, 6)}`.',
      ],
      codeBlock: {
        language: 'python',
        code: `# Word Frequency Counter
sentence = "python is simple and python is powerful"
freq = {}
for word in sentence.lower().split():
    freq[word] = freq.get(word, 0) + 1

for word, count in freq.items():
    print(f"{word}: {count}")`,
      },
      examTip:
        'Remember to normalize case (`sentence.lower()`) before splitting so `"Python"` and `"python"` are counted as the same word.',
    },
    rubricPoints: [
      'State dictionary key uniqueness and immutability requirements',
      'Explain `.get()`, `.items()`, `.keys()`, `.values()`, `.update()`',
      'Write clean frequency counter program using `.get(k, 0) + 1`',
    ],
  },
  {
    id: 'py-u3-q3',
    subjectId: 'python',
    unitNumber: 3,
    questionNumber: 3,
    topic: 'Sets & Set Operations',
    tag: 'Conceptual',
    examPrompt:
      'Explain Python Sets, how to create an empty set, and mathematical set operations (Union, Intersection, Difference, Symmetric Difference) with operators and methods.',
    quizStem:
      'Given `A = {1, 2, 3, 4}` and `B = {3, 4, 5, 6}`, what are the results of `A - B` and `A ^ B`?',
    options: [
      {
        id: 'A',
        text: '`{1, 2}` and `{1, 2, 5, 6}`',
        explanation:
          'Correct. Difference `A - B` contains elements in `A` not in `B` (`{1, 2}`), and symmetric difference `A ^ B` contains elements in either `A` or `B` but not both (`{1, 2, 5, 6}`).',
      },
      {
        id: 'B',
        text: '`{5, 6}` and `{3, 4}`',
        explanation:
          'Incorrect. `{5, 6}` is `B - A`, and `{3, 4}` is the intersection `A & B`.',
      },
      {
        id: 'C',
        text: '`{1, 2}` and `{3, 4}`',
        explanation:
          'Incorrect. `^` is symmetric difference (`(A | B) - (A & B)`), not intersection (`&`).',
      },
      {
        id: 'D',
        text: '`{1, 2, 5, 6}` and `{1, 2, 3, 4, 5, 6}`',
        explanation:
          'Incorrect. `{1, 2, 3, 4, 5, 6}` is the union `A | B`, not `A ^ B`.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'A `set` is an unordered, mutable collection of unique hashable elements backed by a hash table, offering $O(1)$ membership testing (`x in s`) and direct mathematical set algebra.',
      keyPoints: [
        'Empty Set Trap: `{}` creates an empty `dict`; you MUST write `set()` to create an empty set.',
        'Uniqueness & No Indexing: Duplicate elements are automatically discarded; sets cannot be indexed (`s[0]` raises `TypeError`).',
        'Core Operations: Union `A | B` (`A.union(B)`), Intersection `A & B` (`A.intersection(B)`), Difference `A - B` (`A.difference(B)`), Symmetric Difference `A ^ B` (`A.symmetric_difference(B)`).',
        'Modification: `s.add(x)`, `s.remove(x)` (raises `KeyError` if missing), `s.discard(x)` (silent if missing). `frozenset` is the immutable variant.',
      ],
      codeBlock: {
        language: 'python',
        code: `A = {1, 2, 3, 4}
B = {3, 4, 5, 6}
print("Union:", A | B)                 # {1, 2, 3, 4, 5, 6}
print("Intersection:", A & B)          # {3, 4}
print("Difference (A-B):", A - B)      # {1, 2}
print("Sym Diff (A^B):", A ^ B)        # {1, 2, 5, 6}

# Remove duplicates from a list
unique_vals = list(set([10, 20, 10, 30, 20]))`,
      },
      examTip:
        'Explicitly point out the `{}` vs `set()` distinction and `remove()` vs `discard()`—both appear frequently in short-answer viva and exam questions.',
    },
    rubricPoints: [
      'State `set()` for empty set and unordered/unique/hashable properties',
      'Show all four operations (`|`, `&`, `-`, `^`) with outputs',
      'Mention practical use such as deduplicating a list or fast membership check',
    ],
  },
  {
    id: 'py-u3-q4',
    subjectId: 'python',
    unitNumber: 3,
    questionNumber: 4,
    topic: 'Aliasing, Shallow Copy & Deep Copy',
    tag: 'Conceptual',
    examPrompt:
      'Differentiate between Aliasing (`b = a`), Shallow Copy (`copy.copy()`), and Deep Copy (`copy.deepcopy()`) in Python using nested lists.',
    quizStem:
      'Given `a = [[1, 2], [3, 4]]` and `b = copy.copy(a)` (shallow copy), what happens to `a` when we execute `b[0][0] = 99` and then `b.append([5, 6])`?',
    options: [
      {
        id: 'A',
        text: '`a` becomes `[[99, 2], [3, 4]]` (the inner list change affects `a`, but the top-level `append` does not).',
        explanation:
          'Correct. A shallow copy creates a new outer list container (so `b.append(...)` does not affect `a`), but copies references to the nested inner lists (so mutating `b[0][0]` also mutates `a[0][0]`).',
      },
      {
        id: 'B',
        text: '`a` remains completely unchanged as `[[1, 2], [3, 4]]`.',
        explanation:
          'Incorrect. Complete isolation of nested mutable objects happens only with `copy.deepcopy(a)`, not `copy.copy(a)`.',
      },
      {
        id: 'C',
        text: '`a` becomes `[[99, 2], [3, 4], [5, 6]]` (both changes affect `a`).',
        explanation:
          'Incorrect. That behavior describes aliasing (`b = a`), where `a` and `b` point to the exact same outer list.',
      },
      {
        id: 'D',
        text: '`a` becomes `[[1, 2], [3, 4], [5, 6]]` (only the append affects `a`).',
        explanation:
          'Incorrect. Shallow copying separates the outer list and shares the inner lists—the opposite of this choice.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Assigning `b = a` only creates an alias to the same object. Copying compound structures requires choosing between a shallow copy (new outer container, shared inner references) and a deep copy (recursive full clone).',
      keyPoints: [
        'Aliasing (`b = a`): No copy is made; `id(a) == id(b)`. Any mutation via `b` immediately changes `a`.',
        'Shallow Copy (`a.copy()`, `a[:]`, `list(a)`, `copy.copy(a)`): Allocates a new outer object (`id(a) != id(b)`), but nested mutable objects remain shared (`id(a[0]) == id(b[0])`).',
        'Deep Copy (`copy.deepcopy(a)`): Recursively clones both the outer container AND all nested objects (`id(a[0]) != id(b[0])`), giving complete independence.',
      ],
      codeBlock: {
        language: 'python',
        code: `import copy

orig = [[1, 2], [3, 4]]
shallow = copy.copy(orig)
deep = copy.deepcopy(orig)

shallow[0][0] = 99     # Mutates orig[0][0] too!
deep[1][0] = 77        # Does NOT affect orig

print("Original:", orig)     # [[99, 2], [3, 4]]
print("Shallow:", shallow)   # [[99, 2], [3, 4]]
print("Deep:", deep)         # [[1, 2], [77, 4]]`,
      },
      examTip:
        'Sketch a pointer-box memory diagram showing outer boxes and inner list boxes—visual proof of shared vs. cloned inner references guarantees full credit.',
    },
    rubricPoints: [
      'Contrast Aliasing vs Shallow Copy vs Deep Copy',
      'Show `import copy` with `copy.copy()` and `copy.deepcopy()`',
      'Trace nested list mutation accurately',
    ],
  },
  {
    id: 'py-u3-q5',
    subjectId: 'python',
    unitNumber: 3,
    questionNumber: 5,
    topic: 'Searching & Sorting in Python (Binary Search & Selection/Bubble Sort)',
    tag: 'Coding',
    examPrompt:
      'Write Python functions to implement Binary Search and Bubble/Selection Sort on a list, and explain tuple unpacking for swapping elements.',
    quizStem:
      'What precondition must hold for Binary Search to work correctly on a Python list `arr`, and what is its worst-case time complexity?',
    options: [
      {
        id: 'A',
        text: '`arr` must be sorted; worst-case complexity is $O(\\log n)$.',
        explanation:
          'Correct. Binary Search eliminates half the remaining search interval at each comparison, requiring sorted order and running in $O(\\log_2 n)$ time.',
      },
      {
        id: 'B',
        text: '`arr` may be unsorted; worst-case complexity is $O(\\log n)$.',
        explanation:
          'Incorrect. On an unsorted list, comparing the midpoint cannot tell which half contains the target.',
      },
      {
        id: 'C',
        text: '`arr` must be sorted; worst-case complexity is $O(n^2)$.',
        explanation:
          'Incorrect. $O(n^2)$ is the worst-case time of Bubble/Selection/Insertion Sort, not Binary Search.',
      },
      {
        id: 'D',
        text: '`arr` must contain only strings; worst-case complexity is $O(1)$.',
        explanation:
          'Incorrect. Binary Search works on any mutually comparable sorted elements (ints, floats, strings) in $O(\\log n)$, not $O(1)$.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Python simplifies classic searching and sorting algorithms with clean integer floor division (`//`), negative slicing, and simultaneous tuple-unpacking swaps (`arr[j], arr[j+1] = arr[j+1], arr[j]`).',
      keyPoints: [
        'Binary Search: Maintains `low = 0` and `high = len(arr) - 1`, checks `mid = (low + high) // 2`, halves the search range each iteration -> $O(\\log n)$ time, $O(1)$ iterative space.',
        'Selection Sort: Repeatedly finds the minimum index in the unsorted suffix and swaps it into position `i` using tuple unpacking (`O(n^2)` comparisons, at most `n-1` swaps).',
        'Bubble Sort with early exit: Uses a `swapped` flag to terminate in $O(n)$ if the list is already sorted.',
        'Tuple Unpacking Swap: `a, b = b, a` evaluates the right-hand side as a tuple `(b, a)` first, eliminating the need for a `temp` variable.',
      ],
      codeBlock: {
        language: 'python',
        code: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      },
      examTip:
        'Always mention `mid = (low + high) // 2` (floor division, not `/`) so `mid` remains an integer list index.',
    },
    rubricPoints: [
      'Correct Binary Search with `low <= high` and `// 2`',
      'Correct Selection or Bubble Sort using Pythonic tuple swap',
      'State time complexities ($O(\\log n)$ and $O(n^2)$)',
    ],
  },

  // UNIT 4: File Handling, Exceptions, Modules & Regular Expressions
  {
    id: 'py-u4-q1',
    subjectId: 'python',
    unitNumber: 4,
    questionNumber: 1,
    topic: 'File Handling Modes & Context Managers',
    tag: 'Coding',
    examPrompt:
      'Explain Python file opening modes (`r`, `w`, `a`, `r+`, `rb`, `wb`), reading/writing methods (`read`, `readline`, `readlines`, `write`, `writelines`), and the `with open(...)` context manager.',
    quizStem:
      'What happens if you open an EXISTING non-empty file using `open("notes.txt", "w")` versus `open("notes.txt", "a")`?',
    options: [
      {
        id: 'A',
        text: '`"w"` truncates (erases) all existing content immediately; `"a"` preserves existing content and appends new writes at the end.',
        explanation:
          'Correct. Write mode `"w"` overwrites an existing file from byte 0 (or creates it if absent), whereas append mode `"a"` keeps existing data intact and moves the pointer to EOF.',
      },
      {
        id: 'B',
        text: '`"w"` raises `FileExistsError`; `"a"` overwrites the first line.',
        explanation:
          'Incorrect. Exclusive creation mode `"x"` raises `FileExistsError` if the file exists—`"w"` truncates silently, and `"a"` writes at the end.',
      },
      {
        id: 'C',
        text: 'Both `"w"` and `"a"` append to the end of the file.',
        explanation:
          'Incorrect. Only `"a"` appends; `"w"` truncates the file to zero length upon opening.',
      },
      {
        id: 'D',
        text: '`"w"` opens the file in read-only mode unless `"+"` is added.',
        explanation:
          'Incorrect. `"w"` is write-only; adding `"+"` (`"w+"`) enables both writing and reading (still truncating first).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Python file I/O uses the built-in `open(filename, mode)` function returning a file object. Using the `with` context manager guarantees automatic file closing even if an exception occurs.',
      keyPoints: [
        'Text Modes: `"r"` (read, error if missing), `"w"` (write, truncates or creates), `"a"` (append at EOF or creates), `"r+"` (read & write without truncating), `"x"` (exclusive create). Add `"b"` (`"rb"`, `"wb"`) for binary files.',
        'Read Methods: `f.read(n)` reads entire file or `n` chars; `f.readline()` reads one line including `\\n`; `f.readlines()` returns a `list` of all lines.',
        'Write Methods: `f.write(str)` writes a single string (no automatic newline); `f.writelines(list_of_strs)` writes an iterable of strings.',
        '`with open(...) as f:`: Invokes `__enter__()` and `__exit__()`, automatically flushing buffers and calling `f.close()` when the block finishes.',
      ],
      codeBlock: {
        language: 'python',
        code: `# Write then read safely using context manager
with open("exam.txt", "w", encoding="utf-8") as f:
    f.write("BCS301 Data Structure\\n")
    f.write("BCS302 COA\\n")

with open("exam.txt", "r", encoding="utf-8") as f:
    for line_no, line in enumerate(f, start=1):
        print(f"{line_no}: {line.strip()}")`,
      },
      examTip:
        'Contrast `read()`, `readline()`, and `readlines()` by stating their exact return types (`str`, `str`, and `list[str]`).',
    },
    rubricPoints: [
      'List and explain `r`, `w`, `a`, `r+`, `rb`, `wb` modes',
      'Distinguish `read()`, `readline()`, and `readlines()`',
      'Explain why `with open(...) as f:` is safer than manual `close()`',
    ],
  },
  {
    id: 'py-u4-q2',
    subjectId: 'python',
    unitNumber: 4,
    questionNumber: 2,
    topic: 'File Pointer (`seek`, `tell`) & File Counting Program',
    tag: 'Coding',
    examPrompt:
      'Explain `tell()` and `seek(offset, whence)` methods for random file access. Write a Python program to count the number of lines, words, and characters in a text file.',
    quizStem:
      'In a file opened in binary mode `"rb"`, what does `f.seek(-10, 2)` followed by `f.tell()` accomplish?',
    options: [
      {
        id: 'A',
        text: 'Moves the file pointer 10 bytes backward from the end of the file, and `tell()` returns its new byte offset from the start.',
        explanation:
          'Correct. `whence = 2` means relative to EOF (`0` = start, `1` = current, `2` = end). Negative offset `-10` steps 10 bytes back from EOF, and `tell()` reports the current absolute byte offset.',
      },
      {
        id: 'B',
        text: 'Deletes the last 10 bytes of the file and returns the number of lines remaining.',
        explanation:
          'Incorrect. `seek()` only repositions the read/write cursor; it never deletes file data, and `tell()` returns byte position, not line count.',
      },
      {
        id: 'C',
        text: 'Moves the file pointer to line 10 from the start of the file.',
        explanation:
          'Incorrect. `seek()` operates in byte offsets, not line numbers, and `whence = 2` is EOF, not start.',
      },
      {
        id: 'D',
        text: 'Always raises `ValueError` because negative offsets are forbidden in every mode.',
        explanation:
          'Incorrect. Negative offsets with `whence = 1` or `2` are specifically supported in binary mode (`"rb"`), though disallowed in text mode in Python 3.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Python supports random file positioning via `tell()` (query current byte cursor) and `seek(offset, whence)` (move cursor). Text processing programs commonly combine iteration with `.split()` to compute file metrics.',
      keyPoints: [
        '`f.tell()`: Returns an integer giving the current byte position of the file pointer relative to the beginning of the file.',
        '`f.seek(offset, whence=0)`: Moves cursor by `offset` bytes relative to `whence`: `0` = beginning of file (`os.SEEK_SET`), `1` = current position (`os.SEEK_CUR`), `2` = end of file (`os.SEEK_END`).',
        'Python 3 Text-Mode Restriction: Non-zero offsets with `whence=1` or `2` require binary mode (`"rb"`); in text mode only `seek(0, 0)`, `seek(0, 2)`, or positions returned by `tell()` are valid.',
        'Line/Word/Char Counting: Iterating line-by-line streams large files in $O(1)$ memory instead of loading the whole file at once.',
      ],
      codeBlock: {
        language: 'python',
        code: `def file_stats(path):
    lines = words = chars = 0
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            lines += 1
            words += len(line.split())
            chars += len(line)
        print("End byte offset:", f.tell())
        f.seek(0)  # Reset pointer to beginning
    return lines, words, chars`,
      },
      examTip:
        'State all three `whence` values (`0` start, `1` current, `2` end) clearly and note the binary-mode requirement for relative backward seeks.',
    },
    rubricPoints: [
      'Define `tell()` and `seek(offset, whence)` with all three `whence` values',
      'Complete line, word, and character counting function using `with open`',
      'Mention `f.seek(0)` to rewind a file pointer',
    ],
  },
  {
    id: 'py-u4-q3',
    subjectId: 'python',
    unitNumber: 4,
    questionNumber: 3,
    topic: 'Exception Handling (`try-except-else-finally` & `raise`)',
    tag: 'Coding',
    examPrompt:
      'Explain exception handling in Python (`try`, `except`, `else`, `finally`, `raise`, and custom exceptions). Show how multiple exceptions are handled cleanly.',
    quizStem:
      'In a `try / except / else / finally` construct, which statement about `else` and `finally` is TRUE?',
    options: [
      {
        id: 'A',
        text: '`else` runs only if NO exception occurred in `try`; `finally` ALWAYS runs whether an exception occurred or not.',
        explanation:
          'Correct. `else` isolates success-path code so it is not accidentally caught by the `except` block, while `finally` executes unconditionally for cleanup (closing files/connections).',
      },
      {
        id: 'B',
        text: '`finally` runs only when an exception is caught by `except`.',
        explanation:
          'Incorrect. `finally` executes in all cases—even if no exception occurred, if an uncaught exception propagates, or if `try` executes a `return`.',
      },
      {
        id: 'C',
        text: '`else` runs when an exception occurs and none of the `except` blocks match.',
        explanation:
          'Incorrect. Unmatched exceptions propagate upward immediately and skip `else` (only `finally` still runs).',
      },
      {
        id: 'D',
        text: 'You cannot use `else` and `finally` in the same `try` statement.',
        explanation:
          'Incorrect. All four clauses (`try`, `except`, `else`, `finally`) work together in that exact order.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Exceptions are runtime errors (such as `ZeroDivisionError`, `ValueError`, `FileNotFoundError`, `IndexError`) that disrupt normal execution. Python’s `try-except-else-finally` mechanism catches errors gracefully and ensures deterministic resource cleanup.',
      keyPoints: [
        '`try`: Wraps risky statements that may raise an exception.',
        '`except SomeError as e:`: Catches specific exception types (can list multiple `except` blocks or a tuple `except (ValueError, TypeError) as e:`). Specific exceptions must precede generic `except Exception:`.',
        '`else`: Executes ONLY if the `try` block succeeded without raising any exception.',
        '`finally`: Executes ALWAYS (success, handled error, or unhandled error)—ideal for releasing locks, sockets, or file handles.',
        '`raise` & Custom Exceptions: Trigger errors explicitly (`raise ValueError("Negative age")`) or define domain exceptions by subclassing `Exception`.',
      ],
      codeBlock: {
        language: 'python',
        code: `class InvalidMarksError(Exception):
    pass

def divide_marks(total, count):
    try:
        if total < 0:
            raise InvalidMarksError("Marks cannot be negative")
        avg = total / count
    except ZeroDivisionError:
        print("Error: Subject count cannot be zero.")
    except InvalidMarksError as err:
        print("Custom Error:", err)
    else:
        print(f"Average = {avg:.2f}")
    finally:
        print("Calculation attempt completed.")`,
      },
      examTip:
        'Show both built-in exceptions (`ZeroDivisionError`, `ValueError`) and a 2-line custom `class MyError(Exception): pass` subclass to cover every possible sub-question.',
    },
    rubricPoints: [
      'Roles of `try`, `except`, `else`, and `finally`',
      'Difference between syntax errors and runtime exceptions',
      'Example using `raise` and a custom `Exception` subclass',
    ],
  },
  {
    id: 'py-u4-q4',
    subjectId: 'python',
    unitNumber: 4,
    questionNumber: 4,
    topic: 'Modules, Packages & `__name__ == "__main__"`',
    tag: 'Conceptual',
    examPrompt:
      'Explain Python modules and packages, different forms of the `import` statement, the role of `__init__.py`, and the significance of `if __name__ == "__main__":`.',
    quizStem:
      'Suppose `math_utils.py` contains `if __name__ == "__main__": run_tests()`. What happens when another script executes `import math_utils`?',
    options: [
      {
        id: 'A',
        text: '`__name__` inside `math_utils` is `"math_utils"`, so `run_tests()` is NOT executed on import.',
        explanation:
          'Correct. When imported, a module’s `__name__` equals its module name (`"math_utils"`), keeping test/CLI code from running unintentionally. `__name__` is `"__main__"` only when executed directly.',
      },
      {
        id: 'B',
        text: '`__name__` inside `math_utils` is `"__main__"`, so `run_tests()` runs automatically on every import.',
        explanation:
          'Incorrect. `"__main__"` is assigned only to the top-level entry script invoked by the interpreter.',
      },
      {
        id: 'C',
        text: 'Python raises `ImportError` because `__main__` blocks are illegal inside imported modules.',
        explanation:
          'Incorrect. This idiom is the standard Python best practice specifically designed to make files dual-purpose (runnable script + reusable module).',
      },
      {
        id: 'D',
        text: 'None of the functions in `math_utils.py` become available to the importer.',
        explanation:
          'Incorrect. All top-level `def` and `class` definitions outside the `if __name__ == "__main__":` guard are imported normally.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'A module is a single `.py` file containing reusable functions, classes, and variables; a package is a directory grouping related modules (typically with an `__init__.py` file) to structure large Python codebases cleanly.',
      keyPoints: [
        'Import Forms: `import math`, `import numpy as np` (aliasing), `from math import sqrt, pi` (selective), `from math import *` (wildcard—discouraged due to namespace pollution).',
        'Module Search Path (`sys.path`): Current directory -> `PYTHONPATH` env var -> Standard library directories -> `site-packages`.',
        'Packages & `__init__.py`: A package directory organizes submodules hierarchically (e.g., `college.exam.grades`). `__init__.py` marks a regular package and executes initialization code or defines `__all__`.',
        '`if __name__ == "__main__":`: Distinguishes direct execution (`python tool.py` -> `__name__ == "__main__"`) from being imported (`import tool` -> `__name__ == "tool"`).',
      ],
      codeBlock: {
        language: 'python',
        code: `# file: stats_mod.py
def mean(vals):
    return sum(vals) / len(vals)

if __name__ == "__main__":
    # Runs only when executed directly: python stats_mod.py
    print("Self-test:", mean([10, 20, 30]))`,
      },
      examTip:
        'Draw a small folder tree showing a package (`mypkg/__init__.py`, `mypkg/calc.py`, `mypkg/io_utils.py`) alongside `from mypkg.calc import add`.',
    },
    rubricPoints: [
      'Differentiate module (`.py` file) vs. package (directory with `__init__.py`)',
      'List all `import` syntaxes and why `import *` is discouraged',
      'Explain `if __name__ == "__main__":` clearly',
    ],
  },
  {
    id: 'py-u4-q5',
    subjectId: 'python',
    unitNumber: 4,
    questionNumber: 5,
    topic: 'Regular Expressions (`re` Module)',
    tag: 'Coding',
    examPrompt:
      'Explain Python Regular Expressions (`re.match`, `re.search`, `re.findall`, `re.sub`) and key metacharacters (`\\d`, `\\w`, `+`, `*`, `?`, `^`, `$`). Write a program to validate an email address or extract 10-digit phone numbers.',
    quizStem:
      'What is the key difference between `re.match(pattern, text)` and `re.search(pattern, text)` in Python?',
    options: [
      {
        id: 'A',
        text: '`re.match()` checks for a match ONLY at the beginning of `text`, whereas `re.search()` scans the entire string for the first match.',
        explanation:
          'Correct. `re.match(r"\\d+", "Code 302")` returns `None` because index 0 is `"C"`, whereas `re.search(r"\\d+", "Code 302")` matches `"302"`.',
      },
      {
        id: 'B',
        text: '`re.match()` returns a list of all matches, whereas `re.search()` returns a boolean.',
        explanation:
          'Incorrect. `re.findall()` returns a list of all matches; both `re.match()` and `re.search()` return a `Match` object or `None`.',
      },
      {
        id: 'C',
        text: '`re.search()` only matches at the end of a string.',
        explanation:
          'Incorrect. `re.search()` scans from start to end and stops at the first occurrence anywhere in the string.',
      },
      {
        id: 'D',
        text: '`re.match()` is case-insensitive by default while `re.search()` is case-sensitive.',
        explanation:
          'Incorrect. Both are case-sensitive unless `re.IGNORECASE` (`re.I`) is passed.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'The `re` module provides pattern-matching and text-extraction tools using regular expressions. Raw strings (`r"..."`) are used so backslashes like `\\d` are passed directly to the regex engine.',
      keyPoints: [
        'Core Functions: `re.match()` (anchored at start), `re.search()` (first match anywhere), `re.findall()` (list of all non-overlapping matches), `re.sub(pat, repl, s)` (find-and-replace), `re.split(pat, s)`.',
        'Character Classes: `\\d` (digit `[0-9]`), `\\w` (word char `[a-zA-Z0-9_]`), `\\s` (whitespace), `.` (any char except newline). Uppercase `\\D, \\W, \\S` negate them.',
        'Quantifiers & Anchors: `*` (0 or more), `+` (1 or more), `?` (0 or 1), `{m,n}` (between m and n times), `^` (start of string), `$` (end of string).',
      ],
      codeBlock: {
        language: 'python',
        code: `import re

# Validate Email Address
email_pat = r"^[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}$"
print(bool(re.match(email_pat, "student.cse@aktu.ac.in")))  # True

# Extract all 10-digit phone numbers
msg = "Call 9876543210 or office 9123456789 today."
phones = re.findall(r"\\b\\d{10}\\b", msg)
print(phones)  # ['9876543210', '9123456789']`,
      },
      examTip:
        'Always prefix regex patterns with `r"..."` (raw string) and anchor validation patterns with `^` and `$` so trailing invalid characters cannot sneak through.',
    },
    rubricPoints: [
      'Distinguish `re.match`, `re.search`, `re.findall`, and `re.sub`',
      'List common metacharacters (`\\d`, `\\w`, `+`, `*`, `^`, `$`, `{n}`)',
      'Working email or phone validation/extraction code using raw strings',
    ],
  },
  {
    id: 'py-u4-q6',
    subjectId: 'python',
    unitNumber: 4,
    questionNumber: 6,
    topic: 'Command-Line Arguments (`sys.argv`) & CSV/JSON Files',
    tag: 'Coding',
    examPrompt:
      'Explain command-line arguments using `sys.argv` and demonstrate reading/writing structured data using Python’s `csv` and `json` modules.',
    quizStem:
      'When running `python calc.py 12 8` from the terminal, what does `sys.argv` contain?',
    options: [
      {
        id: 'A',
        text: '`["calc.py", "12", "8"]` — a list of strings with the script name at index `0`.',
        explanation:
          'Correct. `sys.argv` is always a `list` of strings where `sys.argv[0]` is the script filename and subsequent entries are the command-line arguments (which must be cast with `int()`/`float()` for arithmetic).',
      },
      {
        id: 'B',
        text: '`[12, 8]` — automatically converted integers excluding the filename.',
        explanation:
          'Incorrect. `sys.argv` never auto-converts strings to integers and always places the script name at index `0`.',
      },
      {
        id: 'C',
        text: '`("python", "calc.py", 12, 8)` — a tuple starting with `"python"`.',
        explanation:
          'Incorrect. The interpreter executable `"python"` is not included in `sys.argv`, and `sys.argv` is a `list` of strings, not a tuple.',
      },
      {
        id: 'D',
        text: '`{"arg1": "12", "arg2": "8"}` — a dictionary of arguments.',
        explanation:
          'Incorrect. `sys.argv` is an indexable list, not a dictionary.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Python processes CLI arguments via `sys.argv` (a list of strings) and handles structured tabular/nested interchange files cleanly through the built-in `csv` and `json` standard library modules.',
      keyPoints: [
        '`sys.argv`: `sys.argv[0]` is the script name; `sys.argv[1:]` holds all passed CLI arguments as strings (`len(sys.argv)` gives total count).',
        '`csv` Module: `csv.reader(f)` reads each row as a list of strings; `csv.writer(f).writerows(...)` writes tabular rows. Always open CSV files with `newline=""` to avoid blank rows on Windows.',
        '`json` Module: `json.dump(obj, file)` / `json.load(file)` serialize/deserialize with file handles; `json.dumps(obj)` / `json.loads(str)` operate on JSON strings.',
      ],
      codeBlock: {
        language: 'python',
        code: `import sys, csv, json

# Command-line addition: python add.py 12 8
if len(sys.argv) == 3:
    print("Sum:", int(sys.argv[1]) + int(sys.argv[2]))

# CSV Write
with open("marks.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["Name", "Score"])
    writer.writerow(["Riya", 94])

# JSON Save & Load
record = {"name": "Riya", "subjects": ["DS", "COA"]}
with open("student.json", "w") as f:
    json.dump(record, f, indent=2)`,
      },
      examTip:
        'Remember the mnemonic for JSON functions: the `s` in `dumps`/`loads` stands for **string**, whereas `dump`/`load` work directly on **files**.',
    },
    rubricPoints: [
      'Explain `sys.argv[0]` and string casting of CLI arguments',
      'Show `csv.reader`/`csv.writer` with `newline=""`',
      'Distinguish `json.dump`/`load` vs `json.dumps`/`loads`',
    ],
  },

  // UNIT 5: NumPy, Pandas, Matplotlib, Tkinter & OOP
  {
    id: 'py-u5-q1',
    subjectId: 'python',
    unitNumber: 5,
    questionNumber: 1,
    topic: 'NumPy `ndarray`, Vectorization & Matrix Operations',
    tag: 'Coding',
    examPrompt:
      'Explain NumPy and why `ndarray` is faster than Python lists. Demonstrate array creation (`array`, `zeros`, `ones`, `arange`, `linspace`), reshaping, slicing, and matrix multiplication.',
    quizStem:
      'Why are arithmetic operations on a NumPy `ndarray` dramatically faster and more memory-efficient than loops over a standard Python `list`?',
    options: [
      {
        id: 'A',
        text: '`ndarray` stores homogeneous fixed-size C types in contiguous memory and runs vectorized operations in compiled C loops without per-element Python type checking.',
        explanation:
          'Correct. Contiguous homogeneous buffers maximize CPU cache locality and allow SIMD/C-level vectorized execution, whereas Python lists store pointers to boxed heterogeneous Python objects.',
      },
      {
        id: 'B',
        text: 'NumPy disables floating-point precision and rounds every number to 8-bit integers.',
        explanation:
          'Incorrect. NumPy defaults to full 64-bit `float64`/`int64` precision unless you explicitly choose a smaller `dtype`.',
      },
      {
        id: 'C',
        text: 'NumPy runs only on GPUs and cannot execute on a CPU.',
        explanation:
          'Incorrect. Standard NumPy executes on CPUs via optimized C/BLAS routines.',
      },
      {
        id: 'D',
        text: '`ndarray` cannot hold more than 1 dimension, eliminating nested loops.',
        explanation:
          'Incorrect. `ndarray` stands for N-dimensional array—it supports 1D vectors, 2D matrices, and arbitrary N-D tensors.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'NumPy (Numerical Python) provides the `ndarray` homogeneous multi-dimensional array object along with vectorized mathematical, linear algebra, and statistical routines executed in compiled C.',
      keyPoints: [
        'Creation Functions: `np.array([[1,2],[3,4]])`, `np.zeros((2,3))`, `np.ones((3,3))`, `np.arange(0, 10, 2)` (step-based), `np.linspace(0, 1, 5)` (count-based evenly spaced points).',
        'Key Attributes: `arr.ndim` (dimensions), `arr.shape` (rows, cols), `arr.size` (total elements), `arr.dtype` (element type).',
        'Element-wise vs. Matrix Multiplication: `A * B` performs element-wise Hadamard multiplication; `A @ B` or `np.dot(A, B)` performs true matrix multiplication.',
        'Reshaping & Aggregations: `arr.reshape(2, 3)`, `arr.T` (transpose), `np.mean(arr, axis=0)`, `np.std(arr)`, `np.sum(arr)`.',
      ],
      codeBlock: {
        language: 'python',
        code: `import numpy as np

A = np.arange(1, 7).reshape(2, 3)   # [[1, 2, 3], [4, 5, 6]]
B = np.ones((3, 2), dtype=int)
C = A @ B                           # Matrix product (2x2): [[6, 6], [15, 15]]
print("Shape:", C.shape, "Mean:", np.mean(A))`,
      },
      examTip:
        'Clearly distinguish `A * B` (element-wise) from `A @ B` / `np.dot(A, B)` (matrix product) and `np.arange` (step size) from `np.linspace` (number of points).',
    },
    rubricPoints: [
      'Explain contiguous homogeneous memory and vectorization vs Python lists',
      'Show `arange`, `linspace`, `zeros`, `reshape`, and `shape`/`dtype`',
      'Distinguish element-wise `*` from matrix multiplication `@` / `np.dot()`',
    ],
  },
  {
    id: 'py-u5-q2',
    subjectId: 'python',
    unitNumber: 5,
    questionNumber: 2,
    topic: 'Pandas `Series`, `DataFrame`, `loc` vs `iloc` & Cleaning',
    tag: 'Coding',
    examPrompt:
      'Explain Pandas `Series` and `DataFrame`. Differentiate between `loc` and `iloc` indexing, and demonstrate CSV loading, missing-value handling (`dropna`/`fillna`), and `groupby()`.',
    quizStem:
      'Given a Pandas DataFrame `df` with default integer index `0..4`, what is the difference between `df.loc[1:3]` and `df.iloc[1:3]`?',
    options: [
      {
        id: 'A',
        text: '`df.loc[1:3]` is label-based and INCLUSIVE of index `3` (returns 3 rows: 1, 2, 3); `df.iloc[1:3]` is integer-position-based and EXCLUSIVE of `3` (returns 2 rows: 1, 2).',
        explanation:
          'Correct. `loc` uses explicit index labels with inclusive slicing endpoints, whereas `iloc` follows standard Python zero-based positional slicing where the stop index is exclusive.',
      },
      {
        id: 'B',
        text: '`df.loc` works only on columns while `df.iloc` works only on rows.',
        explanation:
          'Incorrect. Both accept `[row_selector, col_selector]` to index rows and columns simultaneously.',
      },
      {
        id: 'C',
        text: '`df.iloc[1:3]` includes row 3, while `df.loc[1:3]` excludes row 3.',
        explanation:
          'Incorrect. This reverses the exact inclusivity rule between `loc` and `iloc`.',
      },
      {
        id: 'D',
        text: 'They always return the exact same rows.',
        explanation:
          'Incorrect. Even on a `0..4` index they differ in stop inclusivity, and on string indices `iloc` still uses integers while `loc` uses string labels.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Pandas builds on NumPy to provide labeled tabular data structures (`Series` for 1D and `DataFrame` for 2D) with rich CSV/Excel I/O, missing-data handling, filtering, and SQL-like `groupby` aggregations.',
      keyPoints: [
        '`Series` vs `DataFrame`: A `Series` is a 1D labeled array (single column); a `DataFrame` is a 2D labeled table of potentially different column dtypes.',
        'Inspection Methods: `pd.read_csv("file.csv")`, `df.head(5)`, `df.tail()`, `df.info()` (schema & non-null counts), `df.describe()` (count, mean, std, quartiles).',
        '`loc` vs `iloc`: `loc[row_label, col_name]` selects by labels (inclusive slices); `iloc[row_pos, col_pos]` selects by 0-based integer position (exclusive end).',
        'Cleaning & Grouping: `df.isna().sum()`, `df.dropna()` (remove rows with NaN), `df.fillna(df["Marks"].mean())` (impute), and `df.groupby("Branch")["Marks"].mean()`.',
      ],
      codeBlock: {
        language: 'python',
        code: `import pandas as pd

data = {"Name": ["Asha", "Ravi", "Neha"], "Branch": ["CSE", "ECE", "CSE"], "Marks": [88, None, 92]}
df = pd.DataFrame(data)
df["Marks"] = df["Marks"].fillna(df["Marks"].mean())

print(df.groupby("Branch")["Marks"].mean())
print(df.loc[0:1, ["Name", "Marks"]])`,
      },
      examTip:
        'Include a mini 2-row comparison of `loc` (label, inclusive) vs `iloc` (position, exclusive)—it is one of the highest-frequency Unit 5 questions.',
    },
    rubricPoints: [
      'Differentiate `Series` (1D) vs `DataFrame` (2D)',
      'Explain `loc` vs `iloc` with inclusivity distinction',
      'Show `read_csv`, `describe`, `fillna`/`dropna`, and `groupby`',
    ],
  },
  {
    id: 'py-u5-q3',
    subjectId: 'python',
    unitNumber: 5,
    questionNumber: 3,
    topic: 'Data Visualization with Matplotlib (`pyplot`)',
    tag: 'Coding',
    examPrompt:
      'Explain Matplotlib’s `pyplot` interface and write Python code to create labeled Line, Bar, Scatter, Histogram, and Subplots charts.',
    quizStem:
      'Which Matplotlib `pyplot` function is best suited for visualizing the frequency distribution of a continuous numerical variable (such as exam scores of 200 students) grouped into bins?',
    options: [
      {
        id: 'A',
        text: '`plt.hist(scores, bins=10)`',
        explanation:
          'Correct. A histogram partitions continuous numeric data into contiguous bins and plots the frequency count in each interval.',
      },
      {
        id: 'B',
        text: '`plt.pie(scores)`',
        explanation:
          'Incorrect. Pie charts show proportional shares of a small number of discrete categories, not continuous 200-student distributions.',
      },
      {
        id: 'C',
        text: '`plt.bar(x, y)` with 200 unordered student IDs',
        explanation:
          'Incorrect. Bar charts compare discrete categories rather than automatically binning continuous distributions.',
      },
      {
        id: 'D',
        text: '`plt.xlabel()`',
        explanation:
          'Incorrect. `plt.xlabel()` only sets the X-axis title text; it does not plot data.',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Matplotlib (`matplotlib.pyplot as plt`) is Python’s foundational 2D plotting library for generating publication-quality line plots, bar charts, scatter plots, histograms, pie charts, and multi-panel figures.',
      keyPoints: [
        'Chart Types: `plt.plot(x, y)` (line trend), `plt.bar(cats, vals)` (categorical comparison), `plt.scatter(x, y)` (two-variable correlation), `plt.hist(data, bins=10)` (distribution), `plt.pie(vals, labels=...)` (part-to-whole).',
        'Essential Annotations: `plt.title()`, `plt.xlabel()`, `plt.ylabel()`, `plt.legend()`, `plt.grid(True)`.',
        'Multiple Charts & Saving: `plt.subplot(rows, cols, index)` arranges multiple axes in one figure; `plt.savefig("chart.png", dpi=300)` exports before `plt.show()`.',
      ],
      codeBlock: {
        language: 'python',
        code: `import matplotlib.pyplot as plt

subjects = ["DS", "COA", "DE", "DSTL", "Py"]
scores = [84, 78, 88, 81, 93]

plt.figure(figsize=(8, 4))
plt.subplot(1, 2, 1)
plt.plot(subjects, scores, marker="o", label="Sem 3")
plt.title("Score Trend")
plt.xlabel("Subject"); plt.ylabel("Marks"); plt.legend()

plt.subplot(1, 2, 2)
plt.bar(subjects, scores, color="teal")
plt.title("Subject Comparison")
plt.tight_layout()
plt.savefig("report.png")
plt.show()`,
      },
      examTip:
        'Call `plt.savefig(...)` BEFORE `plt.show()`, because `plt.show()` clears the active figure canvas in many backends.',
    },
    rubricPoints: [
      'List and choose among `plot`, `bar`, `scatter`, `hist`, and `pie`',
      'Include `xlabel`, `ylabel`, `title`, `legend`, and `show`',
      'Demonstrate `subplot()` and `savefig()`',
    ],
  },
  {
    id: 'py-u5-q4',
    subjectId: 'python',
    unitNumber: 5,
    questionNumber: 4,
    topic: 'OOP (Classes, Inheritance, Overriding) & Tkinter GUI Basics',
    tag: 'Coding',
    examPrompt:
      'Explain Object-Oriented Programming in Python (`class`, `__init__`, `self`, inheritance, method overriding) and write a simple Tkinter GUI window with `Label`, `Entry`, and `Button` widgets.',
    quizStem:
      'In a Python class, what are the roles of `__init__` and the first parameter `self`?',
    options: [
      {
        id: 'A',
        text: '`__init__` is the initializer method automatically invoked when an object is instantiated, and `self` references the current object instance.',
        explanation:
          'Correct. Python passes the newly created object automatically as `self` into `__init__` and every instance method so instance attributes (`self.name`) bind to that specific object.',
      },
      {
        id: 'B',
        text: '`__init__` destroys objects during garbage collection, and `self` refers to the parent class.',
        explanation:
          'Incorrect. `__del__` is the finalizer/destructor and `super()` accesses the parent class, not `self`.',
      },
      {
        id: 'C',
        text: '`self` is a mandatory Python keyword that cannot be used inside `__init__`.',
        explanation:
          'Incorrect. `self` is a strong naming convention (not a reserved keyword) and is essential inside `__init__` to attach instance attributes.',
      },
      {
        id: 'D',
        text: '`__init__` makes all class attributes private and immutable.',
        explanation:
          'Incorrect. Attributes assigned in `__init__` are public and mutable by default (name mangling uses a double underscore prefix `__attr`).',
      },
    ],
    correctOptionId: 'A',
    longAnswer: {
      summary:
        'Python supports full Object-Oriented Programming (encapsulation, inheritance, polymorphism) alongside built-in desktop GUI development via the `tkinter` standard library.',
      keyPoints: [
        'Class & Object: `class Student:` defines a blueprint; `s1 = Student("Ananya", 91)` creates an instance and calls `__init__(self, name, marks)`.',
        'Inheritance & Polymorphism: `class HonorsStudent(Student):` inherits methods/attributes, can call `super().__init__(...)`, and overrides parent methods to customize behavior.',
        'Tkinter Workflow: (1) `root = tk.Tk()` creates the main window, (2) instantiate widgets (`Label`, `Entry`, `Button`), (3) place them via geometry managers (`pack()`, `grid()`, or `place()`), (4) start event loop with `root.mainloop()`.',
      ],
      codeBlock: {
        language: 'python',
        code: `# Part 1: OOP Inheritance & Method Overriding
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks
    def grade(self):
        return "Pass" if self.marks >= 40 else "Fail"

class HonorsStudent(Student):
    def grade(self):
        return "Distinction" if self.marks >= 75 else super().grade()

# Part 2: Simple Tkinter GUI
import tkinter as tk
root = tk.Tk()
root.title("Greeting App")
tk.Label(root, text="Enter Name:").grid(row=0, column=0)
entry = tk.Entry(root)
entry.grid(row=0, column=1)
out = tk.Label(root, text="")
out.grid(row=2, column=0, columnspan=2)
tk.Button(root, text="Greet", command=lambda: out.config(text=f"Hello, {entry.get()}!")).grid(row=1, column=0, columnspan=2)
root.mainloop()`,
      },
      examTip:
        'In Tkinter answers, remember never to mix `.pack()` and `.grid()` inside the exact same parent container—stick consistently to one geometry manager per frame.',
    },
    rubricPoints: [
      'Define `class`, `__init__`, `self`, inheritance, and method overriding with `super()`',
      'List Tkinter widgets (`Tk`, `Label`, `Entry`, `Button`) and geometry managers (`pack`/`grid`)',
      'End Tkinter code with `root.mainloop()`',
    ],
  },
];
