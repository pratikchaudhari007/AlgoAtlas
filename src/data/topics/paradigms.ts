import { DSATopic } from '../../types/dsa';

export const PARADIGMS_TOPICS: DSATopic[] = [
  {
    id: 'greedy',
    slug: 'greedy',
    title: 'Greedy Algorithms',
    category: 'paradigms',
    difficulty: 'Intermediate',
    type: 'Technique',
    summary: 'Make the locally optimal choice at every step when the problem exhibits greedy-choice property and optimal substructure.',
    mentalModel:
      'Think of scheduling the most meetings possible in one conference room: always pick the meeting that finishes EARLIEST so the room frees up as fast as possible for future meetings.',
    detailedExplanation: [
      'A greedy algorithm commits irrevocably to the best-looking immediate choice without exploring alternative branches or backtracking.',
      'Greedy is fast (often O(n log n) due to sorting), simple, and uses tiny memory—but it only yields globally optimal answers when mathematically proven safe (Exchange Argument or Matroid structure).',
    ],
    howItWorks: [
      'Sort candidates by the greedy criterion (e.g., earliest end time for interval scheduling).',
      'Keep track of current state (e.g., lastEnd = −∞).',
      'For each candidate: if compatible (start ≥ lastEnd), accept it and update lastEnd.',
    ],
    invariants: ['After picking k intervals, our greedy set finishes at least as early as any other valid k-interval schedule.'],
    useCases: ['Interval scheduling, Dijkstra, Prim/Kruskal MST, Huffman coding, Jump Game, Gas Station.'],
    pitfalls: ['Assuming greedy works on general Coin Change (e.g., coins [1, 3, 4], target 6: greedy picks 4+1+1=3 coins; DP picks 3+3=2 coins!).'],
    complexity: { timeBest: 'O(n log n)', timeAverage: 'O(n log n)', timeWorst: 'O(n log n)', space: 'O(1)' },
    code: {
      python: `def max_non_overlapping(intervals):
    intervals.sort(key=lambda x: x[1])  # Sort by end time
    count, last_end = 0, float('-inf')
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count`,
      typescript: `function maxNonOverlapping(intervals: [number, number][]): number {
  intervals.sort((a, b) => a[1] - b[1]);
  let count = 0, lastEnd = -Infinity;
  for (const [start, end] of intervals) {
    if (start >= lastEnd) { count++; lastEnd = end; }
  }
  return count;
}`,
      java: `static int maxNonOverlapping(int[][] ivs) {
    Arrays.sort(ivs, Comparator.comparingInt(a -> a[1]));
    int count = 0, lastEnd = Integer.MIN_VALUE;
    for (int[] iv : ivs) {
        if (iv[0] >= lastEnd) { count++; lastEnd = iv[1]; }
    }
    return count;
}`,
      cpp: `int maxNonOverlapping(vector<pair<int,int>>& ivs) {
    sort(ivs.begin(), ivs.end(), [](auto& a, auto& b){ return a.second < b.second; });
    int count = 0, lastEnd = INT_MIN;
    for (auto [s, e] : ivs)
        if (s >= lastEnd) { count++; lastEnd = e; }
    return count;
}`,
    },
    flowchart: {
      viewBoxWidth: 500,
      viewBoxHeight: 330,
      nodes: [
        { id: 'start', label: 'Sort by end time ↑', type: 'start', x: 250, y: 36 },
        { id: 'chk', label: 'start ≥ lastEnd?', type: 'decision', x: 250, y: 128, w: 165, h: 66 },
        { id: 'take', label: 'count++; lastEnd = end', type: 'process', x: 100, y: 230, w: 155, h: 46 },
        { id: 'skip', label: 'Skip overlapping', type: 'process', x: 400, y: 230, w: 135, h: 46 },
        { id: 'end', label: 'Return count', type: 'end', x: 250, y: 306 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'chk' },
        { id: 'e2', from: 'chk', to: 'take', label: 'Yes' },
        { id: 'e3', from: 'chk', to: 'skip', label: 'No' },
        { id: 'e4', from: 'take', to: 'end' },
        { id: 'e5', from: 'skip', to: 'end' },
      ],
    },
    trace: [
      {
        title: 'Sort intervals by earliest finish',
        explanation: 'Ordered: [1,2], [2,4], [1,5], [4,6]. Pick [1,2] first.',
        nodeId: 'take',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [2, 5, 6, 7], typescript: [2, 5], java: [2, 5], cpp: [2, 5] },
        variables: { lastEnd: 2, count: 1 },
        visual: { kind: 'array', values: ['[1,2] ✓', '[2,4]', '[1,5]', '[4,6]'], found: [0], caption: 'Earliest end time leaves maximum future room' },
      },
      {
        title: 'Accept [2,4] & [4,6], skip [1,5]',
        explanation: '[1,5] overlaps with lastEnd = 4 → skipped. Maximum non-overlapping count = 3.',
        nodeId: 'end',
        edgeId: 'e4',
        codeLines: { python: [8], typescript: [7], java: [7], cpp: [6] },
        variables: { lastEnd: 6, count: 3 },
        visual: { kind: 'array', values: ['[1,2] ✓', '[2,4] ✓', '[1,5] ✗', '[4,6] ✓'], found: [0, 1, 3], compare: [2] },
      },
    ],
    examples: [{ title: 'Jump Game', input: '[2,3,1,1,4]', output: 'true', walkthrough: 'Greedily track farthest reachable index; fail if i > farthest.' }],
    relatedIds: ['dynamic-programming', 'prim-kruskal', 'dijkstra'],
  },
  {
    id: 'backtracking',
    slug: 'backtracking',
    title: 'Backtracking',
    category: 'paradigms',
    difficulty: 'Intermediate',
    type: 'Technique',
    summary: 'Systematically explore a decision tree via Choose → Explore → Unchoose, pruning invalid branches early.',
    mentalModel:
      'Think of filling a Sudoku pencil-in board: try a valid digit, move to the next blank, and if you hit a contradiction later, erase the digit and try the next candidate.',
    detailedExplanation: [
      'Backtracking is DFS over an implicit state-space tree of partial solutions. Unlike brute force (which generates every complete candidate before testing), backtracking prunes invalid partial branches immediately.',
      'Every backtracking function follows a clean three-line rhythm: (1) choose a candidate and mutate path, (2) recurse deeper, (3) undo/pop the candidate to restore state for sibling branches.',
    ],
    howItWorks: [
      'Base case: when partial solution reaches full validity/length, record a COPY of path.',
      'Iterate over choices at the current decision index.',
      'Skip invalid choices (pruning).',
      'Append choice, recurse, then pop choice to backtrack cleanly.',
    ],
    invariants: ['Upon returning from any recursive call, shared path/visited state is restored to its exact prior state.'],
    useCases: ['Subsets, permutations, combinations, N-Queens, Sudoku solvers, Word Search.'],
    pitfalls: ['Appending a reference to path instead of a copy (path[:]) causes every saved answer to end up empty!'],
    complexity: { timeBest: 'O(n)', timeAverage: 'O(2ⁿ) / O(n!)', timeWorst: 'O(2ⁿ) subsets / O(n!) perms', space: 'O(n) stack' },
    code: {
      python: `def subsets(nums):
    res, path = [], []
    def backtrack(i):
        if i == len(nums):
            res.append(path[:])  # Save a copy!
            return
        # Choice 1: exclude nums[i]
        backtrack(i + 1)
        # Choice 2: include nums[i]
        path.append(nums[i])
        backtrack(i + 1)
        path.pop()               # Unchoose / backtrack
    backtrack(0)
    return res`,
      typescript: `function subsets(nums: number[]): number[][] {
  const res: number[][] = [], path: number[] = [];
  function backtrack(i: number) {
    if (i === nums.length) { res.push([...path]); return; }
    backtrack(i + 1);       // Exclude
    path.push(nums[i]);     // Choose
    backtrack(i + 1);       // Explore
    path.pop();             // Unchoose
  }
  backtrack(0);
  return res;
}`,
      java: `static void backtrack(int[] nums, int i, List<Integer> path, List<List<Integer>> res) {
    if (i == nums.length) { res.add(new ArrayList<>(path)); return; }
    backtrack(nums, i + 1, path, res);
    path.add(nums[i]);
    backtrack(nums, i + 1, path, res);
    path.remove(path.size() - 1);
}`,
      cpp: `void backtrack(const vector<int>& nums, int i, vector<int>& path, vector<vector<int>>& res) {
    if (i == (int)nums.size()) { res.push_back(path); return; }
    backtrack(nums, i + 1, path, res);
    path.push_back(nums[i]);
    backtrack(nums, i + 1, path, res);
    path.pop_back();
}`,
    },
    flowchart: {
      viewBoxWidth: 500,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'backtrack(i, path)', type: 'start', x: 250, y: 36 },
        { id: 'base', label: 'Complete solution?', type: 'decision', x: 250, y: 120, w: 165, h: 62 },
        { id: 'save', label: 'res.push(copy(path))', type: 'end', x: 425, y: 120, w: 135, h: 42 },
        { id: 'choose', label: 'Choose → Recurse', type: 'process', x: 250, y: 215, w: 185, h: 46 },
        { id: 'undo', label: 'Unchoose (path.pop())', type: 'process', x: 250, y: 295, w: 185, h: 46 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'base' },
        { id: 'e2', from: 'base', to: 'save', label: 'Yes' },
        { id: 'e3', from: 'base', to: 'choose', label: 'No' },
        { id: 'e4', from: 'choose', to: 'undo' },
      ],
    },
    trace: [
      {
        title: 'Branch at index 0: include 1 vs exclude',
        explanation: 'Every element doubles the decision tree into exclude (left) and include (right).',
        nodeId: 'choose',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [8, 10, 11], typescript: [5, 6, 7], java: [3, 4, 5], cpp: [3, 4, 5] },
        variables: { i: 0, nums: '[1, 2]' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: 'r', label: '[]', x: 200, y: 36, status: 'active' },
            { id: 'l', label: '[]', sublabel: 'skip 1', x: 115, y: 110 },
            { id: 'rr', label: '[1]', sublabel: 'take 1', x: 285, y: 110, status: 'candidate' },
            { id: 'a', label: '[]', x: 65, y: 180 },
            { id: 'b', label: '[2]', x: 165, y: 180 },
            { id: 'c', label: '[1]', x: 235, y: 180 },
            { id: 'd', label: '[1,2]', x: 335, y: 180 },
          ],
          edges: [{ from: 'r', to: 'l' }, { from: 'r', to: 'rr', active: true }, { from: 'l', to: 'a' }, { from: 'l', to: 'b' }, { from: 'rr', to: 'c' }, { from: 'rr', to: 'd' }],
        },
      },
      {
        title: 'Collect all 4 leaves, unchoose on unwind',
        explanation: 'Leaves yield [], [2], [1], [1, 2]. path.pop() restores state cleanly between branches.',
        nodeId: 'save',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [5, 12], typescript: [4, 8], java: [2, 6], cpp: [2, 6] },
        variables: { totalSubsets: 4 },
        visual: {
          kind: 'tree',
          nodes: [
            { id: 'r', label: '[]', x: 200, y: 36, status: 'visited' },
            { id: 'l', label: '[]', x: 115, y: 110, status: 'visited' },
            { id: 'rr', label: '[1]', x: 285, y: 110, status: 'visited' },
            { id: 'a', label: '[]', x: 65, y: 180, status: 'found' },
            { id: 'b', label: '[2]', x: 165, y: 180, status: 'found' },
            { id: 'c', label: '[1]', x: 235, y: 180, status: 'found' },
            { id: 'd', label: '[1,2]', x: 335, y: 180, status: 'found' },
          ],
          edges: [{ from: 'r', to: 'l' }, { from: 'r', to: 'rr' }, { from: 'l', to: 'a' }, { from: 'l', to: 'b' }, { from: 'rr', to: 'c' }, { from: 'rr', to: 'd' }],
        },
      },
    ],
    examples: [{ title: 'N-Queens', input: 'n = 4', output: '2 distinct boards', walkthrough: 'Track occupied cols and both diagonals (r−c, r+c) in sets for O(1) pruning.' }],
    relatedIds: ['recursion-call-stack', 'dfs', 'dynamic-programming'],
  },
  {
    id: 'divide-conquer',
    slug: 'divide-conquer',
    title: 'Divide & Conquer',
    category: 'paradigms',
    difficulty: 'Intermediate',
    type: 'Technique',
    summary: 'Split a problem into independent subproblems, solve recursively, and combine results using the Master Theorem.',
    mentalModel:
      'Think of counting ballots across an entire country: split into states, then counties, then precincts. Each precinct counts independently in parallel, and totals simply sum back up to the national result.',
    detailedExplanation: [
      'Divide & Conquer follows three stages: Divide into smaller non-overlapping subproblems, Conquer each recursively until a base case, and Combine answers.',
      'Unlike Dynamic Programming (where subproblems overlap heavily), D&C subproblems are disjoint—meaning memoization isn’t needed. Recurrences like T(n) = aT(n/b) + f(n) solve quickly via the Master Theorem.',
    ],
    howItWorks: [
      'Check trivial base case (e.g., n == 0 or n == 1).',
      'Halve problem parameter (fast exponentiation: xⁿ = (xⁿ/²)²).',
      'Combine results cleanly with O(1) or O(n) work.',
    ],
    invariants: ['Subproblems are strictly disjoint and smaller than the parent input.'],
    useCases: ['Merge Sort, Quick Sort, Binary Search, Fast Exponentiation (pow(x,n)), Closest Pair of Points, FFT.'],
    pitfalls: ['Making two recursive calls to identical half-problems instead of saving half = pow(x, n//2) and squaring it!'],
    complexity: { timeBest: 'O(log n) pow / O(n log n) sort', timeAverage: 'O(log n) / O(n log n)', timeWorst: 'O(log n) / O(n log n)', space: 'O(log n) stack' },
    code: {
      python: `def fast_pow(x, n):
    if n == 0:
        return 1
    half = fast_pow(x, n // 2)   # Divide in half once
    if n % 2 == 0:
        return half * half        # Combine O(1)
    return half * half * x`,
      typescript: `function fastPow(x: number, n: number): number {
  if (n === 0) return 1;
  const half = fastPow(x, Math.floor(n / 2));
  return n % 2 === 0 ? half * half : half * half * x;
}`,
      java: `static double fastPow(double x, long n) {
    if (n == 0) return 1;
    double half = fastPow(x, n / 2);
    return (n % 2 == 0) ? half * half : half * half * x;
}`,
      cpp: `double fastPow(double x, long long n) {
    if (n == 0) return 1;
    double half = fastPow(x, n / 2);
    return (n % 2 == 0) ? half * half : half * half * x;
}`,
    },
    flowchart: {
      viewBoxWidth: 500,
      viewBoxHeight: 330,
      nodes: [
        { id: 'start', label: 'fastPow(x, n)', type: 'start', x: 250, y: 36 },
        { id: 'base', label: 'n == 0?', type: 'decision', x: 250, y: 120, w: 135, h: 60 },
        { id: 'one', label: 'Return 1', type: 'end', x: 420, y: 120, w: 110, h: 42 },
        { id: 'half', label: 'half = fastPow(x, ⌊n/2⌋)', type: 'process', x: 250, y: 215, w: 205, h: 46 },
        { id: 'comb', label: 'Square (+ × x if odd)', type: 'end', x: 250, y: 300, w: 205, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'base' },
        { id: 'e2', from: 'base', to: 'one', label: 'Yes' },
        { id: 'e3', from: 'base', to: 'half', label: 'No' },
        { id: 'e4', from: 'half', to: 'comb' },
      ],
    },
    trace: [
      {
        title: 'Halve exponent: 2¹⁰ → 2⁵ → 2² → 2¹ → 2⁰',
        explanation: 'Instead of 10 multiplications, depth is only log₂(10) ≈ 4 calls.',
        nodeId: 'half',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [4], typescript: [3], java: [3], cpp: [3] },
        variables: { call: 'fastPow(2, 10)', depth: 4 },
        visual: {
          kind: 'callstack',
          frames: [
            { call: 'pow(2, 10)', state: 'waiting', note: 'half × half' },
            { call: 'pow(2, 5)', state: 'waiting', note: 'half × half × 2' },
            { call: 'pow(2, 2)', state: 'waiting', note: 'half × half' },
            { call: 'pow(2, 1)', state: 'active', note: 'half × half × 2' },
          ],
        },
      },
      {
        title: 'Unwind & square back up to 1024',
        explanation: '1 → 2 → 4 → 32 → 1024 computed in only 4 squarings!',
        nodeId: 'comb',
        edgeId: 'e4',
        codeLines: { python: [5, 6, 7], typescript: [4], java: [4], cpp: [4] },
        variables: { result: 1024 },
        visual: {
          kind: 'callstack',
          frames: [
            { call: 'pow(2, 10)', state: 'returning', note: '32 × 32 = 1024' },
          ],
        },
      },
    ],
    examples: [{ title: 'Master Theorem', input: 'T(n) = 2T(n/2) + O(n)', output: 'Θ(n log n)', walkthrough: 'Case 2 applies to Merge Sort.' }],
    relatedIds: ['merge-sort', 'quick-sort', 'binary-search'],
  },
  {
    id: 'dynamic-programming',
    slug: 'dynamic-programming',
    title: 'Dynamic Programming (1D & 2D)',
    category: 'paradigms',
    difficulty: 'Advanced',
    type: 'Technique',
    summary: 'Cache answers to overlapping subproblems (Memoization or Tabulation) to turn exponential searches into polynomial time.',
    mentalModel:
      'Think of writing intermediate answers in pencil inside a ledger grid so you never solve the exact same math sub-problem twice. If someone asks for 1 + 1 + 1 + 1 + 1 again, you just glance up at the previous row.',
    detailedExplanation: [
      'Dynamic Programming applies when a problem has both Optimal Substructure (best overall answer builds from best sub-answers) and Overlapping Subproblems (recursion revisits identical states repeatedly).',
      'Top-Down Memoization adds a cache dictionary to recursive code; Bottom-Up Tabulation fills a 1D or 2D table iteratively in dependency order (avoiding recursion overhead and allowing O(1) or O(n) space compression).',
      'Always follow the 4-step DP framework: (1) define dp[state] clearly in English, (2) write the recurrence transition, (3) seed base cases, (4) specify iteration order and final answer cell.',
    ],
    howItWorks: [
      'Create dp array of size amount + 1 filled with ∞ (sentinel impossible value).',
      'Base case: dp[0] = 0 coins needed to make amount 0.',
      'For each amount a from 1..target, try every coin c ≤ a: dp[a] = min(dp[a], 1 + dp[a − c]).',
      'Return dp[target] (or −1 if still ∞).',
    ],
    invariants: ['Before computing dp[a], every smaller state dp[0..a−1] already holds its globally optimal minimum coin count.'],
    useCases: ['0/1 Knapsack, Coin Change, Longest Common Subsequence (LCS), Edit Distance, House Robber, Stock Trading.'],
    pitfalls: ['Incorrect loop order in Coin Change (combinations vs permutations).', 'Forgetting to return −1 when dp[target] remains ∞.'],
    complexity: { timeBest: 'O(amount · coins)', timeAverage: 'O(amount · coins)', timeWorst: 'O(amount · coins)', space: 'O(amount)' },
    code: {
      python: `def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return dp[amount] if dp[amount] != float('inf') else -1`,
      typescript: `function coinChange(coins: number[], amount: number): number {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
      java: `static int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
      cpp: `int coinChange(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; ++a)
        for (int c : coins)
            if (c <= a) dp[a] = min(dp[a], 1 + dp[a - c]);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 360,
      nodes: [
        { id: 'start', label: 'dp[0]=0, others = ∞', type: 'start', x: 260, y: 36 },
        { id: 'loop', label: 'a ≤ amount?', type: 'decision', x: 260, y: 120, w: 145, h: 60 },
        { id: 'trans', label: 'dp[a] = min(dp[a], 1 + dp[a−c])', sublabel: 'For each coin c ≤ a', type: 'process', x: 260, y: 222, w: 235, h: 52 },
        { id: 'end', label: 'Return dp[amount]', type: 'end', x: 260, y: 320, w: 165, h: 42 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'loop' },
        { id: 'e2', from: 'loop', to: 'trans', label: 'Yes' },
        { id: 'eb', from: 'trans', to: 'loop', path: 'M 142 222 L 60 222 L 60 120 L 186 120', label: 'a++', labelX: 78, labelY: 170 },
        { id: 'e3', from: 'loop', to: 'end', path: 'M 334 120 L 455 120 L 455 320 L 344 320', label: 'Done', labelX: 432, labelY: 220 },
      ],
    },
    trace: [
      {
        title: 'Seed base case dp[0] = 0',
        explanation: 'Coins = [1, 3, 4], target = 6. Where greedy fails (4+1+1=3), DP finds 3+3=2!',
        nodeId: 'start',
        codeLines: { python: [2, 3], typescript: [2, 3], java: [2, 3, 4], cpp: [2, 3] },
        variables: { coins: '[1, 3, 4]', target: 6 },
        visual: {
          kind: 'grid',
          rows: 1,
          cols: 7,
          rowHeaders: ['dp'],
          colHeaders: ['0', '1', '2', '3', '4', '5', '6'],
          cells: [
            { r: 0, c: 0, val: '0', status: 'filled' },
            { r: 0, c: 1, val: '∞' }, { r: 0, c: 2, val: '∞' }, { r: 0, c: 3, val: '∞' },
            { r: 0, c: 4, val: '∞' }, { r: 0, c: 5, val: '∞' }, { r: 0, c: 6, val: '∞' },
          ],
        },
      },
      {
        title: 'Fill dp[1..5] bottom-up',
        explanation: 'dp[1]=1 (1), dp[2]=2 (1+1), dp[3]=1 (3), dp[4]=1 (4), dp[5]=2 (4+1).',
        nodeId: 'trans',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [4, 5, 6, 7], typescript: [4, 5, 6], java: [5, 6, 7], cpp: [4, 5, 6] },
        variables: { a: 5, 'dp[5]': 2 },
        visual: {
          kind: 'grid',
          rows: 1,
          cols: 7,
          rowHeaders: ['dp'],
          colHeaders: ['0', '1', '2', '3', '4', '5', '6'],
          cells: [
            { r: 0, c: 0, val: '0', status: 'filled' },
            { r: 0, c: 1, val: '1', status: 'filled' }, { r: 0, c: 2, val: '2', status: 'filled' },
            { r: 0, c: 3, val: '1', status: 'filled' }, { r: 0, c: 4, val: '1', status: 'filled' },
            { r: 0, c: 5, val: '2', status: 'active' }, { r: 0, c: 6, val: '∞' },
          ],
        },
      },
      {
        title: 'Compute dp[6] = min(1+dp[5], 1+dp[3], 1+dp[2])',
        explanation: '1 + dp[3] = 1 + 1 = 2 beats greedy’s 3 coins! Return 2.',
        nodeId: 'end',
        edgeId: 'e3',
        branch: 'Done',
        codeLines: { python: [7, 8], typescript: [6, 9], java: [7, 8], cpp: [6, 7] },
        variables: { 'dp[3]': 1, 'dp[6]': 2 },
        visual: {
          kind: 'grid',
          rows: 1,
          cols: 7,
          rowHeaders: ['dp'],
          colHeaders: ['0', '1', '2', '3', '4', '5', '6'],
          cells: [
            { r: 0, c: 0, val: '0', status: 'filled' },
            { r: 0, c: 1, val: '1', status: 'filled' }, { r: 0, c: 2, val: '2', status: 'dependency' },
            { r: 0, c: 3, val: '1', status: 'dependency' }, { r: 0, c: 4, val: '1', status: 'filled' },
            { r: 0, c: 5, val: '2', status: 'dependency' }, { r: 0, c: 6, val: '2', status: 'path' },
          ],
          caption: 'Dependencies dp[2], dp[3], dp[5] → optimal answer dp[6] = 2 (3 + 3)',
        },
      },
    ],
    examples: [{ title: '0/1 Knapsack', input: 'weights, values, cap W', output: 'Max value', walkthrough: '2D dp[i][w] = max(skip item, val + dp[i−1][w−wt]).' }],
    relatedIds: ['recursion-call-stack', 'greedy', 'backtracking'],
  },
];
