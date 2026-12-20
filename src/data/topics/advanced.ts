import { DSATopic } from '../../types/dsa';

export const ADVANCED_TOPICS: DSATopic[] = [
  {
    id: 'lru-cache',
    slug: 'lru-cache',
    title: 'LRU Cache',
    category: 'advanced',
    difficulty: 'Advanced',
    type: 'Data Structure',
    summary: 'Combine a Hash Map and Doubly Linked List for strict O(1) get, put, promotion, and least-recently-used eviction.',
    mentalModel:
      'Think of a tiny desk holding at most k books. Every time you open a book, move it to the right edge ("most recent"). When the desk is full and a new book arrives, slide the leftmost forgotten book off the edge.',
    detailedExplanation: [
      'Neither structure alone suffices: a Hash Map gives O(1) lookup but forgets recency order; a Doubly Linked List tracks recency order with O(1) node moves but takes O(n) to find a key.',
      'Combining them solves both: map[key] points directly to the doubly linked node. On get(key) or put(key), unlink the node and insert right before the dummy MRU tail in O(1). When capacity overflows, evict the node immediately after the dummy LRU head.',
    ],
    howItWorks: [
      'Keep dummy head (LRU side) and dummy tail (MRU side) linked together.',
      'get(k): if missing return −1; else unlink node, move to MRU tail, return val.',
      'put(k, v): update & promote if exists; else insert at MRU tail and if size > cap, delete head.next from both list and map.',
    ],
    invariants: ['Nodes sit strictly ordered from Least Recently Used (head.next) to Most Recently Used (tail.prev).'],
    useCases: ['OS page replacement caches, CPU cache policies, database buffer pools, CDN edge caching, and web API caches.'],
    pitfalls: ['Forgetting to delete the evicted node’s key from the Hash Map (memory leak + stale hits).'],
    complexity: { timeBest: 'O(1) get / put', timeAverage: 'O(1) get / put', timeWorst: 'O(1) get / put', space: 'O(capacity)' },
    code: {
      python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, cap):
        self.cap = cap
        self.od = OrderedDict()

    def get(self, key):
        if key not in self.od:
            return -1
        self.od.move_to_end(key)      # Mark MRU
        return self.od[key]

    def put(self, key, value):
        if key in self.od:
            self.od.move_to_end(key)
        self.od[key] = value
        if len(self.od) > self.cap:
            self.od.popitem(last=False)  # Evict LRU`,
      typescript: `class LRUCache {
  private map = new Map<number, number>();
  constructor(private cap: number) {}

  get(key: number): number {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key)!;
    this.map.delete(key);
    this.map.set(key, val);   // Move to MRU end
    return val;
  }
  put(key: number, value: number): void {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.cap) {
      const lruKey = this.map.keys().next().value!;
      this.map.delete(lruKey);
    }
  }
}`,
      java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;
    LRUCache(int cap) { super(cap, 0.75f, true); this.cap = cap; }
    public int get(int key) { return super.getOrDefault(key, -1); }
    protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
        return size() > cap;
    }
}`,
      cpp: `class LRUCache {
    int cap;
    list<pair<int,int>> dll;
    unordered_map<int, list<pair<int,int>>::iterator> mp;
public:
    LRUCache(int c) : cap(c) {}
    int get(int k) {
        if (!mp.count(k)) return -1;
        dll.splice(dll.end(), dll, mp[k]);
        return mp[k]->second;
    }
};`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'put(key, val)', type: 'start', x: 260, y: 36 },
        { id: 'exists', label: 'Key in HashMap?', type: 'decision', x: 260, y: 120, w: 165, h: 62 },
        { id: 'move', label: 'Update & move node to MRU', type: 'process', x: 105, y: 222, w: 175, h: 48 },
        { id: 'ins', label: 'Insert at MRU tail', type: 'process', x: 405, y: 222, w: 160, h: 48 },
        { id: 'evict', label: 'If size > cap: Evict LRU head', type: 'end', x: 260, y: 315, w: 230, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'exists' },
        { id: 'e2', from: 'exists', to: 'move', label: 'Yes' },
        { id: 'e3', from: 'exists', to: 'ins', label: 'No' },
        { id: 'e4', from: 'move', to: 'evict' },
        { id: 'e5', from: 'ins', to: 'evict' },
      ],
    },
    trace: [
      {
        title: 'Cache full (cap=3): [A, B, C]',
        explanation: 'Order from LRU (left) to MRU (right). Access get(A) promotes A to MRU end.',
        nodeId: 'move',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [11, 12], typescript: [8, 9], java: [4], cpp: [9] },
        variables: { op: 'get(A)', cap: 3 },
        visual: {
          kind: 'linkedlist',
          doubly: true,
          nodes: [{ id: 'b', value: 'B' }, { id: 'c', value: 'C' }, { id: 'a', value: 'A', status: 'found' }],
          pointers: [{ label: 'LRU', nodeIndex: 0, color: 'amber' }, { label: 'MRU', nodeIndex: 2, color: 'green' }],
          caption: 'A moved to MRU tail in O(1)',
        },
      },
      {
        title: 'put(D) overflows → evict LRU (B)!',
        explanation: 'Insert D at MRU; capacity exceeded (4 > 3), so unlink B from both list and map.',
        nodeId: 'evict',
        edgeId: 'e5',
        codeLines: { python: [18, 19], typescript: [15, 16, 17], java: [6], cpp: [9] },
        variables: { op: 'put(D)', evicted: 'B' },
        visual: {
          kind: 'linkedlist',
          doubly: true,
          nodes: [{ id: 'c', value: 'C', status: 'active' }, { id: 'a', value: 'A' }, { id: 'd', value: 'D', status: 'new' }],
          pointers: [{ label: 'LRU', nodeIndex: 0, color: 'amber' }, { label: 'MRU', nodeIndex: 2, color: 'green' }],
          caption: 'Evicted B; cache now holds [C, A, D]',
        },
      },
    ],
    examples: [{ title: 'Capacity 2 Trace', input: 'put(1,1), put(2,2), get(1), put(3,3)', output: 'Evicts key 2', walkthrough: 'get(1) refreshed 1, leaving 2 as the oldest.' }],
    relatedIds: ['hash-tables', 'linked-lists'],
  },
  {
    id: 'kmp-string-matching',
    slug: 'kmp-string-matching',
    title: 'KMP String Matching',
    category: 'advanced',
    difficulty: 'Advanced',
    type: 'Algorithm',
    summary: 'Search for a pattern inside text in guaranteed O(n + m) time by never rewinding the text pointer.',
    mentalModel:
      'Think of matching a musical chorus against a song: when a note fails halfway through, you don’t restart from the very beginning—you remember which overlapping prefix of the chorus already matched and keep marching forward.',
    detailedExplanation: [
      'Naive substring matching resets both pointers on mismatch, hitting O(n · m) worst-case on repetitive strings like "AAAAAB" inside "AAAAAAAAAAB".',
      'Knuth-Morris-Pratt (KMP) precomputes an LPS (Longest Proper Prefix which is also a Suffix) array for the pattern in O(m). On mismatch at pattern index j, KMP jumps j = lps[j − 1] while NEVER moving the text index i backward.',
    ],
    howItWorks: [
      'Build LPS array of length m where lps[k] = longest proper prefix == suffix of pat[0..k].',
      'Compare text[i] with pat[j]. On match, increment both i and j.',
      'When j == m, report match at i − m and continue via j = lps[j − 1].',
      'On mismatch: if j > 0, jump j = lps[j − 1]; else increment i.',
    ],
    invariants: ['Text index i moves strictly forward—guaranteed O(n + m) worst-case time.'],
    useCases: ['Text editors Ctrl+F, DNA sequence scanning, intrusion detection systems, and compiler lexers.'],
    pitfalls: ['Off-by-one error setting j = lps[j] instead of lps[j − 1] on mismatch.'],
    complexity: { timeBest: 'O(n + m)', timeAverage: 'O(n + m)', timeWorst: 'O(n + m)', space: 'O(m)' },
    code: {
      python: `def kmp_search(text, pat):
    lps = build_lps(pat)
    i = j = 0
    hits = []
    while i < len(text):
        if text[i] == pat[j]:
            i += 1; j += 1
            if j == len(pat):
                hits.append(i - j)
                j = lps[j - 1]
        elif j > 0:
            j = lps[j - 1]  # Smart fallback!
        else:
            i += 1
    return hits`,
      typescript: `function kmpSearch(text: string, pat: string): number[] {
  const lps = buildLPS(pat), hits: number[] = [];
  let i = 0, j = 0;
  while (i < text.length) {
    if (text[i] === pat[j]) {
      i++; j++;
      if (j === pat.length) { hits.push(i - j); j = lps[j - 1]; }
    } else if (j > 0) j = lps[j - 1];
    else i++;
  }
  return hits;
}`,
      java: `static List<Integer> kmpSearch(String text, String pat) {
    int[] lps = buildLPS(pat);
    List<Integer> hits = new ArrayList<>();
    int i = 0, j = 0;
    while (i < text.length()) {
        if (text.charAt(i) == pat.charAt(j)) {
            i++; j++;
            if (j == pat.length()) { hits.add(i - j); j = lps[j - 1]; }
        } else if (j > 0) j = lps[j - 1];
        else i++;
    }
    return hits;
}`,
      cpp: `vector<int> kmpSearch(const string& text, const string& pat) {
    auto lps = buildLPS(pat); vector<int> hits;
    size_t i = 0, j = 0;
    while (i < text.size()) {
        if (text[i] == pat[j]) {
            i++; j++;
            if (j == pat.size()) { hits.push_back(i - j); j = lps[j - 1]; }
        } else if (j > 0) j = lps[j - 1];
        else i++;
    }
    return hits;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Build LPS[] for pattern', type: 'start', x: 260, y: 36 },
        { id: 'eq', label: 'text[i] == pat[j]?', type: 'decision', x: 260, y: 128, w: 165, h: 64 },
        { id: 'adv', label: 'i++; j++ (record if j==m)', type: 'process', x: 100, y: 235, w: 175, h: 48 },
        { id: 'fb', label: 'j = lps[j−1] (or i++)', type: 'process', x: 410, y: 235, w: 165, h: 48 },
        { id: 'end', label: 'Return match indices', type: 'end', x: 260, y: 318 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'eq' },
        { id: 'e2', from: 'eq', to: 'adv', label: 'Match' },
        { id: 'e3', from: 'eq', to: 'fb', label: 'Mismatch' },
        { id: 'e4', from: 'adv', to: 'end' },
        { id: 'e5', from: 'fb', to: 'end' },
      ],
    },
    trace: [
      {
        title: 'Pattern "ABABC" → LPS = [0, 0, 1, 2, 0]',
        explanation: 'At index 3 ("ABAB"), longest prefix == suffix is "AB" (length 2).',
        nodeId: 'start',
        codeLines: { python: [2], typescript: [2], java: [2], cpp: [2] },
        variables: { pattern: 'ABABC', lps: '[0, 0, 1, 2, 0]' },
        visual: {
          kind: 'array',
          values: ['A', 'B', 'A', 'B', 'C'],
          secondaryArray: { label: 'LPS', values: [0, 0, 1, 2, 0], highlights: [2, 3] },
        },
      },
      {
        title: 'Mismatch at j=4 → jump j = lps[3] = 2',
        explanation: 'Zero rewind on text index i! Reuse already-matched "AB" and continue matching "C" at index 6.',
        nodeId: 'fb',
        edgeId: 'e3',
        branch: 'Mismatch',
        codeLines: { python: [11, 12], typescript: [8], java: [9], cpp: [8] },
        variables: { i: 4, j: '4 → 2' },
        visual: {
          kind: 'array',
          values: ['A', 'B', 'A', 'B', 'A', 'B', 'C'],
          compare: [4],
          found: [2, 3],
          caption: 'Matched prefix "AB" reused seamlessly without backtracking i',
        },
      },
    ],
    examples: [{ title: 'Find Occurrence', input: 'text="ABABABC", pat="ABABC"', output: '[2]', walkthrough: 'Matches at index 2 in strictly linear time.' }],
    relatedIds: ['strings', 'tries', 'two-pointers'],
  },
  {
    id: 'a-star',
    slug: 'a-star',
    title: 'A* Pathfinding',
    category: 'advanced',
    difficulty: 'Advanced',
    type: 'Algorithm',
    summary: 'Goal-directed heuristic search combining exact path cost g(n) with admissible estimate h(n) to find optimal paths dramatically faster than Dijkstra.',
    mentalModel:
      'Think of driving from Boston to New York: Dijkstra explores every highway equally in circles—even north into Maine! A* uses a compass (straight-line distance heuristic) to prioritize roads heading toward New York.',
    detailedExplanation: [
      'A* scores every frontier node by f(n) = g(n) + h(n), where g(n) is the known shortest distance traveled from the start and h(n) is a heuristic estimate to the goal (e.g., Manhattan distance on 4-way grids, Euclidean on open maps).',
      'Whenever h(n) is admissible (never overestimates the true remaining distance), A* is guaranteed to return the exact optimal shortest path while expanding far fewer nodes than Dijkstra.',
    ],
    howItWorks: [
      'Push start node with f = h(start, goal) to min-heap.',
      'Pop node with smallest f = g + h.',
      'If node == goal, reconstruct shortest path immediately.',
      'Relax neighbors using gNew = g + stepCost and fNew = gNew + h(neighbor, goal).',
    ],
    invariants: ['Admissible h(n) ≤ h*(n) guarantees the first time goal is popped, its path is globally optimal.'],
    useCases: ['Video game AI navigation, robotics motion planning, autonomous driving route search, and map routing.'],
    pitfalls: ['Using an overestimating heuristic breaks optimality (turns A* into faster-but-suboptimal Greedy Best-First Search).'],
    complexity: { timeBest: 'O(d) direct', timeAverage: 'O(E) heuristic-guided', timeWorst: 'O(bᵈ)', space: 'O(V)' },
    code: {
      python: `import heapq

def a_star(grid, start, goal):
    h = lambda p: abs(p[0]-goal[0]) + abs(p[1]-goal[1])
    pq = [(h(start), 0, start)]
    best_g = {start: 0}
    while pq:
        f, g, curr = heapq.heappop(pq)
        if curr == goal:
            return g
        for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
            nr, nc = curr[0]+dr, curr[1]+dc
            nxt = (nr, nc)
            if in_bounds(grid, nxt) and grid[nr][nc] == 0:
                if g + 1 < best_g.get(nxt, float('inf')):
                    best_g[nxt] = g + 1
                    heapq.heappush(pq, (g + 1 + h(nxt), g + 1, nxt))
    return -1`,
      typescript: `// f(n) = g(n) + h(n) where h = Manhattan distance
function manhattan(a: [number, number], b: [number, number]): number {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
}
// Pop node with lowest f-score from min-heap until curr === goal`,
      java: `static int manhattan(int r, int c, int gr, int gc) {
    return Math.abs(r - gr) + Math.abs(c - gc);
}
// PriorityQueue ordered by f = g + manhattan(r, c, gr, gc)`,
      cpp: `int manhattan(int r, int c, int gr, int gc) {
    return abs(r - gr) + abs(c - gc);
}
// priority_queue ordered by f = g + h`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Push (h(start), 0, start)', type: 'start', x: 260, y: 36 },
        { id: 'pop', label: 'Pop lowest f = g + h', type: 'process', x: 260, y: 120, w: 195, h: 46 },
        { id: 'goal', label: 'curr == goal?', type: 'decision', x: 260, y: 215, w: 150, h: 62 },
        { id: 'relax', label: 'Update neighbors (g + h)', type: 'process', x: 100, y: 215, w: 155, h: 46 },
        { id: 'end', label: 'Return optimal cost g', type: 'end', x: 425, y: 215, w: 145, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'pop' },
        { id: 'e2', from: 'pop', to: 'goal' },
        { id: 'e3', from: 'goal', to: 'end', label: 'Yes' },
        { id: 'e4', from: 'goal', to: 'relax', label: 'No' },
        { id: 'eb', from: 'relax', to: 'pop', path: 'M 100 192 L 100 120 L 160 120', label: 'Next', labelX: 112, labelY: 108 },
      ],
    },
    trace: [
      {
        title: 'Start at (0,0) heading to (2,3)',
        explanation: 'Wall blocks straight center path; A* evaluates f = g + h around the obstacle.',
        nodeId: 'relax',
        edgeId: 'e4',
        branch: 'No',
        codeLines: { python: [15, 16, 17], typescript: [2, 3], java: [2], cpp: [2] },
        variables: { start: '(0,0)', goal: '(2,3)', h: '5' },
        visual: {
          kind: 'grid',
          rows: 3,
          cols: 4,
          cells: [
            { r: 0, c: 0, val: 'S', status: 'path' }, { r: 0, c: 1, val: 'f=5', status: 'active' }, { r: 0, c: 2, val: '#', status: 'blocked' }, { r: 0, c: 3, val: '' },
            { r: 1, c: 0, val: 'f=5', status: 'active' }, { r: 1, c: 1, val: '', status: 'default' }, { r: 1, c: 2, val: '#', status: 'blocked' }, { r: 1, c: 3, val: '' },
            { r: 2, c: 0, val: '', status: 'default' }, { r: 2, c: 1, val: '', status: 'default' }, { r: 2, c: 2, val: '', status: 'default' }, { r: 2, c: 3, val: 'G', status: 'dependency' },
          ],
          caption: '# = wall obstacle · f = g + Manhattan distance',
        },
      },
      {
        title: 'Optimal route reaches Goal G in 5 steps',
        explanation: 'Shortest obstacle-avoiding path found while leaving top-right cell unexplored!',
        nodeId: 'end',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [9, 10], typescript: [5], java: [4], cpp: [4] },
        variables: { pathLength: 5, optimal: 'true' },
        visual: {
          kind: 'grid',
          rows: 3,
          cols: 4,
          cells: [
            { r: 0, c: 0, val: 'S', status: 'path' }, { r: 0, c: 1, val: '1', status: 'path' }, { r: 0, c: 2, val: '#', status: 'blocked' }, { r: 0, c: 3, val: '' },
            { r: 1, c: 0, val: '', status: 'default' }, { r: 1, c: 1, val: '2', status: 'path' }, { r: 1, c: 2, val: '#', status: 'blocked' }, { r: 1, c: 3, val: '' },
            { r: 2, c: 0, val: '', status: 'default' }, { r: 2, c: 1, val: '3', status: 'path' }, { r: 2, c: 2, val: '4', status: 'path' }, { r: 2, c: 3, val: 'G', status: 'path' },
          ],
          caption: 'Exact optimal path length = 5',
        },
      },
    ],
    examples: [{ title: 'Heuristic Choice', input: '4-dir vs 8-dir grid', output: 'Manhattan vs Chebyshev', walkthrough: 'Always match heuristic to legal movement rules so it stays admissible.' }],
    relatedIds: ['dijkstra', 'bfs', 'heaps'],
  },
  {
    id: 'monotonic-stack',
    slug: 'monotonic-stack',
    title: 'Monotonic Stack',
    category: 'advanced',
    difficulty: 'Intermediate',
    type: 'Technique',
    summary: 'Maintain a strictly increasing or decreasing stack to resolve "Next Greater / Smaller Element" queries in O(n).',
    mentalModel:
      'Think of people standing in a row facing right waiting to spot the first taller person ahead. Whenever someone taller arrives, they instantly answer the question for every shorter waiting person behind them.',
    detailedExplanation: [
      'A naive nested loop finds the Next Greater Element for every index in O(n²). A monotonic stack keeps indices whose answers are not yet found in strictly decreasing value order.',
      'When a larger value arrives, pop every smaller waiting index and record its answer immediately. Because every index is pushed once and popped at most once, the entire algorithm runs in strictly amortized O(n) time!',
    ],
    howItWorks: [
      'Initialize answer array filled with −1 (or 0) and an empty index stack.',
      'Scan indices i from 0..n−1.',
      'While stack is non-empty and nums[i] > nums[stack.top]: pop idx and set ans[idx] = i − idx (or nums[i]).',
      'Push i onto the stack.',
    ],
    invariants: ['Values indexed by the stack stay strictly decreasing from bottom to top.'],
    useCases: ['Daily Temperatures, Next Greater Element, Stock Span, Largest Rectangle in Histogram, Trapping Rain Water.'],
    pitfalls: ['Storing raw values instead of indices (indices give you both the value AND the distance i − idx!).'],
    complexity: { timeBest: 'O(n)', timeAverage: 'O(n)', timeWorst: 'O(n)', space: 'O(n)' },
    code: {
      python: `def daily_temperatures(temps):
    res = [0] * len(temps)
    stack = []  # Monotonic decreasing indices
    for i, t in enumerate(temps):
        while stack and t > temps[stack[-1]]:
            prev = stack.pop()
            res[prev] = i - prev
        stack.append(i)
    return res`,
      typescript: `function dailyTemperatures(temps: number[]): number[] {
  const res = new Array(temps.length).fill(0);
  const stack: number[] = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop()!;
      res[prev] = i - prev;
    }
    stack.push(i);
  }
  return res;
}`,
      java: `static int[] dailyTemperatures(int[] temps) {
    int[] res = new int[temps.length];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < temps.length; i++) {
        while (!st.isEmpty() && temps[i] > temps[st.peek()]) {
            int prev = st.pop();
            res[prev] = i - prev;
        }
        st.push(i);
    }
    return res;
}`,
      cpp: `vector<int> dailyTemperatures(const vector<int>& temps) {
    vector<int> res(temps.size(), 0), st;
    for (int i = 0; i < (int)temps.size(); ++i) {
        while (!st.empty() && temps[i] > temps[st.back()]) {
            int prev = st.back(); st.pop_back();
            res[prev] = i - prev;
        }
        st.push_back(i);
    }
    return res;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Scan index i', type: 'start', x: 260, y: 36 },
        { id: 'cond', label: 't > temps[top]?', type: 'decision', x: 260, y: 126, w: 165, h: 64 },
        { id: 'pop', label: 'prev = pop(); res[prev] = i − prev', type: 'process', x: 98, y: 225, w: 195, h: 46 },
        { id: 'push', label: 'stack.push(i)', type: 'process', x: 400, y: 225, w: 145, h: 46 },
        { id: 'end', label: 'Return res[]', type: 'end', x: 260, y: 315 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'pop', label: 'Warmer!' },
        { id: 'eb', from: 'pop', to: 'cond', path: 'M 98 202 L 98 126 L 176 126', label: 'Check next', labelX: 112, labelY: 114 },
        { id: 'e3', from: 'cond', to: 'push', label: 'No' },
        { id: 'e4', from: 'push', to: 'end' },
      ],
    },
    trace: [
      {
        title: 'Day 0..2: stack waits [73, 71, 69]',
        explanation: 'Temperatures strictly decrease, so indices 0, 1, 2 wait on the stack.',
        nodeId: 'push',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [8], typescript: [9], java: [9], cpp: [8] },
        variables: { stack: '[0(73), 1(71), 2(69)]' },
        visual: {
          kind: 'stackqueue',
          mode: 'stack',
          items: [{ value: '0: 73°' }, { value: '1: 71°' }, { value: '2: 69°', status: 'active' }],
          caption: 'Strictly decreasing waiting temperatures',
        },
      },
      {
        title: 'Day 3 (75°): pops ALL three!',
        explanation: '75° beats 69° (wait 1), 71° (wait 2), and 73° (wait 3)! Result = [3, 2, 1, 0].',
        nodeId: 'pop',
        edgeId: 'e2',
        branch: 'Warmer!',
        codeLines: { python: [5, 6, 7], typescript: [5, 6, 7], java: [5, 6, 7], cpp: [4, 5, 6] },
        variables: { i: 3, t: 75, res: '[3, 2, 1, 0]' },
        visual: {
          kind: 'array',
          values: [73, 71, 69, 75],
          found: [3],
          secondaryArray: { label: 'Wait days', values: [3, 2, 1, 0], highlights: [0, 1, 2] },
          caption: 'Single O(n) pass resolves all waiting days',
        },
      },
    ],
    examples: [{ title: 'Largest Rectangle in Histogram', input: '[2,1,5,6,2,3]', output: '10', walkthrough: 'Increasing stack computes width instantly whenever a shorter bar pops a taller bar.' }],
    relatedIds: ['stacks', 'sliding-window', 'queues-deques'],
  },
];
