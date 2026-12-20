import { DSATopic } from '../../types/dsa';

export const GRAPHS_TOPICS: DSATopic[] = [
  {
    id: 'graph-representations',
    slug: 'graph-representations',
    title: 'Graph Representations',
    category: 'graphs',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'Model networks of vertices and edges using Adjacency Lists (sparse) or Adjacency Matrices (dense).',
    mentalModel:
      'Think of an airline route map. An adjacency list is a personal page per airport listing only direct flights; an adjacency matrix is a giant mileage grid listing every pair of airports (mostly empty).',
    detailedExplanation: [
      'A graph G = (V, E) connects vertices V with directed or undirected, weighted or unweighted edges E.',
      'Adjacency Lists map each vertex to a list of neighbors. They use O(V + E) memory and iterate over actual neighbors directly—ideal for real-world sparse graphs (social networks, maps, web links).',
      'Adjacency Matrices use a V × V grid where matrix[u][v] stores edge presence or weight. They support O(1) edge existence checks at the cost of O(V²) space.',
    ],
    howItWorks: [
      'Decide directed vs undirected (add both (u→v) and (v→u) for undirected).',
      'Build an empty list for each vertex 0..V−1.',
      'Loop over each edge (u, v) and append v to adj[u].',
    ],
    invariants: [
      'In an undirected graph, sum of all adjacency list lengths equals 2|E|.',
      'In a directed graph, sum of out-degrees equals |E|.',
    ],
    useCases: ['Road maps, dependency graphs, social graphs, and recommendation networks.'],
    pitfalls: ['Using an adjacency matrix when V = 100,000 causes out-of-memory errors (10¹⁰ cells!).'],
    complexity: {
      timeBest: 'O(1) matrix edge check',
      timeAverage: 'O(V + E) list build',
      timeWorst: 'O(V²) matrix space',
      space: 'O(V + E) list / O(V²) matrix',
    },
    code: {
      python: `def build_adj_list(n, edges, directed=False):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        if not directed:
            adj[v].append(u)
    return adj`,
      typescript: `function buildAdjList(n: number, edges: [number, number][], directed = false): number[][] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    if (!directed) adj[v].push(u);
  }
  return adj;
}`,
      java: `static List<List<Integer>> buildAdjList(int n, int[][] edges, boolean directed) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        if (!directed) adj.get(e[1]).add(e[0]);
    }
    return adj;
}`,
      cpp: `vector<vector<int>> buildAdjList(int n, const vector<pair<int,int>>& edges, bool directed = false) {
    vector<vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        if (!directed) adj[v].push_back(u);
    }
    return adj;
}`,
    },
    flowchart: {
      viewBoxWidth: 500,
      viewBoxHeight: 330,
      nodes: [
        { id: 'start', label: 'Create V empty lists', type: 'start', x: 250, y: 36 },
        { id: 'loop', label: 'Next edge (u, v)?', type: 'decision', x: 250, y: 128, w: 160, h: 66 },
        { id: 'add', label: 'adj[u].append(v)', sublabel: 'Mirror if undirected', type: 'process', x: 250, y: 235, w: 185, h: 48 },
        { id: 'end', label: 'Return adj list', type: 'end', x: 420, y: 128, w: 118, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'loop' },
        { id: 'e2', from: 'loop', to: 'end', label: 'Done' },
        { id: 'e3', from: 'loop', to: 'add', label: 'Yes' },
        { id: 'eb', from: 'add', to: 'loop', path: 'M 157 235 L 70 235 L 70 128 L 168 128', label: 'Next', labelX: 85, labelY: 180 },
      ],
    },
    trace: [
      {
        title: 'Add edges into adjacency list',
        explanation: 'Edges (0,1), (0,2), (1,3), (2,3) build a sparse 4-node graph in O(V + E) memory.',
        nodeId: 'add',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [3, 4, 5, 6], typescript: [3, 4, 5], java: [4, 5, 6], cpp: [3, 4, 5] },
        variables: { V: 4, E: 4, space: 'O(V + E)' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: '0', label: '0', x: 100, y: 100, status: 'active' },
            { id: '1', label: '1', x: 210, y: 45, status: 'frontier' },
            { id: '2', label: '2', x: 210, y: 155, status: 'frontier' },
            { id: '3', label: '3', x: 320, y: 100 },
          ],
          edges: [
            { from: '0', to: '1', status: 'selected' }, { from: '0', to: '2', status: 'selected' },
            { from: '1', to: '3' }, { from: '2', to: '3' },
          ],
          auxList: { label: 'adj[0]', items: ['1', '2'] },
        },
      },
      {
        title: 'Graph ready for traversal',
        explanation: 'All edges stored cleanly; ready for BFS, DFS, or shortest-path algorithms.',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'Done',
        codeLines: { python: [7], typescript: [7], java: [8], cpp: [7] },
        variables: { status: 'Complete' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: '0', label: '0', x: 100, y: 100, status: 'final' },
            { id: '1', label: '1', x: 210, y: 45, status: 'final' },
            { id: '2', label: '2', x: 210, y: 155, status: 'final' },
            { id: '3', label: '3', x: 320, y: 100, status: 'final' },
          ],
          edges: [
            { from: '0', to: '1', status: 'selected' }, { from: '0', to: '2', status: 'selected' },
            { from: '1', to: '3', status: 'selected' }, { from: '2', to: '3', status: 'selected' },
          ],
        },
      },
    ],
    examples: [{ title: 'Undirected Triangle', input: 'n=3, [(0,1),(1,2),(2,0)]', output: '{0:[1,2], 1:[0,2], 2:[0,1]}', walkthrough: 'Every edge appears in both endpoint lists.' }],
    relatedIds: ['bfs', 'dfs', 'dijkstra'],
  },
  {
    id: 'bfs',
    slug: 'bfs',
    title: 'Breadth-First Search (BFS)',
    category: 'graphs',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Explore a graph wave-by-wave using a FIFO Queue, guaranteeing shortest path in unweighted graphs.',
    mentalModel:
      'Think of dropping a pebble into a still pond. Ripples expand evenly outward—every node 1 hop away is reached before any node 2 hops away.',
    detailedExplanation: [
      'BFS starts from a source vertex, places it in a FIFO queue, and marks it visited immediately at enqueue time so no vertex is queued twice.',
      'Because every edge has unit cost (1 hop), BFS always discovers vertices in strictly non-decreasing order of distance from the source—guaranteeing the shortest path on unweighted graphs.',
    ],
    howItWorks: [
      'Push source into Queue and add to visited set.',
      'Dequeue front node u and process it.',
      'For each neighbor v of u: if v is unvisited, mark visited immediately and enqueue v.',
      'Repeat until Queue empties.',
    ],
    invariants: ['Queue holds vertices at distance d followed by distance d + 1.', 'Marking visited on enqueue prevents duplicate processing and infinite cycles.'],
    useCases: ['Shortest path in unweighted mazes/grids, degrees of separation, web crawling, and level-order tree traversal.'],
    pitfalls: ['Marking visited on dequeue instead of enqueue causes exponential duplicate enqueues on dense graphs.', 'Using BFS on weighted graphs with unequal costs (use Dijkstra instead).'],
    complexity: { timeBest: 'O(1)', timeAverage: 'O(V + E)', timeWorst: 'O(V + E)', space: 'O(V)' },
    code: {
      python: `from collections import deque

def bfs(adj, start):
    visited = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                visited.add(v)
                q.append(v)
    return order`,
      typescript: `function bfs(adj: number[][], start: number): number[] {
  const visited = new Set([start]);
  const q = [start];
  const order: number[] = [];
  let head = 0;
  while (head < q.length) {
    const u = q[head++];
    order.push(u);
    for (const v of adj[u]) {
      if (!visited.has(v)) {
        visited.add(v);
        q.push(v);
      }
    }
  }
  return order;
}`,
      java: `static List<Integer> bfs(List<List<Integer>> adj, int start) {
    Set<Integer> vis = new HashSet<>(List.of(start));
    Deque<Integer> q = new ArrayDeque<>(List.of(start));
    List<Integer> order = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.pollFirst();
        order.add(u);
        for (int v : adj.get(u)) {
            if (vis.add(v)) q.addLast(v);
        }
    }
    return order;
}`,
      cpp: `vector<int> bfs(const vector<vector<int>>& adj, int start) {
    vector<bool> vis(adj.size(), false);
    queue<int> q; q.push(start); vis[start] = true;
    vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (!vis[v]) { vis[v] = true; q.push(v); }
        }
    }
    return order;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 370,
      nodes: [
        { id: 'start', label: 'Enqueue start, mark visited', type: 'start', x: 260, y: 36 },
        { id: 'cond', label: 'Queue empty?', type: 'decision', x: 260, y: 122, w: 145, h: 62 },
        { id: 'pop', label: 'u = dequeue(); visit u', type: 'process', x: 260, y: 222, w: 185, h: 46 },
        { id: 'enq', label: 'Enqueue unvisited neighbors', sublabel: 'Mark visited now', type: 'process', x: 260, y: 310, w: 205, h: 48 },
        { id: 'end', label: 'Return order', type: 'end', x: 430, y: 122, w: 112, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'end', label: 'Yes' },
        { id: 'e3', from: 'cond', to: 'pop', label: 'No' },
        { id: 'e4', from: 'pop', to: 'enq' },
        { id: 'eb', from: 'enq', to: 'cond', path: 'M 157 310 L 60 310 L 60 122 L 186 122', label: 'Loop', labelX: 78, labelY: 220 },
      ],
    },
    trace: [
      {
        title: 'Seed Queue with source A',
        explanation: 'Start wave 0 at node A. Queue = [A], visited = {A}.',
        nodeId: 'start',
        codeLines: { python: [4, 5], typescript: [2, 3], java: [2, 3], cpp: [3] },
        variables: { queue: '[A]', visited: '{A}' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: 'd=0', x: 75, y: 100, status: 'frontier' },
            { id: 'B', label: 'B', x: 185, y: 42 },
            { id: 'C', label: 'C', x: 185, y: 158 },
            { id: 'D', label: 'D', x: 300, y: 42 },
            { id: 'E', label: 'E', x: 300, y: 158 },
          ],
          edges: [{ from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' }, { from: 'B', to: 'E' }],
          auxList: { label: 'Queue', items: ['A'] },
        },
      },
      {
        title: 'Dequeue A, discover wave 1 (B, C)',
        explanation: 'Neighbors B and C are 1 hop away. Mark both visited and enqueue.',
        nodeId: 'enq',
        edgeId: 'e4',
        codeLines: { python: [8, 9, 10, 11, 12, 13], typescript: [7, 8, 9, 10, 11, 12], java: [6, 7, 8, 9], cpp: [6, 7, 8, 9] },
        variables: { u: 'A', queue: '[B, C]' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: 'd=0', x: 75, y: 100, status: 'visited' },
            { id: 'B', label: 'B', sublabel: 'd=1', x: 185, y: 42, status: 'frontier' },
            { id: 'C', label: 'C', sublabel: 'd=1', x: 185, y: 158, status: 'frontier' },
            { id: 'D', label: 'D', x: 300, y: 42 },
            { id: 'E', label: 'E', x: 300, y: 158 },
          ],
          edges: [{ from: 'A', to: 'B', status: 'active' }, { from: 'A', to: 'C', status: 'active' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' }, { from: 'B', to: 'E' }],
          auxList: { label: 'Queue', items: ['B', 'C'] },
        },
      },
      {
        title: 'Dequeue B, discover D and E (d=2)',
        explanation: 'Enqueue D and E at distance 2. Mark visited immediately so C won’t re-queue E!',
        nodeId: 'enq',
        edgeId: 'eb',
        codeLines: { python: [10, 11, 12, 13], typescript: [9, 10, 11, 12], java: [8, 9], cpp: [8, 9] },
        variables: { u: 'B', queue: '[C, D, E]' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: 'd=0', x: 75, y: 100, status: 'visited' },
            { id: 'B', label: 'B', sublabel: 'd=1', x: 185, y: 42, status: 'visited' },
            { id: 'C', label: 'C', sublabel: 'd=1', x: 185, y: 158, status: 'frontier' },
            { id: 'D', label: 'D', sublabel: 'd=2', x: 300, y: 42, status: 'frontier' },
            { id: 'E', label: 'E', sublabel: 'd=2', x: 300, y: 158, status: 'frontier' },
          ],
          edges: [{ from: 'A', to: 'B', status: 'selected' }, { from: 'A', to: 'C', status: 'selected' }, { from: 'B', to: 'D', status: 'active' }, { from: 'C', to: 'E' }, { from: 'B', to: 'E', status: 'active' }],
          auxList: { label: 'Queue', items: ['C', 'D', 'E'] },
        },
      },
      {
        title: 'Finish C, D, E → BFS complete',
        explanation: 'All reachable vertices visited in exact shortest-hop order [A, B, C, D, E].',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [14], typescript: [16], java: [12], cpp: [12] },
        variables: { order: '[A, B, C, D, E]' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: 'd=0', x: 75, y: 100, status: 'final' },
            { id: 'B', label: 'B', sublabel: 'd=1', x: 185, y: 42, status: 'final' },
            { id: 'C', label: 'C', sublabel: 'd=1', x: 185, y: 158, status: 'final' },
            { id: 'D', label: 'D', sublabel: 'd=2', x: 300, y: 42, status: 'final' },
            { id: 'E', label: 'E', sublabel: 'd=2', x: 300, y: 158, status: 'final' },
          ],
          edges: [{ from: 'A', to: 'B', status: 'selected' }, { from: 'A', to: 'C', status: 'selected' }, { from: 'B', to: 'D', status: 'selected' }, { from: 'C', to: 'E' }, { from: 'B', to: 'E', status: 'selected' }],
          auxList: { label: 'Visited Order', items: ['A', 'B', 'C', 'D', 'E'] },
        },
      },
    ],
    examples: [{ title: 'Shortest Unweighted Path', input: 'A to E', output: '2 hops (A → B → E)', walkthrough: 'Distance tracked in dist[v] = dist[u] + 1.' }],
    relatedIds: ['dfs', 'dijkstra', 'queues-deques', 'a-star'],
  },
  {
    id: 'dfs',
    slug: 'dfs',
    title: 'Depth-First Search (DFS)',
    category: 'graphs',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Plunge as deep as possible down each branch using recursion or a Stack before backtracking.',
    mentalModel:
      'Think of exploring a hedge maze with a piece of chalk: pick a corridor and keep walking forward until you hit a dead end, then retrace steps only until an unexplored turn appears.',
    detailedExplanation: [
      'DFS explores graphs deeply along each branch before backtracking. It powers connected components, cycle detection, topological sort, bridge/articulation finding, and maze backtracking.',
      'In undirected graphs, seeing an already-visited neighbor other than your immediate parent proves a cycle. In directed graphs, use 3-color states (unvisited, visiting on current path, done) to distinguish real back-edge cycles from harmless cross edges.',
    ],
    howItWorks: [
      'Mark u visited and append u to output.',
      'For each neighbor v in adj[u], recurse immediately if v is unvisited.',
      'When all neighbors finish, backtrack automatically via the call stack.',
    ],
    invariants: ['Every vertex reachable from start is visited exactly once.', 'In recursive DFS, active stack frames form a simple path from start to u.'],
    useCases: ['Cycle detection, connected components, flood fill, topological sort, and strongly connected components (Tarjan/Kosaraju).'],
    pitfalls: ['Python default recursion limit (1000) can overflow on deep path graphs—use iterative stack when V is large.'],
    complexity: { timeBest: 'O(V + E)', timeAverage: 'O(V + E)', timeWorst: 'O(V + E)', space: 'O(V)' },
    code: {
      python: `def dfs(adj, u, visited, order):
    visited.add(u)
    order.append(u)
    for v in adj[u]:
        if v not in visited:
            dfs(adj, v, visited, order)`,
      typescript: `function dfs(adj: number[][], u: number, visited = new Set<number>(), order: number[] = []): number[] {
  visited.add(u);
  order.push(u);
  for (const v of adj[u]) {
    if (!visited.has(v)) {
      dfs(adj, v, visited, order);
    }
  }
  return order;
}`,
      java: `static void dfs(List<List<Integer>> adj, int u, boolean[] vis, List<Integer> order) {
    vis[u] = true;
    order.add(u);
    for (int v : adj.get(u)) {
        if (!vis[v]) dfs(adj, v, vis, order);
    }
}`,
      cpp: `void dfs(const vector<vector<int>>& adj, int u, vector<bool>& vis, vector<int>& order) {
    vis[u] = true;
    order.push_back(u);
    for (int v : adj[u]) {
        if (!vis[v]) dfs(adj, v, vis, order);
    }
}`,
    },
    flowchart: {
      viewBoxWidth: 500,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Enter dfs(u)', type: 'start', x: 250, y: 36 },
        { id: 'mark', label: 'Mark u visited & record', type: 'process', x: 250, y: 118, w: 190, h: 46 },
        { id: 'chk', label: 'Unvisited neighbor v?', type: 'decision', x: 250, y: 215, w: 175, h: 66 },
        { id: 'rec', label: 'Recurse dfs(v)', type: 'process', x: 95, y: 215, w: 125, h: 44 },
        { id: 'end', label: 'Backtrack / Return', type: 'end', x: 250, y: 312 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'mark' },
        { id: 'e2', from: 'mark', to: 'chk' },
        { id: 'e3', from: 'chk', to: 'rec', label: 'Yes' },
        { id: 'e4', from: 'chk', to: 'end', label: 'No' },
        { id: 'eb', from: 'rec', to: 'start', path: 'M 95 193 L 95 36 L 164 36', label: 'Dive', labelX: 112, labelY: 110 },
      ],
    },
    trace: [
      {
        title: 'Visit A, dive into B',
        explanation: 'Mark A visited, pick first neighbor B and plunge immediately.',
        nodeId: 'rec',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [2, 3, 6], typescript: [2, 3, 6], java: [2, 3, 5], cpp: [2, 3, 5] },
        variables: { stack: '[A, B]', order: '[A, B]' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', x: 75, y: 100, status: 'visited' },
            { id: 'B', label: 'B', x: 185, y: 42, status: 'active' },
            { id: 'C', label: 'C', x: 185, y: 158 },
            { id: 'D', label: 'D', x: 300, y: 42 },
            { id: 'E', label: 'E', x: 300, y: 158 },
          ],
          edges: [{ from: 'A', to: 'B', status: 'active' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }, { from: 'B', to: 'E' }, { from: 'C', to: 'E' }],
          auxList: { label: 'Order', items: ['A', 'B'] },
        },
      },
      {
        title: 'Plunge from B to D (dead end)',
        explanation: 'D has no unvisited neighbors. Backtrack to B, then visit E, then backtrack to A → C.',
        nodeId: 'end',
        edgeId: 'e4',
        branch: 'No',
        codeLines: { python: [4, 5, 6], typescript: [4, 5, 6], java: [4, 5], cpp: [4, 5] },
        variables: { order: '[A, B, D, E, C]' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', x: 75, y: 100, status: 'final' },
            { id: 'B', label: 'B', x: 185, y: 42, status: 'final' },
            { id: 'C', label: 'C', x: 185, y: 158, status: 'final' },
            { id: 'D', label: 'D', x: 300, y: 42, status: 'final' },
            { id: 'E', label: 'E', x: 300, y: 158, status: 'final' },
          ],
          edges: [{ from: 'A', to: 'B', status: 'selected' }, { from: 'A', to: 'C', status: 'selected' }, { from: 'B', to: 'D', status: 'selected' }, { from: 'B', to: 'E', status: 'selected' }, { from: 'C', to: 'E' }],
          auxList: { label: 'Order', items: ['A', 'B', 'D', 'E', 'C'] },
          caption: 'Depth-first order goes deep before exploring sibling C',
        },
      },
    ],
    examples: [{ title: 'Number of Islands', input: '2D grid of 1s and 0s', output: 'Count of components', walkthrough: 'Launch DFS flood fill from each unvisited land cell.' }],
    relatedIds: ['bfs', 'topological-sort', 'backtracking', 'stacks'],
  },
  {
    id: 'dijkstra',
    slug: 'dijkstra',
    title: "Dijkstra's Shortest Path",
    category: 'graphs',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Greedy priority-queue algorithm finding shortest paths from one source on graphs with non-negative edge weights.',
    mentalModel:
      'Think of water flowing outward through pipes of different lengths: you always lock in the closest city reached so far, because no detour through farther cities can ever get shorter (when all roads have positive length).',
    detailedExplanation: [
      'Dijkstra’s algorithm maintains tentative distances dist[v] (initialized to ∞, dist[src] = 0) and a min-heap ordered by distance.',
      'Each pop yields the closest unsettled vertex u. Because all edge weights are non-negative, dist[u] is permanently optimal. Relaxing outgoing edges (u → v with weight w) updates dist[v] = min(dist[v], dist[u] + w) whenever a shorter path is found.',
      'Note: Dijkstra fails on negative edge weights because a later negative edge could shrink an already-finalized vertex’s distance (use Bellman-Ford instead).',
    ],
    howItWorks: [
      'Set dist[src] = 0, all other dist = ∞; push (0, src) to min-heap.',
      'Pop (d, u); if d > dist[u], skip stale entry.',
      'For each edge (u, v, w): if d + w < dist[v], update dist[v] and push (dist[v], v).',
    ],
    invariants: ['When u is popped with d == dist[u], no shorter path to u exists (given all w ≥ 0).'],
    useCases: ['GPS navigation, IP routing (OSPF), network latency minimization, and game pathfinding.'],
    pitfalls: ['Applying Dijkstra to negative edge weights.', 'Forgetting to skip stale heap entries (d > dist[u]).'],
    complexity: { timeBest: 'O((V + E) log V)', timeAverage: 'O((V + E) log V)', timeWorst: 'O((V + E) log V)', space: 'O(V + E)' },
    code: {
      python: `import heapq

def dijkstra(adj, src):
    dist = {u: float('inf') for u in adj}
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # Skip stale entry
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      typescript: `function dijkstra(n: number, adj: [number, number][][], src: number): number[] {
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  const pq: [number, number][] = [[0, src]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]); // Use binary heap in production
    const [d, u] = pq.shift()!;
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.push([dist[v], v]);
      }
    }
  }
  return dist;
}`,
      java: `static int[] dijkstra(int n, List<int[]>[] adj, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    pq.offer(new int[]{0, src});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        if (cur[0] > dist[cur[1]]) continue;
        for (int[] e : adj[cur[1]]) {
            if (cur[0] + e[1] < dist[e[0]]) {
                dist[e[0]] = cur[0] + e[1];
                pq.offer(new int[]{dist[e[0]], e[0]});
            }
        }
    }
    return dist;
}`,
      cpp: `vector<int> dijkstra(int n, const vector<vector<pair<int,int>>>& adj, int src) {
    vector<int> dist(n, INT_MAX);
    dist[src] = 0;
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'dist[src] = 0; push (0, src)', type: 'start', x: 260, y: 36 },
        { id: 'empty', label: 'Min-Heap empty?', type: 'decision', x: 260, y: 120, w: 155, h: 62 },
        { id: 'pop', label: 'Pop min (d, u); skip if stale', type: 'process', x: 260, y: 215, w: 205, h: 46 },
        { id: 'relax', label: 'Relax: d + w < dist[v]?', sublabel: 'Update & push', type: 'decision', x: 260, y: 312, w: 195, h: 68 },
        { id: 'end', label: 'Return dist[]', type: 'end', x: 430, y: 120, w: 112, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'empty' },
        { id: 'e2', from: 'empty', to: 'end', label: 'Yes' },
        { id: 'e3', from: 'empty', to: 'pop', label: 'No' },
        { id: 'e4', from: 'pop', to: 'relax' },
        { id: 'eb', from: 'relax', to: 'empty', path: 'M 162 312 L 58 312 L 58 120 L 180 120', label: 'Next', labelX: 78, labelY: 220 },
      ],
    },
    trace: [
      {
        title: 'Pop A (d=0), relax B(4) & C(1)',
        explanation: 'Initialize dist[A]=0. Neighbors updated: B=4, C=1.',
        nodeId: 'relax',
        edgeId: 'e4',
        codeLines: { python: [8, 11, 12, 13, 14], typescript: [7, 9, 10, 11, 12], java: [8, 10, 11, 12, 13], cpp: [7, 9, 10, 11, 12] },
        variables: { u: 'A', 'dist[B]': 4, 'dist[C]': 1 },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: '0', x: 70, y: 100, status: 'final' },
            { id: 'B', label: 'B', sublabel: '4', x: 185, y: 42, status: 'frontier' },
            { id: 'C', label: 'C', sublabel: '1', x: 185, y: 158, status: 'frontier' },
            { id: 'D', label: 'D', sublabel: '∞', x: 310, y: 100 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, status: 'active' }, { from: 'A', to: 'C', weight: 1, status: 'active' },
            { from: 'C', to: 'B', weight: 2 }, { from: 'B', to: 'D', weight: 1 }, { from: 'C', to: 'D', weight: 5 },
          ],
          auxList: { label: 'Min-Heap', items: ['(1, C)', '(4, B)'] },
        },
      },
      {
        title: 'Pop C (d=1), improve B to 3!',
        explanation: 'Path A→C→B costs 1 + 2 = 3 < 4! Relax B down to 3 and D to 6.',
        nodeId: 'relax',
        edgeId: 'eb',
        codeLines: { python: [12, 13, 14], typescript: [10, 11, 12], java: [11, 12, 13], cpp: [10, 11, 12] },
        variables: { u: 'C', 'dist[B]': 3, 'dist[D]': 6 },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: '0', x: 70, y: 100, status: 'final' },
            { id: 'B', label: 'B', sublabel: '3', x: 185, y: 42, status: 'frontier' },
            { id: 'C', label: 'C', sublabel: '1', x: 185, y: 158, status: 'final' },
            { id: 'D', label: 'D', sublabel: '6', x: 310, y: 100, status: 'frontier' },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, status: 'rejected' }, { from: 'A', to: 'C', weight: 1, status: 'selected' },
            { from: 'C', to: 'B', weight: 2, status: 'active' }, { from: 'B', to: 'D', weight: 1 }, { from: 'C', to: 'D', weight: 5, status: 'active' },
          ],
          auxList: { label: 'Min-Heap', items: ['(3, B)', '(4, B stale)', '(6, D)'] },
        },
      },
      {
        title: 'Pop B (d=3), finalize D = 4!',
        explanation: 'Path A→C→B→D costs 3 + 1 = 4 < 6. Final optimal distances: A=0, C=1, B=3, D=4.',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [15], typescript: [15], java: [17], cpp: [16] },
        variables: { dist: '{A:0, C:1, B:3, D:4}' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: '0', x: 70, y: 100, status: 'final' },
            { id: 'B', label: 'B', sublabel: '3', x: 185, y: 42, status: 'final' },
            { id: 'C', label: 'C', sublabel: '1', x: 185, y: 158, status: 'final' },
            { id: 'D', label: 'D', sublabel: '4', x: 310, y: 100, status: 'final' },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4 }, { from: 'A', to: 'C', weight: 1, status: 'selected' },
            { from: 'C', to: 'B', weight: 2, status: 'selected' }, { from: 'B', to: 'D', weight: 1, status: 'selected' }, { from: 'C', to: 'D', weight: 5 },
          ],
          caption: 'Shortest path A → C → B → D with total weight 4',
        },
      },
    ],
    examples: [{ title: 'Network Delay Time', input: 'Weighted directed graph', output: 'max(dist)', walkthrough: 'Run Dijkstra from source node; return −1 if any node stays ∞.' }],
    relatedIds: ['heaps', 'bellman-ford', 'a-star', 'bfs'],
  },
  {
    id: 'bellman-ford',
    slug: 'bellman-ford',
    title: 'Bellman-Ford & Floyd-Warshall',
    category: 'graphs',
    difficulty: 'Advanced',
    type: 'Algorithm',
    summary: 'Handle negative edge weights, detect negative cycles (Bellman-Ford), or compute all-pairs shortest paths (Floyd-Warshall).',
    mentalModel:
      'Instead of greedily locking in cities like Dijkstra, Bellman-Ford patiently checks every road V − 1 times so even negative-toll shortcuts ripple through the entire network.',
    detailedExplanation: [
      'Bellman-Ford relaxes all E edges V − 1 times. Because any simple shortest path contains at most V − 1 edges, all distances converge after V − 1 rounds—even with negative edge weights. A final Vth pass detecting further improvement proves a negative-weight cycle.',
      'Floyd-Warshall is a clean 3-loop DP algorithm computing shortest paths between EVERY pair (i, j) by gradually allowing intermediate vertices k = 0..V−1 in O(V³) time.',
    ],
    howItWorks: [
      'Set dist[src] = 0, others = ∞.',
      'Repeat V − 1 times: relax every edge (u, v, w).',
      'Run one extra pass: if any edge can still relax, a negative cycle exists.',
    ],
    invariants: ['After iteration i, dist[v] is optimal among all paths using at most i edges.'],
    useCases: ['Currency arbitrage detection (negative log-rate cycles), RIP routing, and small-graph all-pairs distance tables.'],
    pitfalls: ['Running V − 1 iterations without guarding dist[u] != ∞ (causes overflow/invalid propagation).'],
    complexity: { timeBest: 'O(V · E)', timeAverage: 'O(V · E)', timeWorst: 'O(V · E) / O(V³) FW', space: 'O(V) / O(V²) FW' },
    code: {
      python: `def bellman_ford(n, edges, src):
    dist = [float('inf')] * n
    dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] != float('inf') and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    # Check for negative-weight cycle
    for u, v, w in edges:
        if dist[u] != float('inf') and dist[u] + w < dist[v]:
            return None  # Negative cycle detected
    return dist`,
      typescript: `function bellmanFord(n: number, edges: [number, number, number][], src: number): number[] | null {
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  for (let i = 0; i < n - 1; i++) {
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) return null;
  }
  return dist;
}`,
      java: `static int[] bellmanFord(int n, int[][] edges, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE / 2);
    dist[src] = 0;
    for (int i = 0; i < n - 1; i++)
        for (int[] e : edges)
            if (dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
    for (int[] e : edges)
        if (dist[e[0]] + e[2] < dist[e[1]]) return null;
    return dist;
}`,
      cpp: `optional<vector<int>> bellmanFord(int n, const vector<array<int,3>>& edges, int src) {
    const int INF = 1e9;
    vector<int> dist(n, INF); dist[src] = 0;
    for (int i = 0; i < n - 1; ++i)
        for (auto [u, v, w] : edges)
            if (dist[u] < INF && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    for (auto [u, v, w] : edges)
        if (dist[u] < INF && dist[u] + w < dist[v]) return nullopt;
    return dist;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'dist[src] = 0, others = ∞', type: 'start', x: 260, y: 36 },
        { id: 'pass', label: 'Relax all E edges (V−1×)', type: 'process', x: 260, y: 122, w: 205, h: 48 },
        { id: 'cycle', label: 'Any edge still relaxes?', type: 'decision', x: 260, y: 222, w: 185, h: 66 },
        { id: 'neg', label: 'Negative Cycle Found', type: 'end', x: 105, y: 315, w: 155, h: 44 },
        { id: 'ok', label: 'Return dist[]', type: 'end', x: 410, y: 315, w: 130, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'pass' },
        { id: 'e2', from: 'pass', to: 'cycle' },
        { id: 'e3', from: 'cycle', to: 'neg', label: 'Yes' },
        { id: 'e4', from: 'cycle', to: 'ok', label: 'No' },
      ],
    },
    trace: [
      {
        title: 'Round 1 & 2 relax negative edge',
        explanation: 'Edge B → C has weight −3. Bellman-Ford correctly lowers C from 5 to 2 − 3 = −1.',
        nodeId: 'pass',
        edgeId: 'e1',
        codeLines: { python: [4, 5, 6, 7], typescript: [4, 5, 6], java: [5, 6, 7], cpp: [4, 5, 6] },
        variables: { pass: 2, 'dist[C]': 1 },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: '0', x: 75, y: 100, status: 'final' },
            { id: 'B', label: 'B', sublabel: '4', x: 195, y: 45, status: 'active' },
            { id: 'C', label: 'C', sublabel: '1', x: 310, y: 100, status: 'frontier' },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true, status: 'selected' },
            { from: 'A', to: 'C', weight: 5, directed: true, status: 'rejected' },
            { from: 'B', to: 'C', weight: -3, directed: true, status: 'active' },
          ],
        },
      },
      {
        title: 'Cycle check passes → return dist[]',
        explanation: 'Extra pass finds no further decrease; distances {A:0, B:4, C:1} are exact.',
        nodeId: 'ok',
        edgeId: 'e4',
        branch: 'No',
        codeLines: { python: [9, 10, 12], typescript: [9, 10, 12], java: [8, 9, 10], cpp: [7, 8, 9] },
        variables: { negativeCycle: 'false' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: '0', x: 75, y: 100, status: 'final' },
            { id: 'B', label: 'B', sublabel: '4', x: 195, y: 45, status: 'final' },
            { id: 'C', label: 'C', sublabel: '1', x: 310, y: 100, status: 'final' },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true, status: 'selected' },
            { from: 'A', to: 'C', weight: 5, directed: true },
            { from: 'B', to: 'C', weight: -3, directed: true, status: 'selected' },
          ],
        },
      },
    ],
    examples: [{ title: 'Arbitrage Check', input: 'FX rates with −log(rate) weights', output: 'Cycle exists if arbitrage profitable', walkthrough: 'Product of rates > 1 becomes sum of −log(rate) < 0.' }],
    relatedIds: ['dijkstra', 'dynamic-programming', 'prim-kruskal'],
  },
  {
    id: 'prim-kruskal',
    slug: 'prim-kruskal',
    title: 'Minimum Spanning Tree (Kruskal & Prim)',
    category: 'graphs',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Connect all vertices of a weighted undirected graph with minimum total edge cost and zero cycles.',
    mentalModel:
      'Think of laying fiber-optic cable between V towns at the lowest total bill. Kruskal sorts every possible cable cheapest-first and lays each one unless the two towns are already linked.',
    detailedExplanation: [
      'A Minimum Spanning Tree (MST) connects all V vertices using exactly V − 1 edges with minimal total weight.',
      'Kruskal’s algorithm sorts edges ascending by weight and greedily adds an edge whenever Union-Find confirms its endpoints belong to different components (O(E log E)).',
      'Prim’s algorithm grows a single tree outward from one start vertex using a min-heap (O(E log V)), ideal for dense graphs.',
    ],
    howItWorks: [
      'Sort all edges by ascending weight.',
      'Initialize Union-Find with V isolated sets.',
      'For each edge (u, v, w): if union(u, v) succeeds (no cycle), add w to total MST cost.',
      'Stop once V − 1 edges are picked.',
    ],
    invariants: ['Picked edges always remain acyclic and form a subset of some globally optimal MST (Cut Property).'],
    useCases: ['Telecom/power grid design, road network planning, and clustering (single-linkage).'],
    pitfalls: ['Running MST on disconnected graphs produces a spanning forest instead of a single tree—verify edge count == V − 1.'],
    complexity: { timeBest: 'O(E log E)', timeAverage: 'O(E log E)', timeWorst: 'O(E log E)', space: 'O(V + E)' },
    code: {
      python: `def kruskal_mst(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total = 0
    for w, u, v in sorted(edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
    return total`,
      typescript: `function kruskalMST(n: number, edges: [number, number, number][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  edges.sort((a, b) => a[0] - b[0]);
  let total = 0;
  for (const [w, u, v] of edges) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) { parent[ru] = rv; total += w; }
  }
  return total;
}`,
      java: `static int kruskalMST(int n, int[][] edges) {
    int[] p = new int[n];
    for (int i = 0; i < n; i++) p[i] = i;
    Arrays.sort(edges, Comparator.comparingInt(a -> a[0]));
    int total = 0;
    for (int[] e : edges) {
        int ru = find(p, e[1]), rv = find(p, e[2]);
        if (ru != rv) { p[ru] = rv; total += e[0]; }
    }
    return total;
}`,
      cpp: `int kruskalMST(int n, vector<array<int,3>>& edges) {
    vector<int> p(n); iota(p.begin(), p.end(), 0);
    function<int(int)> find = [&](int x) { return p[x] == x ? x : p[x] = find(p[x]); };
    sort(edges.begin(), edges.end());
    int total = 0;
    for (auto [w, u, v] : edges) {
        int ru = find(u), rv = find(v);
        if (ru != rv) { p[ru] = rv; total += w; }
    }
    return total;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Sort edges by weight ↑', type: 'start', x: 260, y: 36 },
        { id: 'pick', label: 'Next cheapest edge (u, v)?', type: 'decision', x: 260, y: 126, w: 195, h: 66 },
        { id: 'uf', label: 'find(u) ≠ find(v)?', type: 'decision', x: 260, y: 228, w: 160, h: 64 },
        { id: 'add', label: 'union(u, v); total += w', type: 'process', x: 98, y: 228, w: 145, h: 46 },
        { id: 'end', label: 'Return MST total', type: 'end', x: 430, y: 126, w: 125, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'pick' },
        { id: 'e2', from: 'pick', to: 'end', label: 'Done' },
        { id: 'e3', from: 'pick', to: 'uf', label: 'Yes' },
        { id: 'e4', from: 'uf', to: 'add', label: 'Yes' },
        { id: 'eb', from: 'add', to: 'pick', path: 'M 98 205 L 98 126 L 160 126', label: 'Keep', labelX: 112, labelY: 114 },
        { id: 'es', from: 'uf', to: 'pick', path: 'M 340 228 L 410 228 L 410 175 L 320 175 L 320 158', label: 'Cycle!', labelX: 412, labelY: 205 },
      ],
    },
    trace: [
      {
        title: 'Select cheapest edges: (A-B,1) and (B-C,2)',
        explanation: 'Both connect distinct sets, so add both to the MST (running cost = 3).',
        nodeId: 'add',
        edgeId: 'e4',
        branch: 'Yes',
        codeLines: { python: [11, 12, 13], typescript: [8], java: [8], cpp: [8] },
        variables: { edgesPicked: 2, totalCost: 3 },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', x: 75, y: 100, status: 'final' },
            { id: 'B', label: 'B', x: 185, y: 42, status: 'final' },
            { id: 'C', label: 'C', x: 185, y: 158, status: 'final' },
            { id: 'D', label: 'D', x: 305, y: 100 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, status: 'selected' },
            { from: 'B', to: 'C', weight: 2, status: 'selected' },
            { from: 'A', to: 'C', weight: 3 },
            { from: 'C', to: 'D', weight: 4 },
            { from: 'B', to: 'D', weight: 5 },
          ],
        },
      },
      {
        title: 'Reject (A-C,3) — creates cycle!',
        explanation: 'find(A) == find(C), so skip edge (A-C). Then accept (C-D,4) for MST total = 7.',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'Done',
        codeLines: { python: [14], typescript: [10], java: [10], cpp: [10] },
        variables: { edgesPicked: 3, totalCost: 7 },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', x: 75, y: 100, status: 'final' },
            { id: 'B', label: 'B', x: 185, y: 42, status: 'final' },
            { id: 'C', label: 'C', x: 185, y: 158, status: 'final' },
            { id: 'D', label: 'D', x: 305, y: 100, status: 'final' },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, status: 'selected' },
            { from: 'B', to: 'C', weight: 2, status: 'selected' },
            { from: 'A', to: 'C', weight: 3, status: 'rejected' },
            { from: 'C', to: 'D', weight: 4, status: 'selected' },
            { from: 'B', to: 'D', weight: 5 },
          ],
          caption: 'Optimal MST connects 4 vertices with 3 edges (cost = 7)',
        },
      },
    ],
    examples: [{ title: 'Min Cost to Connect Points', input: 'Manhattan coords', output: 'MST sum', walkthrough: 'Prim’s works great since the graph is complete (dense).' }],
    relatedIds: ['union-find', 'heaps', 'greedy'],
  },
  {
    id: 'topological-sort',
    slug: 'topological-sort',
    title: 'Topological Sort (Kahn’s Algorithm)',
    category: 'graphs',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Order vertices of a Directed Acyclic Graph (DAG) so every dependency edge u → v places u before v.',
    mentalModel:
      'Think of taking university courses with prerequisites. First enroll in classes with zero prerequisites; each time you finish one, cross it off others’ prerequisite lists until new classes unlock.',
    detailedExplanation: [
      'Topological sorting exists if and only if a directed graph has NO cycles (it is a DAG).',
      'Kahn’s algorithm tracks each vertex’s in-degree (count of incoming prerequisite edges). Push all zero-indegree nodes to a queue, pop one at a time into the result order, and decrement neighbors’ in-degrees—enqueuing any that reach 0.',
      'If the final result has fewer than V vertices, the remaining nodes form (or depend on) a cycle!',
    ],
    howItWorks: [
      'Compute indegree[v] for every vertex.',
      'Enqueue all vertices with indegree == 0.',
      'Pop u, append to order, decrement indegree of each neighbor v; enqueue v when indegree[v] == 0.',
      'Verify len(order) == V to confirm no cycle exists.',
    ],
    invariants: ['Only vertices whose prerequisites are 100% emitted enter the queue.'],
    useCases: ['Build systems (Make/Webpack/Bazel), course scheduling, spreadsheet cell evaluation, and CI pipelines.'],
    pitfalls: ['Forgetting to check len(order) == n when cycles are possible.'],
    complexity: { timeBest: 'O(V + E)', timeAverage: 'O(V + E)', timeWorst: 'O(V + E)', space: 'O(V + E)' },
    code: {
      python: `from collections import deque

def topo_sort(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []`,
      typescript: `function topoSort(n: number, edges: [number, number][]): number[] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indeg = new Array(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }
  const q: number[] = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order: number[] = [];
  for (let head = 0; head < q.length; head++) {
    const u = q[head]; order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : [];
}`,
      java: `static List<Integer> topoSort(int n, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    int[] indeg = new int[n];
    for (int[] e : edges) { adj.get(e[0]).add(e[1]); indeg[e[1]]++; }
    Deque<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
    List<Integer> order = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.poll(); order.add(u);
        for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
    }
    return order.size() == n ? order : List.of();
}`,
      cpp: `vector<int> topoSort(int n, const vector<pair<int,int>>& edges) {
    vector<vector<int>> adj(n); vector<int> indeg(n, 0);
    for (auto [u, v] : edges) { adj[u].push_back(v); indeg[v]++; }
    queue<int> q;
    for (int i = 0; i < n; ++i) if (!indeg[i]) q.push(i);
    vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop(); order.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return (int)order.size() == n ? order : vector<int>{};
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 360,
      nodes: [
        { id: 'start', label: 'Compute indegree[]', type: 'start', x: 260, y: 36 },
        { id: 'seed', label: 'Enqueue all indeg == 0', type: 'process', x: 260, y: 112, w: 195, h: 44 },
        { id: 'cond', label: 'Queue empty?', type: 'decision', x: 260, y: 202, w: 145, h: 62 },
        { id: 'step', label: 'Pop u; decrement neighbors', sublabel: 'Push newly 0-indeg', type: 'process', x: 260, y: 300, w: 215, h: 48 },
        { id: 'end', label: 'Valid if len == V', type: 'end', x: 430, y: 202, w: 122, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'seed' },
        { id: 'e2', from: 'seed', to: 'cond' },
        { id: 'e3', from: 'cond', to: 'end', label: 'Yes' },
        { id: 'e4', from: 'cond', to: 'step', label: 'No' },
        { id: 'eb', from: 'step', to: 'cond', path: 'M 152 300 L 65 300 L 65 202 L 186 202', label: 'Loop', labelX: 82, labelY: 250 },
      ],
    },
    trace: [
      {
        title: 'Seed course A (indegree = 0)',
        explanation: 'A has no prerequisites; B and C wait on A; D waits on B and C.',
        nodeId: 'seed',
        edgeId: 'e1',
        codeLines: { python: [9], typescript: [6], java: [7], cpp: [5] },
        variables: { queue: '[A]', indeg: '{A:0, B:1, C:1, D:2}' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: 'in=0', x: 75, y: 100, status: 'frontier' },
            { id: 'B', label: 'B', sublabel: 'in=1', x: 185, y: 42 },
            { id: 'C', label: 'C', sublabel: 'in=1', x: 185, y: 158 },
            { id: 'D', label: 'D', sublabel: 'in=2', x: 305, y: 100 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: true }, { from: 'A', to: 'C', directed: true },
            { from: 'B', to: 'D', directed: true }, { from: 'C', to: 'D', directed: true },
          ],
          auxList: { label: 'Order', items: [] },
        },
      },
      {
        title: 'Finish A → unlock B & C',
        explanation: 'Decrement B and C indegrees to 0, enqueue both. Final valid order: [A, B, C, D].',
        nodeId: 'end',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [12, 13, 14, 15, 16, 17, 18], typescript: [9, 10, 12], java: [10, 11, 13], cpp: [8, 9, 11] },
        variables: { order: '[A, B, C, D]', valid: 'true' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: 'A', label: 'A', sublabel: 'in=0', x: 75, y: 100, status: 'final' },
            { id: 'B', label: 'B', sublabel: 'in=0', x: 185, y: 42, status: 'final' },
            { id: 'C', label: 'C', sublabel: 'in=0', x: 185, y: 158, status: 'final' },
            { id: 'D', label: 'D', sublabel: 'in=0', x: 305, y: 100, status: 'final' },
          ],
          edges: [
            { from: 'A', to: 'B', directed: true, status: 'selected' }, { from: 'A', to: 'C', directed: true, status: 'selected' },
            { from: 'B', to: 'D', directed: true, status: 'selected' }, { from: 'C', to: 'D', directed: true, status: 'selected' },
          ],
          auxList: { label: 'Order', items: ['A', 'B', 'C', 'D'] },
        },
      },
    ],
    examples: [{ title: 'Course Schedule', input: 'n=2, prereq=[1,0]', output: '[0, 1]', walkthrough: 'If cycle exists ([1,0],[0,1]), returns empty list.' }],
    relatedIds: ['dfs', 'bfs', 'queues-deques'],
  },
  {
    id: 'union-find',
    slug: 'union-find',
    title: 'Union-Find (Disjoint Set)',
    category: 'graphs',
    difficulty: 'Intermediate',
    type: 'Data Structure',
    summary: 'Track connected components dynamically with near-O(1) union and find via path compression and union by rank.',
    mentalModel:
      'Think of social friend groups where everyone names one group leader. Whenever two groups merge, the smaller group adopts the larger group’s leader—and everyone remembers the shortcut straight to the top.',
    detailedExplanation: [
      'Disjoint Set Union (DSU) maintains partitioned sets supporting two core queries: find(x) (identify x’s group representative) and union(x, y) (merge two groups).',
      'With two simple optimizations—path compression (flattening trees during find) and union by rank/size (attaching shorter tree under taller)—any sequence of m operations runs in O(m · α(n)) where α(n) ≤ 4 is the inverse Ackermann function.',
    ],
    howItWorks: [
      'Initialize parent[i] = i and rank[i] = 0.',
      'find(x): recursively set parent[x] = find(parent[x]) until parent[x] == x.',
      'union(a, b): attach root with smaller rank beneath root with larger rank.',
    ],
    invariants: ['Root satisfies parent[r] == r.', 'Two elements share a component iff find(a) == find(b).'],
    useCases: ['Kruskal’s MST, dynamic connectivity, cycle detection in undirected graphs, and accounts merge.'],
    pitfalls: ['Updating a[i] instead of roots find(a) and find(b) during union.'],
    complexity: { timeBest: 'O(1)', timeAverage: 'O(α(n)) ≈ O(1)', timeWorst: 'O(α(n)) amortized', space: 'O(n)' },
    code: {
      python: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True`,
      typescript: `class UnionFind {
  parent: number[];
  rank: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }
  find(x: number): number {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a: number, b: number): boolean {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
    return true;
  }
}`,
      java: `class UnionFind {
    int[] p, r;
    UnionFind(int n) {
        p = new int[n]; r = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
    }
    int find(int x) { return p[x] == x ? x : (p[x] = find(p[x])); }
    boolean union(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (r[ra] < r[rb]) { int t = ra; ra = rb; rb = t; }
        p[rb] = ra;
        if (r[ra] == r[rb]) r[ra]++;
        return true;
    }
}`,
      cpp: `struct DSU {
    vector<int> p, r;
    DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (r[a] < r[b]) swap(a, b);
        p[b] = a;
        if (r[a] == r[b]) r[a]++;
        return true;
    }
};`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Find roots ra, rb', type: 'start', x: 260, y: 36 },
        { id: 'same', label: 'ra == rb?', type: 'decision', x: 260, y: 126, w: 140, h: 64 },
        { id: 'no', label: 'Return False (cycle)', type: 'end', x: 430, y: 126, w: 138, h: 44 },
        { id: 'attach', label: 'Attach lower rank under higher', sublabel: 'Path compressed on find', type: 'process', x: 260, y: 235, w: 225, h: 50 },
        { id: 'ok', label: 'Return True (merged)', type: 'end', x: 260, y: 320 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'same' },
        { id: 'e2', from: 'same', to: 'no', label: 'Yes' },
        { id: 'e3', from: 'same', to: 'attach', label: 'No' },
        { id: 'e4', from: 'attach', to: 'ok' },
      ],
    },
    trace: [
      {
        title: 'Two separate sets before union(1, 3)',
        explanation: 'Set {0, 1} has root 0; set {2, 3} has root 2.',
        nodeId: 'start',
        codeLines: { python: [12], typescript: [13], java: [9], cpp: [6] },
        variables: { ra: 0, rb: 2 },
        visual: {
          kind: 'graph',
          nodes: [
            { id: '0', label: '0', sublabel: 'root', x: 110, y: 65, status: 'active' },
            { id: '1', label: '1', x: 110, y: 155 },
            { id: '2', label: '2', sublabel: 'root', x: 270, y: 65, status: 'active' },
            { id: '3', label: '3', x: 270, y: 155 },
          ],
          edges: [{ from: '0', to: '1' }, { from: '2', to: '3' }],
          auxList: { label: 'parent[]', items: ['0', '0', '2', '2'] },
        },
      },
      {
        title: 'Merge roots: parent[2] = 0',
        explanation: 'Attach root 2 directly beneath root 0; future find(3) flattens directly to 0.',
        nodeId: 'ok',
        edgeId: 'e4',
        codeLines: { python: [17, 18, 19, 20], typescript: [16, 17, 18], java: [12, 13, 14], cpp: [9, 10, 11] },
        variables: { merged: 'true', parent: '[0, 0, 0, 0]' },
        visual: {
          kind: 'graph',
          nodes: [
            { id: '0', label: '0', sublabel: 'root', x: 190, y: 50, status: 'final' },
            { id: '1', label: '1', x: 100, y: 145, status: 'visited' },
            { id: '2', label: '2', x: 190, y: 145, status: 'visited' },
            { id: '3', label: '3', x: 280, y: 145, status: 'visited' },
          ],
          edges: [{ from: '0', to: '1', status: 'selected' }, { from: '0', to: '2', status: 'selected' }, { from: '0', to: '3', status: 'selected' }],
          auxList: { label: 'parent[]', items: ['0', '0', '0', '0'] },
          caption: 'All four nodes resolve to root 0 in O(α(n))',
        },
      },
    ],
    examples: [{ title: 'Redundant Connection', input: '[[1,2],[1,3],[2,3]]', output: '[2, 3]', walkthrough: 'First edge where union() returns false forms the cycle.' }],
    relatedIds: ['prim-kruskal', 'dfs', 'graph-representations'],
  },
];
