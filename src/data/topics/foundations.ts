import { DSATopic } from '../../types/dsa';

export const FOUNDATIONS_TOPICS: DSATopic[] = [
  {
    id: 'time-space-complexity',
    slug: 'time-space-complexity',
    title: 'Time & Space Complexity',
    category: 'foundations',
    difficulty: 'Beginner',
    type: 'Concept',
    summary: 'Measure how an algorithm’s runtime and auxiliary memory grow as input size scales toward infinity.',
    mentalModel:
      'Think of complexity like estimating commute time rather than reading a stopwatch. A stopwatch depends on traffic and car model; complexity tells you whether doubling the distance doubles the trip, squares it, or barely changes it.',
    detailedExplanation: [
      'Time complexity counts the number of elementary operations (comparisons, assignments, arithmetic) performed as a function of input size n, stripping away hardware speed and constant factors.',
      'Space complexity measures the extra working memory an algorithm allocates relative to n—commonly called auxiliary space—excluding the input buffer itself unless specified. Recursion depth counts toward auxiliary space because each active call occupies a stack frame.',
      'Analyzing both together exposes the classic space-time tradeoff: hash maps and memoization tables spend O(n) extra memory to eliminate repeated work and drop time complexity from O(n²) or O(2ⁿ) down to O(n).',
    ],
    howItWorks: [
      'Identify the input size parameter(s), typically n (or V and E for graphs).',
      'Count how many times the dominant inner operation executes in terms of n.',
      'Drop additive lower-order terms (n² + n becomes n²) and multiplicative constants (5n becomes n).',
      'Separate auxiliary memory (extra arrays, hash maps, call stack depth) from input memory.',
    ],
    invariants: [
      'Constant-time operations like array indexing and integer arithmetic contribute O(1).',
      'Sequential blocks add: O(f(n)) + O(g(n)) = O(max(f(n), g(n))).',
      'Nested dependent loops multiply: an outer loop of n with an inner loop of m runs in O(n · m).',
      'Halving the remaining problem each iteration produces O(log n) steps.',
    ],
    useCases: [
      'Predicting whether a solution will pass strict latency budgets when n jumps from 100 to 1,000,000.',
      'Choosing between an in-place O(n log n) sort and a linear-time O(n + k) counting sort under RAM limits.',
      'Diagnosing hidden quadratic bottlenecks such as repeated array shifts or string concatenation in loops.',
    ],
    pitfalls: [
      'Forgetting that slicing a list or copying a string inside a loop adds O(n) hidden time and space.',
      'Ignoring recursion stack frames when claiming a recursive algorithm uses O(1) space.',
      'Optimizing constant factors before addressing the asymptotic growth class.',
    ],
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(n) / O(n log n)',
      timeWorst: 'O(n²) / O(2ⁿ)',
      space: 'O(1) to O(n)',
      note: 'Goal: match input scale n to a growth class below ~10⁸ elementary operations.',
    },
    code: {
      python: `def sum_pairs_info(arr):
    # O(1) access & O(1) space
    first = arr[0] if arr else 0

    # O(n) single pass time, O(1) space
    total = 0
    for x in arr:
        total += x

    # O(n²) nested pass time, O(1) space
    pair_count = 0
    for i in range(len(arr)):
        for j in range(i + 1, len(arr)):
            if arr[i] < arr[j]:
                pair_count += 1
    return first, total, pair_count`,
      typescript: `function sumPairsInfo(arr: number[]) {
  // O(1) direct index lookup
  const first = arr.length > 0 ? arr[0] : 0;

  // O(n) linear scan, O(1) auxiliary space
  let total = 0;
  for (const x of arr) {
    total += x;
  }

  // O(n²) nested comparison loop
  let pairCount = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] < arr[j]) pairCount++;
    }
  }
  return { first, total, pairCount };
}`,
      java: `static int[] sumPairsInfo(int[] arr) {
    // O(1) time & space
    int first = arr.length > 0 ? arr[0] : 0;

    // O(n) linear scan
    int total = 0;
    for (int x : arr) total += x;

    // O(n²) nested loop
    int pairCount = 0;
    for (int i = 0; i < arr.length; i++) {
        for (int j = i + 1; j < arr.length; j++) {
            if (arr[i] < arr[j]) pairCount++;
        }
    }
    return new int[]{ first, total, pairCount };
}`,
      cpp: `tuple<int, int, int> sumPairsInfo(const vector<int>& arr) {
    // O(1) direct access
    int first = arr.empty() ? 0 : arr[0];

    // O(n) linear scan
    int total = 0;
    for (int x : arr) total += x;

    // O(n²) nested loop
    int pairCount = 0;
    for (size_t i = 0; i < arr.size(); ++i)
        for (size_t j = i + 1; j < arr.size(); ++j)
            if (arr[i] < arr[j]) pairCount++;
    return { first, total, pairCount };
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 420,
      nodes: [
        { id: 'start', label: 'Receive Input (size n)', type: 'start', x: 260, y: 40 },
        { id: 'const', label: 'Direct Index Access', sublabel: 'O(1) time', type: 'process', x: 260, y: 120 },
        { id: 'linear', label: 'Single Loop Over n', sublabel: 'O(n) time', type: 'process', x: 260, y: 205 },
        { id: 'quad', label: 'Nested Loop (i < j)', sublabel: 'O(n²) time', type: 'process', x: 260, y: 290 },
        { id: 'end', label: 'Dominant Term: O(n²)', type: 'end', x: 260, y: 375 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'const' },
        { id: 'e2', from: 'const', to: 'linear' },
        { id: 'e3', from: 'linear', to: 'quad' },
        { id: 'e4', from: 'quad', to: 'end', label: 'Drop lower terms' },
      ],
    },
    trace: [
      {
        title: 'Measure input size n',
        explanation: 'Start by naming the scaling parameter n. Every step count is expressed as a function of n.',
        nodeId: 'start',
        codeLines: { python: [1], typescript: [1], java: [1], cpp: [1] },
        variables: { n: 10, phase: 'Init' },
        visual: { kind: 'growth', highlightSeries: 'O(1)', n: 10, caption: 'Input size n = 10' },
      },
      {
        title: 'Constant operation O(1)',
        explanation: 'Reading arr[0] performs one memory offset calculation whether n is 10 or 10 million.',
        nodeId: 'const',
        edgeId: 'e1',
        codeLines: { python: [3], typescript: [3], java: [3], cpp: [3] },
        variables: { n: 10, ops: 1, class: 'O(1)' },
        visual: { kind: 'growth', highlightSeries: 'O(1)', n: 10, caption: 'O(1) stays flat as n grows' },
      },
      {
        title: 'Linear pass O(n)',
        explanation: 'Summing all elements visits each index exactly once, executing n additions.',
        nodeId: 'linear',
        edgeId: 'e2',
        codeLines: { python: [6, 7, 8], typescript: [6, 7, 8, 9], java: [6, 7], cpp: [6, 7] },
        variables: { n: 20, ops: 20, class: 'O(n)' },
        visual: { kind: 'growth', highlightSeries: 'O(n)', n: 20, caption: 'Doubling n doubles O(n) operations' },
      },
      {
        title: 'Quadratic nested loop O(n²)',
        explanation: 'Comparing every pair (i, j) executes n(n−1)/2 iterations, which scales with n².',
        nodeId: 'quad',
        edgeId: 'e3',
        codeLines: { python: [11, 12, 13, 14, 15], typescript: [12, 13, 14, 15, 16], java: [10, 11, 12, 13, 14], cpp: [10, 11, 12, 13] },
        variables: { n: 20, ops: 190, class: 'O(n²)' },
        visual: { kind: 'growth', highlightSeries: 'O(n²)', n: 20, caption: 'O(n²) grows steeply compared to O(n)' },
      },
      {
        title: 'Keep dominant asymptotic term',
        explanation: 'O(1) + O(n) + O(n²) simplifies to O(n²), because n² dominates as n grows large.',
        nodeId: 'end',
        edgeId: 'e4',
        codeLines: { python: [16], typescript: [17], java: [15], cpp: [14] },
        variables: { total: 'O(1 + n + n²)', result: 'O(n²)' },
        visual: { kind: 'growth', highlightSeries: 'O(n²)', n: 32, caption: 'At large n, the highest-order term governs runtime' },
      },
    ],
    examples: [
      {
        title: 'Two sequential loops',
        input: 'for i in range(n): ...; for j in range(n): ...',
        output: 'O(n) time, O(1) space',
        walkthrough: 'Two back-to-back loops perform 2n steps; constants are dropped in Big-O.',
      },
      {
        title: 'Repeated halving loop',
        input: 'while n > 1: n //= 2',
        output: 'O(log n) time, O(1) space',
        walkthrough: 'After k iterations, n becomes n / 2ᵏ. Solving n / 2ᵏ = 1 yields k = log₂(n).',
      },
    ],
    relatedIds: ['big-o-analysis', 'recursion-call-stack', 'binary-search'],
  },
  {
    id: 'big-o-analysis',
    slug: 'big-o-analysis',
    title: 'Big-O, Omega & Theta Notation',
    category: 'foundations',
    difficulty: 'Beginner',
    type: 'Concept',
    summary: 'Formal asymptotic bounds that describe upper (Big-O), lower (Ω), and tight (Θ) growth rates.',
    mentalModel:
      'Think of bounding a runner’s speed: Big-O is the guaranteed speed limit they will never exceed, Omega is their minimum cruising pace, and Theta pins their exact pace inside a narrow corridor.',
    detailedExplanation: [
      'Big-O (O) expresses an asymptotic upper bound: f(n) ≤ c · g(n) for all n ≥ n₀. Engineers focus on Big-O most often because it guarantees worst-case scalability limits.',
      'Big-Omega (Ω) expresses an asymptotic lower bound: f(n) ≥ c · g(n) for all n ≥ n₀. For example, any comparison sort requires Ω(n log n) comparisons in the worst case.',
      'Big-Theta (Θ) means f(n) is bounded both above and below by g(n)—a tight bound. Merge Sort is Θ(n log n) in best, average, and worst cases alike.',
    ],
    howItWorks: [
      'Analyze best-case input (Ω intuition) and worst-case input (O guarantee) separately.',
      'When best and worst growth rates match, you can state a tight Θ bound.',
      'Distinguish amortized bounds (e.g., dynamic array push is amortized O(1)) from per-operation worst-case bounds.',
    ],
    invariants: [
      'O(1) ⊂ O(log n) ⊂ O(√n) ⊂ O(n) ⊂ O(n log n) ⊂ O(n²) ⊂ O(2ⁿ) ⊂ O(n!).',
      'Saying "Binary Search is O(n)" is technically true (since n upper-bounds log n), yet imprecise; Θ(log n) is tight.',
      'Amortized analysis averages rare expensive spikes (like resizing) across cheap operations in any sequence.',
    ],
    useCases: [
      'Evaluating worst-case SLAs for security-critical code (avoiding hash collision attacks).',
      'Proving theoretical lower bounds for problem classes.',
      'Comparing algorithms with identical average time but different worst-case guarantees (Quick Sort vs Merge Sort).',
    ],
    pitfalls: [
      'Conflating "Big-O" with "worst case"—notation describes bounds; case describes input distribution.',
      'Ignoring amortized vs strict worst-case guarantees in real-time systems.',
    ],
    complexity: {
      timeBest: 'Ω(g(n))',
      timeAverage: 'Θ(g(n))',
      timeWorst: 'O(g(n))',
      space: 'Depends on structure',
      note: 'Prefer tight Θ bounds whenever lower and upper bounds coincide.',
    },
    code: {
      python: `def linear_search_bounds(arr, target):
    # Best case: Ω(1) — found at index 0
    # Worst case: O(n) — absent or at index n-1
    # Average case: Θ(n) — expected n/2 checks
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1`,
      typescript: `function linearSearchBounds(arr: number[], target: number): number {
  // Best case: Ω(1), Worst case: O(n), Average: Θ(n)
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}`,
      java: `static int linearSearchBounds(int[] arr, int target) {
    // Best: Ω(1), Worst: O(n), Average: Θ(n)
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}`,
      cpp: `int linearSearchBounds(const vector<int>& arr, int target) {
    // Best: Ω(1), Worst: O(n), Average: Θ(n)
    for (size_t i = 0; i < arr.size(); ++i) {
        if (arr[i] == target) return static_cast<int>(i);
    }
    return -1;
}`,
    },
    flowchart: {
      viewBoxWidth: 540,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'Analyze Algorithm', type: 'start', x: 270, y: 40 },
        { id: 'decide', label: 'Same Best & Worst?', type: 'decision', x: 270, y: 135, w: 170, h: 74 },
        { id: 'theta', label: 'Tight Bound Θ(g(n))', sublabel: 'Upper & lower match', type: 'process', x: 130, y: 250 },
        { id: 'split', label: 'Separate Bounds', sublabel: 'Ω(best) and O(worst)', type: 'process', x: 410, y: 250 },
        { id: 'end', label: 'Report Growth Class', type: 'end', x: 270, y: 340 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'decide' },
        { id: 'e2', from: 'decide', to: 'theta', label: 'Yes' },
        { id: 'e3', from: 'decide', to: 'split', label: 'No' },
        { id: 'e4', from: 'theta', to: 'end' },
        { id: 'e5', from: 'split', to: 'end' },
      ],
    },
    trace: [
      {
        title: 'Inspect input distribution',
        explanation: 'Check whether the number of steps changes based on where target sits in the array.',
        nodeId: 'start',
        codeLines: { python: [1], typescript: [1], java: [1], cpp: [1] },
        variables: { n: 16, target: 42 },
        visual: { kind: 'array', values: [4, 12, 19, 25, 31, 42], pointers: [{ label: 'i', index: 0, color: 'blue' }], caption: 'Linear scan compares elements one by one' },
      },
      {
        title: 'Compare best vs worst cases',
        explanation: 'Best case finds target at index 0 (1 check, Ω(1)). Worst case checks all n items (O(n)).',
        nodeId: 'decide',
        edgeId: 'e1',
        branch: 'No',
        codeLines: { python: [5, 6], typescript: [3, 4], java: [3, 4], cpp: [3, 4] },
        variables: { best: 'Ω(1)', worst: 'O(n)', match: 'false' },
        visual: { kind: 'array', values: [4, 12, 19, 25, 31, 42], compare: [0, 5], caption: 'Index 0 = best case; Index 5 = worst case' },
      },
      {
        title: 'Separate Ω and O bounds',
        explanation: 'Because best and worst rates differ, report Ω(1) lower bound and O(n) upper bound separately.',
        nodeId: 'split',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [7, 8], typescript: [5, 8], java: [4, 6], cpp: [4, 6] },
        variables: { lower: 'Ω(1)', upper: 'O(n)', average: 'Θ(n)' },
        visual: { kind: 'growth', highlightSeries: 'O(n)', n: 24, caption: 'Upper bound O(n) guarantees no worse than linear scaling' },
      },
      {
        title: 'Finalize asymptotic statement',
        explanation: 'Linear search runs in O(n) worst-case, Ω(1) best-case, and Θ(n) average-case time.',
        nodeId: 'end',
        edgeId: 'e5',
        codeLines: { python: [8], typescript: [8], java: [6], cpp: [6] },
        variables: { summary: 'Ω(1) / Θ(n) / O(n)' },
        visual: { kind: 'growth', highlightSeries: 'O(n log n)', n: 32, caption: 'Compare against O(n log n) and O(log n) curves' },
      },
    ],
    examples: [
      {
        title: 'Merge Sort',
        input: 'Any array of length n',
        output: 'Θ(n log n)',
        walkthrough: 'Always splits in half and merges all n elements per level regardless of input order.',
      },
      {
        title: 'Insertion Sort',
        input: 'Already sorted vs reversed array',
        output: 'Ω(n) best, O(n²) worst',
        walkthrough: 'Sorted input breaks out of the inner loop immediately; reversed input shifts every prior element.',
      },
    ],
    relatedIds: ['time-space-complexity', 'merge-sort', 'quick-sort'],
  },
  {
    id: 'recursion-call-stack',
    slug: 'recursion-call-stack',
    title: 'Recursion & Call Stack',
    category: 'foundations',
    difficulty: 'Beginner',
    type: 'Technique',
    summary: 'Solve problems by reducing them into smaller self-similar subproblems tracked on the execution call stack.',
    mentalModel:
      'Imagine opening a nested stack of Russian dolls looking for a tiny golden key. You keep opening smaller dolls and stacking the shells beside you until you hit the solid innermost doll (base case), then reassemble them in reverse order.',
    detailedExplanation: [
      'Every recursive function requires two essential parts: a base case that returns directly without recursing, and a recursive step that moves strictly closer to the base case.',
      'Under the hood, each call allocates a stack frame storing its local variables, parameters, and return address. Calls push frames during the winding phase and pop frames as results return during the unwinding phase.',
      'Because call stack depth consumes memory, recursion always uses at least O(depth) auxiliary space—meaning deep linear recursion can trigger a Stack Overflow error unless converted to iteration or tail-call optimization (in supporting runtimes).',
    ],
    howItWorks: [
      'Define the smallest valid input whose answer is trivial (the base case).',
      'Assume the function already works for smaller inputs (the inductive hypothesis).',
      'Combine the smaller result(s) to solve the current input.',
      'Trace the winding phase (stack push) and unwinding phase (stack pop) on a tiny input.',
    ],
    invariants: [
      'Every recursive call must strictly decrease a well-founded measure toward the base case.',
      'Space complexity equals O(maximum call stack depth × frame size).',
      'Branching recursion (like naive Fibonacci) can create exponential O(bᵈ) work without memoization.',
    ],
    useCases: [
      'Traversing hierarchical structures like DOM trees, file systems, and abstract syntax trees.',
      'Divide-and-conquer algorithms (Merge Sort, Quick Sort) and graph DFS.',
      'Backtracking searches such as Sudoku, permutations, and constraint solvers.',
    ],
    pitfalls: [
      'Missing or unreachable base cases cause infinite recursion and stack overflow.',
      'Recomputing identical overlapping subproblems wastes exponential time.',
      'Mutating shared reference arguments without undoing changes during unwinding.',
    ],
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(n) linear / O(2ⁿ) branching',
      timeWorst: 'O(2ⁿ) without memo',
      space: 'O(depth)',
      note: 'Each active recursive frame resides on the call stack until it returns.',
    },
    code: {
      python: `def factorial(n):
    # Base case stops recursion
    if n <= 1:
        return 1
    # Recursive call shrinks n toward 1
    sub = factorial(n - 1)
    return n * sub`,
      typescript: `function factorial(n: number): number {
  // Base case stops recursion
  if (n <= 1) {
    return 1;
  }
  // Recursive step reduces problem size
  const sub = factorial(n - 1);
  return n * sub;
}`,
      java: `static int factorial(int n) {
    // Base case stops recursion
    if (n <= 1) return 1;
    // Recursive step
    int sub = factorial(n - 1);
    return n * sub;
}`,
      cpp: `int factorial(int n) {
    // Base case stops recursion
    if (n <= 1) return 1;
    // Recursive step
    int sub = factorial(n - 1);
    return n * sub;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 400,
      nodes: [
        { id: 'start', label: 'Call factorial(n)', type: 'start', x: 260, y: 40 },
        { id: 'base', label: 'Is n ≤ 1?', type: 'decision', x: 260, y: 130, w: 150, h: 70 },
        { id: 'ret1', label: 'Return 1', type: 'end', x: 425, y: 130, w: 110, h: 46 },
        { id: 'rec', label: 'Call factorial(n − 1)', sublabel: 'Push frame', type: 'process', x: 260, y: 235 },
        { id: 'mult', label: 'Return n × sub', sublabel: 'Pop frame', type: 'end', x: 260, y: 340 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'base' },
        { id: 'e2', from: 'base', to: 'ret1', label: 'Yes' },
        { id: 'e3', from: 'base', to: 'rec', label: 'No' },
        { id: 'e_loop', from: 'rec', to: 'start', path: 'M 175 235 C 60 235, 60 40, 175 40', label: 'New frame', labelX: 78, labelY: 140 },
        { id: 'e4', from: 'rec', to: 'mult', label: 'Unwind' },
      ],
    },
    trace: [
      {
        title: 'Push factorial(4)',
        explanation: 'Check base case: 4 ≤ 1 is false. Pause factorial(4) and call factorial(3).',
        nodeId: 'rec',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [6], typescript: [7], java: [5], cpp: [5] },
        variables: { n: 4, stackDepth: 1 },
        visual: {
          kind: 'callstack',
          frames: [{ call: 'factorial(4)', state: 'active', note: 'waiting for factorial(3)' }],
          caption: 'Winding phase: frame pushed onto the call stack',
        },
      },
      {
        title: 'Push factorial(3)',
        explanation: '3 ≤ 1 is false. Push a new stack frame for factorial(2).',
        nodeId: 'rec',
        edgeId: 'e_loop',
        codeLines: { python: [6], typescript: [7], java: [5], cpp: [5] },
        variables: { n: 3, stackDepth: 2 },
        visual: {
          kind: 'callstack',
          frames: [
            { call: 'factorial(4)', state: 'waiting', note: '4 × ?' },
            { call: 'factorial(3)', state: 'active', note: 'waiting for factorial(2)' },
          ],
          caption: 'Each call keeps its own local variable n',
        },
      },
      {
        title: 'Push factorial(2)',
        explanation: '2 ≤ 1 is false. Recurse down to the base case factorial(1).',
        nodeId: 'rec',
        edgeId: 'e_loop',
        codeLines: { python: [6], typescript: [7], java: [5], cpp: [5] },
        variables: { n: 2, stackDepth: 3 },
        visual: {
          kind: 'callstack',
          frames: [
            { call: 'factorial(4)', state: 'waiting', note: '4 × ?' },
            { call: 'factorial(3)', state: 'waiting', note: '3 × ?' },
            { call: 'factorial(2)', state: 'active', note: 'waiting for factorial(1)' },
          ],
          caption: 'Peak stack depth grows linearly with n',
        },
      },
      {
        title: 'Base case factorial(1) reached',
        explanation: '1 ≤ 1 is true! Return 1 directly without creating another stack frame.',
        nodeId: 'ret1',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [3, 4], typescript: [3, 4], java: [3], cpp: [3] },
        variables: { n: 1, stackDepth: 4, returning: 1 },
        visual: {
          kind: 'callstack',
          frames: [
            { call: 'factorial(4)', state: 'waiting', note: '4 × ?' },
            { call: 'factorial(3)', state: 'waiting', note: '3 × ?' },
            { call: 'factorial(2)', state: 'waiting', note: '2 × ?' },
            { call: 'factorial(1)', state: 'returning', note: 'returns 1' },
          ],
          caption: 'Base case stops the descent and starts unwinding',
        },
      },
      {
        title: 'Unwind: factorial(2) → 2',
        explanation: 'factorial(2) receives sub = 1, multiplies 2 × 1 = 2, and pops.',
        nodeId: 'mult',
        edgeId: 'e4',
        codeLines: { python: [7], typescript: [8], java: [6], cpp: [6] },
        variables: { n: 2, sub: 1, returning: 2 },
        visual: {
          kind: 'callstack',
          frames: [
            { call: 'factorial(4)', state: 'waiting', note: '4 × ?' },
            { call: 'factorial(3)', state: 'waiting', note: '3 × ?' },
            { call: 'factorial(2)', state: 'returning', note: '2 × 1 = 2' },
          ],
          caption: 'Unwinding phase computes results bottom-up',
        },
      },
      {
        title: 'Unwind: factorial(3) → 6',
        explanation: 'factorial(3) receives sub = 2, computes 3 × 2 = 6, and pops.',
        nodeId: 'mult',
        edgeId: 'e4',
        codeLines: { python: [7], typescript: [8], java: [6], cpp: [6] },
        variables: { n: 3, sub: 2, returning: 6 },
        visual: {
          kind: 'callstack',
          frames: [
            { call: 'factorial(4)', state: 'waiting', note: '4 × ?' },
            { call: 'factorial(3)', state: 'returning', note: '3 × 2 = 6' },
          ],
        },
      },
      {
        title: 'Unwind: factorial(4) → 24',
        explanation: 'Top frame multiplies 4 × 6 = 24 and returns the final answer.',
        nodeId: 'mult',
        edgeId: 'e4',
        codeLines: { python: [7], typescript: [8], java: [6], cpp: [6] },
        variables: { n: 4, sub: 6, result: 24 },
        visual: {
          kind: 'callstack',
          frames: [{ call: 'factorial(4)', state: 'returning', note: '4 × 6 = 24' }],
          caption: 'Call stack empties once the original call returns 24',
        },
      },
    ],
    examples: [
      {
        title: 'Factorial',
        input: 'n = 4',
        output: '24',
        walkthrough: '4! = 4 × 3 × 2 × 1, stack depth = 4.',
      },
      {
        title: 'Tree Depth',
        input: 'Binary tree of height h',
        output: 'h',
        walkthrough: 'depth(node) = 0 if null else 1 + max(depth(left), depth(right)).',
      },
    ],
    relatedIds: ['time-space-complexity', 'stacks', 'dynamic-programming', 'backtracking'],
  },
  {
    id: 'bit-manipulation',
    slug: 'bit-manipulation',
    title: 'Bit Manipulation',
    category: 'foundations',
    difficulty: 'Intermediate',
    type: 'Technique',
    summary: 'Operate directly on individual binary digits using AND, OR, XOR, NOT, and bit shifts for O(1) constant-space tricks.',
    mentalModel:
      'Think of an integer as a row of light switches—each bit is either ON (1) or OFF (0). Bitmasks let you flip, inspect, or clear any combination of switches simultaneously in a single CPU instruction.',
    detailedExplanation: [
      'Bitwise operators manipulate numbers in base-2: AND (&) intersects 1-bits, OR (|) unions 1-bits, XOR (^) toggles where bits differ, and shifts (<<, >>) multiply or divide by powers of two.',
      'XOR has two remarkably useful algebraic properties: x ^ x = 0 and x ^ 0 = x, and it is commutative and associative. XOR-ing all elements in an array cancels every pair and isolates a unique element in O(n) time and O(1) space.',
      'Brian Kernighan’s trick (n & (n - 1)) clears the lowest set 1-bit in a single operation. This instantly tests powers of two (n > 0 && (n & (n - 1)) == 0) and counts set bits in time proportional to the number of 1-bits.',
    ],
    howItWorks: [
      'Visualize operands in aligned binary columns (e.g., 8-bit registers).',
      'Apply masks using shifts like (1 << k) to target bit position k.',
      'Clear lowest set bit via n = n & (n - 1) inside a loop to count set bits.',
      'Use XOR reduction when duplicate values appear in pairs.',
    ],
    invariants: [
      'x ^ x = 0 and x ^ 0 = x.',
      'n & 1 isolates the least significant bit (parity check: odd vs even).',
      'n & (n - 1) clears the rightmost 1-bit of n.',
      '1 << k equals 2ᵏ (for k within integer width).',
    ],
    useCases: [
      'Compact boolean flags, permission bitsets, and Bloom filters.',
      'Bitmask DP for traveling salesman or subset-cover problems (n ≤ 20).',
      'Fast parity, power-of-two checks, and finding a single non-duplicate element.',
    ],
    pitfalls: [
      'Operator precedence bugs: == binds tighter than & in C++/Java/JS, so write (n & 1) == 0.',
      'Shifting into or past the sign bit causes undefined behavior on signed integers in C++.',
      'Forgetting negative numbers use two’s complement representation.',
    ],
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(k) set bits',
      timeWorst: 'O(w) word width',
      space: 'O(1)',
      note: 'On 32-bit/64-bit machine words, w is constant.',
    },
    code: {
      python: `def count_set_bits(n):
    count = 0
    while n > 0:
        # Clear lowest set 1-bit
        n = n & (n - 1)
        count += 1
    return count`,
      typescript: `function countSetBits(n: number): number {
  let count = 0;
  while (n > 0) {
    // Clear lowest set 1-bit (Brian Kernighan)
    n = n & (n - 1);
    count++;
  }
  return count;
}`,
      java: `static int countSetBits(int n) {
    int count = 0;
    while (n > 0) {
        n &= (n - 1); // clear rightmost 1-bit
        count++;
    }
    return count;
}`,
      cpp: `int countSetBits(unsigned int n) {
    int count = 0;
    while (n > 0) {
        n &= (n - 1); // clear rightmost 1-bit
        count++;
    }
    return count;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'Start: count = 0', type: 'start', x: 260, y: 40 },
        { id: 'cond', label: 'Is n > 0?', type: 'decision', x: 260, y: 135, w: 150, h: 70 },
        { id: 'clear', label: 'n = n & (n − 1)', sublabel: 'Clear lowest 1-bit', type: 'process', x: 260, y: 245 },
        { id: 'inc', label: 'count += 1', type: 'process', x: 115, y: 245, w: 120, h: 48 },
        { id: 'end', label: 'Return count', type: 'end', x: 425, y: 135, w: 120, h: 46 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'end', label: 'No' },
        { id: 'e3', from: 'cond', to: 'clear', label: 'Yes' },
        { id: 'e4', from: 'clear', to: 'inc' },
        { id: 'e5', from: 'inc', to: 'cond', path: 'M 115 220 L 115 135 L 184 135', label: 'Repeat', labelX: 115, labelY: 122 },
      ],
    },
    trace: [
      {
        title: 'Initialize n = 22 (10110₂)',
        explanation: '22 in binary has three 1-bits. We will clear one 1-bit per loop iteration.',
        nodeId: 'start',
        codeLines: { python: [1, 2], typescript: [1, 2], java: [1, 2], cpp: [1, 2] },
        variables: { n: '22 (10110)', count: 0 },
        visual: {
          kind: 'bits',
          registers: [{ label: 'n', value: 22, bits: [0, 0, 0, 1, 0, 1, 1, 0], highlights: [3, 5, 6] }],
          caption: 'Three set bits highlighted at positions 4, 2, 1',
        },
      },
      {
        title: 'Iteration 1: n & (n − 1)',
        explanation: '10110 & 10101 = 10100 (20). The rightmost 1-bit vanishes immediately.',
        nodeId: 'clear',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [5, 6], typescript: [5, 6], java: [4, 5], cpp: [4, 5] },
        variables: { n: '20 (10100)', count: 1 },
        visual: {
          kind: 'bits',
          operator: '&',
          registers: [
            { label: 'n (22)', value: 22, bits: [0, 0, 0, 1, 0, 1, 1, 0], highlights: [6] },
            { label: 'n-1 (21)', value: 21, bits: [0, 0, 0, 1, 0, 1, 0, 1], highlights: [6, 7] },
            { label: 'Result (20)', value: 20, bits: [0, 0, 0, 1, 0, 1, 0, 0], highlights: [3, 5] },
          ],
          caption: 'Bit 1 cleared; count becomes 1',
        },
      },
      {
        title: 'Iteration 2: n & (n − 1)',
        explanation: '10100 & 10011 = 10000 (16). Only the highest 1-bit remains.',
        nodeId: 'clear',
        edgeId: 'e5',
        codeLines: { python: [5, 6], typescript: [5, 6], java: [4, 5], cpp: [4, 5] },
        variables: { n: '16 (10000)', count: 2 },
        visual: {
          kind: 'bits',
          operator: '&',
          registers: [
            { label: 'n (20)', value: 20, bits: [0, 0, 0, 1, 0, 1, 0, 0], highlights: [5] },
            { label: 'n-1 (19)', value: 19, bits: [0, 0, 0, 1, 0, 0, 1, 1], highlights: [5, 6, 7] },
            { label: 'Result (16)', value: 16, bits: [0, 0, 0, 1, 0, 0, 0, 0], highlights: [3] },
          ],
          caption: 'Bit 2 cleared; count becomes 2',
        },
      },
      {
        title: 'Iteration 3: n & (n − 1)',
        explanation: '10000 & 01111 = 00000 (0). All set bits have now been cleared.',
        nodeId: 'clear',
        edgeId: 'e5',
        codeLines: { python: [5, 6], typescript: [5, 6], java: [4, 5], cpp: [4, 5] },
        variables: { n: '0 (00000)', count: 3 },
        visual: {
          kind: 'bits',
          operator: '&',
          registers: [
            { label: 'n (16)', value: 16, bits: [0, 0, 0, 1, 0, 0, 0, 0], highlights: [3] },
            { label: 'n-1 (15)', value: 15, bits: [0, 0, 0, 0, 1, 1, 1, 1], highlights: [3, 4, 5, 6, 7] },
            { label: 'Result (0)', value: 0, bits: [0, 0, 0, 0, 0, 0, 0, 0] },
          ],
          caption: 'Last set bit cleared in only 3 iterations total',
        },
      },
      {
        title: 'Loop ends, return 3',
        explanation: 'n is 0, so the condition fails and we return count = 3.',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'No',
        codeLines: { python: [7], typescript: [8], java: [7], cpp: [7] },
        variables: { n: 0, result: 3 },
        visual: {
          kind: 'bits',
          registers: [{ label: 'Original 22', value: 22, bits: [0, 0, 0, 1, 0, 1, 1, 0], highlights: [3, 5, 6] }],
          caption: 'Verified: 22 has 3 set bits',
        },
      },
    ],
    examples: [
      {
        title: 'Single Number (XOR)',
        input: '[4, 1, 2, 1, 2]',
        output: '4',
        walkthrough: '4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1^1) ^ (2^2) = 4.',
      },
      {
        title: 'Power of Two Check',
        input: 'n = 16 vs n = 18',
        output: 'true vs false',
        walkthrough: '16 (10000) & 15 (01111) == 0 → true; 18 & 17 == 16 → false.',
      },
    ],
    relatedIds: ['time-space-complexity', 'dynamic-programming', 'hash-tables'],
  },
];
