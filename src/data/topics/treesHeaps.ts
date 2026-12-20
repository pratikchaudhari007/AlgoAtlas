import { DSATopic } from '../../types/dsa';

export const TREES_HEAPS_TOPICS: DSATopic[] = [
  {
    id: 'binary-trees',
    slug: 'binary-trees',
    title: 'Binary Trees & Traversals',
    category: 'trees-heaps',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'Hierarchical node structure with at most two children, traversed via Preorder, Inorder, Postorder, or Level-Order.',
    mentalModel:
      'Think of an organizational chart where each manager oversees at most two direct reports (left and right). Different traversals decide whether you announce the manager first (Preorder), between teams (Inorder), after teams (Postorder), or floor by floor (Level-Order).',
    detailedExplanation: [
      'A binary tree consists of nodes holding a value plus left and right child references. Trees are acyclic connected graphs rooted at a single root node; nodes with no children are called leaves.',
      'Depth-First Traversals visit branches recursively or via an explicit stack: Preorder (Root → Left → Right) suits copying/serializing; Inorder (Left → Root → Right) yields sorted order on BSTs; Postorder (Left → Right → Root) suits deleting nodes or evaluating bottom-up heights.',
      'Breadth-First Level-Order Traversal uses a queue to visit every node at depth d before depth d + 1.',
    ],
    howItWorks: [
      'Base case: return immediately when node is null.',
      'Inorder traversal recurses on node.left.',
      'Visit and record node.val.',
      'Recurse on node.right.',
    ],
    invariants: [
      'A tree with n nodes always has exactly n − 1 edges.',
      'DFS uses O(h) auxiliary stack space where h is tree height (log n balanced, n skewed).',
    ],
    useCases: [
      'Abstract Syntax Trees (ASTs), DOM trees, and expression evaluation.',
      'Hierarchical file directories and Huffman compression trees.',
    ],
    pitfalls: [
      'Forgetting null checks on leaf children or empty root.',
      'Assuming every binary tree is balanced (skewed trees behave like linked lists).',
    ],
    complexity: {
      timeBest: 'O(n) traversal',
      timeAverage: 'O(n) traversal',
      timeWorst: 'O(n) traversal',
      space: 'O(h) DFS / O(w) BFS',
      note: 'h = height (log n to n); w = maximum level width (up to n/2).',
    },
    code: {
      python: `def inorder(node, out):
    if not node:
        return
    inorder(node.left, out)   # Visit left subtree
    out.append(node.val)      # Process current node
    inorder(node.right, out)  # Visit right subtree`,
      typescript: `function inorder(node: TreeNode | null, out: number[] = []): number[] {
  if (!node) return out;
  inorder(node.left, out);   // Left subtree
  out.push(node.val);        // Current node
  inorder(node.right, out);  // Right subtree
  return out;
}`,
      java: `static void inorder(TreeNode node, List<Integer> out) {
    if (node == null) return;
    inorder(node.left, out);
    out.add(node.val);
    inorder(node.right, out);
}`,
      cpp: `void inorder(TreeNode* node, vector<int>& out) {
    if (!node) return;
    inorder(node->left, out);
    out.push_back(node->val);
    inorder(node->right, out);
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 370,
      nodes: [
        { id: 'start', label: 'Enter inorder(node)', type: 'start', x: 260, y: 36 },
        { id: 'null', label: 'node == null?', type: 'decision', x: 260, y: 120, w: 150, h: 62 },
        { id: 'ret', label: 'Return', type: 'end', x: 430, y: 120, w: 100, h: 42 },
        { id: 'left', label: 'inorder(node.left)', type: 'process', x: 260, y: 210, w: 180, h: 44 },
        { id: 'visit', label: 'out.append(node.val)', type: 'process', x: 260, y: 274, w: 180, h: 44 },
        { id: 'right', label: 'inorder(node.right)', type: 'process', x: 260, y: 338, w: 180, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'null' },
        { id: 'e2', from: 'null', to: 'ret', label: 'Yes' },
        { id: 'e3', from: 'null', to: 'left', label: 'No' },
        { id: 'e4', from: 'left', to: 'visit' },
        { id: 'e5', from: 'visit', to: 'right' },
      ],
    },
    trace: [
      {
        title: 'Start at root 4, descend left',
        explanation: 'At node 4, pause recording and recurse into left child 2.',
        nodeId: 'left',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [4], typescript: [3], java: [3], cpp: [3] },
        variables: { node: 4, out: '[]' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '4', label: '4', x: 200, y: 40, status: 'active' },
            { id: '2', label: '2', x: 115, y: 110, status: 'candidate' },
            { id: '6', label: '6', x: 285, y: 110 },
            { id: '1', label: '1', x: 65, y: 180 },
            { id: '3', label: '3', x: 165, y: 180 },
            { id: '5', label: '5', x: 235, y: 180 },
            { id: '7', label: '7', x: 335, y: 180 },
          ],
          edges: [
            { from: '4', to: '2', active: true }, { from: '4', to: '6' },
            { from: '2', to: '1' }, { from: '2', to: '3' },
            { from: '6', to: '5' }, { from: '6', to: '7' },
          ],
          auxList: { label: 'Inorder Output', items: [] },
        },
      },
      {
        title: 'Visit leftmost leaf 1',
        explanation: 'Left child of 1 is null, so record 1 first!',
        nodeId: 'visit',
        edgeId: 'e4',
        codeLines: { python: [5], typescript: [4], java: [4], cpp: [4] },
        variables: { node: 1, out: '[1]' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '4', label: '4', x: 200, y: 40 },
            { id: '2', label: '2', x: 115, y: 110 },
            { id: '6', label: '6', x: 285, y: 110 },
            { id: '1', label: '1', x: 65, y: 180, status: 'found' },
            { id: '3', label: '3', x: 165, y: 180 },
            { id: '5', label: '5', x: 235, y: 180 },
            { id: '7', label: '7', x: 335, y: 180 },
          ],
          edges: [
            { from: '4', to: '2' }, { from: '4', to: '6' },
            { from: '2', to: '1', active: true }, { from: '2', to: '3' },
            { from: '6', to: '5' }, { from: '6', to: '7' },
          ],
          auxList: { label: 'Inorder Output', items: ['1'] },
        },
      },
      {
        title: 'Visit 2, then right child 3',
        explanation: 'Unwind to 2 (append 2), then recurse right to leaf 3 (append 3).',
        nodeId: 'right',
        edgeId: 'e5',
        codeLines: { python: [5, 6], typescript: [4, 5], java: [4, 5], cpp: [4, 5] },
        variables: { node: 3, out: '[1, 2, 3]' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '4', label: '4', x: 200, y: 40 },
            { id: '2', label: '2', x: 115, y: 110, status: 'visited' },
            { id: '6', label: '6', x: 285, y: 110 },
            { id: '1', label: '1', x: 65, y: 180, status: 'visited' },
            { id: '3', label: '3', x: 165, y: 180, status: 'found' },
            { id: '5', label: '5', x: 235, y: 180 },
            { id: '7', label: '7', x: 335, y: 180 },
          ],
          edges: [
            { from: '4', to: '2' }, { from: '4', to: '6' },
            { from: '2', to: '1' }, { from: '2', to: '3', active: true },
            { from: '6', to: '5' }, { from: '6', to: '7' },
          ],
          auxList: { label: 'Inorder Output', items: ['1', '2', '3'] },
        },
      },
      {
        title: 'Visit root 4, then right subtree 5, 6, 7',
        explanation: 'Record root 4, then traverse right subtree in exact left-root-right order.',
        nodeId: 'visit',
        edgeId: 'e4',
        codeLines: { python: [5, 6], typescript: [4, 5], java: [4, 5], cpp: [4, 5] },
        variables: { out: '[1, 2, 3, 4, 5, 6, 7]' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '4', label: '4', x: 200, y: 40, status: 'visited' },
            { id: '2', label: '2', x: 115, y: 110, status: 'visited' },
            { id: '6', label: '6', x: 285, y: 110, status: 'visited' },
            { id: '1', label: '1', x: 65, y: 180, status: 'visited' },
            { id: '3', label: '3', x: 165, y: 180, status: 'visited' },
            { id: '5', label: '5', x: 235, y: 180, status: 'visited' },
            { id: '7', label: '7', x: 335, y: 180, status: 'found' },
          ],
          edges: [
            { from: '4', to: '2' }, { from: '4', to: '6' },
            { from: '2', to: '1' }, { from: '2', to: '3' },
            { from: '6', to: '5' }, { from: '6', to: '7' },
          ],
          auxList: { label: 'Inorder Output', items: ['1', '2', '3', '4', '5', '6', '7'] },
          caption: 'Inorder yields sorted ascending sequence on a BST',
        },
      },
    ],
    examples: [
      { title: 'Preorder', input: 'Tree rooted at 4', output: '[4, 2, 1, 3, 6, 5, 7]', walkthrough: 'Root visited before children — great for cloning.' },
      { title: 'Postorder', input: 'Tree rooted at 4', output: '[1, 3, 2, 5, 7, 6, 4]', walkthrough: 'Children visited before root — great for freeing memory.' },
    ],
    relatedIds: ['bst', 'dfs', 'bfs', 'avl-trees'],
  },
  {
    id: 'bst',
    slug: 'bst',
    title: 'Binary Search Trees (BST)',
    category: 'trees-heaps',
    difficulty: 'Intermediate',
    type: 'Data Structure',
    summary: 'Ordered binary tree where every left descendant is smaller and every right descendant is larger than its parent.',
    mentalModel:
      'Think of Binary Search frozen into a tree shape. At every node, a single comparison eliminates the entire opposite branch from consideration.',
    detailedExplanation: [
      'A BST enforces the global ordering invariant: for every node x, all keys in x.left are strictly less than x.val, and all keys in x.right are strictly greater (duplicates handled by convention).',
      'Searching, inserting, and deleting follow a single root-to-leaf path in O(h) time—O(log n) when balanced, though inserting already-sorted keys creates a skewed chain of height O(n).',
      'Deletion has three cases: leaf node (unlink directly), one child (replace with child), or two children (swap with inorder successor—smallest key in right subtree—then delete that successor).',
    ],
    howItWorks: [
      'Start curr at root.',
      'If target == curr.val, return curr.',
      'If target < curr.val, branch left; else branch right.',
      'If curr becomes null, target is absent (insert position found).',
    ],
    invariants: [
      'Every node must obey min < node.val < max bounds passed down from ALL ancestors, not just its immediate parent.',
      'Inorder traversal of a valid BST is strictly increasing.',
    ],
    useCases: [
      'Ordered maps/sets (TreeMap, std::map) supporting predecessor/successor and range queries.',
      'Database B-tree ancestors and auto-balancing index foundations.',
    ],
    pitfalls: [
      'Validating a BST by checking only immediate left/right children (fails when a deep left grandchild exceeds the root!).',
      'Degrading to O(n) height on sorted insertion streams without self-balancing.',
    ],
    complexity: {
      timeBest: 'O(1) root hit',
      timeAverage: 'O(log n)',
      timeWorst: 'O(n) skewed',
      space: 'O(1) iterative / O(h) recursive',
      note: 'Pair with AVL or Red-Black rotations to guarantee O(log n) worst case.',
    },
    code: {
      python: `def bst_search(root, target):
    curr = root
    while curr:
        if target == curr.val:
            return curr
        if target < curr.val:
            curr = curr.left
        else:
            curr = curr.right
    return None`,
      typescript: `function bstSearch(root: TreeNode | null, target: number): TreeNode | null {
  let curr = root;
  while (curr !== null) {
    if (target === curr.val) return curr;
    curr = target < curr.val ? curr.left : curr.right;
  }
  return null;
}`,
      java: `static TreeNode bstSearch(TreeNode root, int target) {
    TreeNode curr = root;
    while (curr != null) {
        if (target == curr.val) return curr;
        curr = (target < curr.val) ? curr.left : curr.right;
    }
    return null;
}`,
      cpp: `TreeNode* bstSearch(TreeNode* root, int target) {
    TreeNode* curr = root;
    while (curr) {
        if (target == curr->val) return curr;
        curr = (target < curr->val) ? curr->left : curr->right;
    }
    return nullptr;
}`,
    },
    flowchart: {
      viewBoxWidth: 540,
      viewBoxHeight: 370,
      nodes: [
        { id: 'start', label: 'curr = root', type: 'start', x: 270, y: 36 },
        { id: 'cond', label: 'curr ≠ null?', type: 'decision', x: 270, y: 120, w: 145, h: 62 },
        { id: 'cmp', label: 'target vs curr.val', type: 'decision', x: 270, y: 222, w: 165, h: 68 },
        { id: 'left', label: 'curr = curr.left', type: 'process', x: 95, y: 222, w: 130, h: 44 },
        { id: 'right', label: 'curr = curr.right', type: 'process', x: 445, y: 222, w: 130, h: 44 },
        { id: 'found', label: 'Return curr', type: 'end', x: 270, y: 325 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'cmp', label: 'Yes' },
        { id: 'e3', from: 'cmp', to: 'left', label: '<' },
        { id: 'e4', from: 'cmp', to: 'right', label: '>' },
        { id: 'e5', from: 'cmp', to: 'found', label: '==' },
        { id: 'el', from: 'left', to: 'cond', path: 'M 95 200 L 95 120 L 196 120', label: 'Next', labelX: 112, labelY: 108 },
        { id: 'er', from: 'right', to: 'cond', path: 'M 445 200 L 445 120 L 344 120', label: 'Next', labelX: 422, labelY: 108 },
      ],
    },
    trace: [
      {
        title: 'Search for 12 starting at root 10',
        explanation: '12 > 10, so discard the entire left subtree and move right to 15.',
        nodeId: 'right',
        edgeId: 'e4',
        branch: '>',
        codeLines: { python: [8, 9], typescript: [5], java: [5], cpp: [5] },
        variables: { curr: 10, target: 12 },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '10', label: '10', x: 200, y: 40, status: 'active' },
            { id: '5', label: '5', x: 115, y: 110 },
            { id: '15', label: '15', x: 285, y: 110, status: 'candidate' },
            { id: '12', label: '12', x: 235, y: 180 },
            { id: '18', label: '18', x: 335, y: 180 },
          ],
          edges: [{ from: '10', to: '5' }, { from: '10', to: '15', active: true }, { from: '15', to: '12' }, { from: '15', to: '18' }],
        },
      },
      {
        title: 'At node 15 → branch left',
        explanation: '12 < 15, so step into left child 12.',
        nodeId: 'left',
        edgeId: 'e3',
        branch: '<',
        codeLines: { python: [6, 7], typescript: [5], java: [5], cpp: [5] },
        variables: { curr: 15, target: 12 },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '10', label: '10', x: 200, y: 40, status: 'visited' },
            { id: '5', label: '5', x: 115, y: 110 },
            { id: '15', label: '15', x: 285, y: 110, status: 'active' },
            { id: '12', label: '12', x: 235, y: 180, status: 'candidate' },
            { id: '18', label: '18', x: 335, y: 180 },
          ],
          edges: [{ from: '10', to: '5' }, { from: '10', to: '15' }, { from: '15', to: '12', active: true }, { from: '15', to: '18' }],
        },
      },
      {
        title: 'Found target 12!',
        explanation: 'curr.val == 12 matches! Return node 12 in only 3 comparisons.',
        nodeId: 'found',
        edgeId: 'e5',
        branch: '==',
        codeLines: { python: [4, 5], typescript: [4], java: [4], cpp: [4] },
        variables: { curr: 12, result: 'Node(12)' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '10', label: '10', x: 200, y: 40, status: 'visited' },
            { id: '5', label: '5', x: 115, y: 110 },
            { id: '15', label: '15', x: 285, y: 110, status: 'visited' },
            { id: '12', label: '12', x: 235, y: 180, status: 'found' },
            { id: '18', label: '18', x: 335, y: 180 },
          ],
          edges: [{ from: '10', to: '5' }, { from: '10', to: '15' }, { from: '15', to: '12', active: true }, { from: '15', to: '18' }],
          caption: 'Exact node located in O(h) time',
        },
      },
    ],
    examples: [
      { title: 'Lowest Common Ancestor in BST', input: 'p=5, q=12', output: '10', walkthrough: 'First node where p and q split to opposite sides.' },
      { title: 'Kth Smallest', input: 'k=3', output: '3rd inorder visit', walkthrough: 'Stop inorder traversal early at the kth node.' },
    ],
    relatedIds: ['binary-trees', 'avl-trees', 'binary-search'],
  },
  {
    id: 'avl-trees',
    slug: 'avl-trees',
    title: 'AVL & Balanced Trees',
    category: 'trees-heaps',
    difficulty: 'Advanced',
    type: 'Data Structure',
    summary: 'Self-balancing BSTs that apply O(1) rotations whenever left/right subtree heights differ by more than 1.',
    mentalModel:
      'Think of a hanging mobile sculpture: whenever adding a new ornament tips one arm too low, you shift the pivot point sideways with a single crisp rotation so the whole structure stays effortlessly balanced.',
    detailedExplanation: [
      'A plain BST degrades to O(n) when keys arrive in sorted order. AVL trees guarantee strict O(log n) height by enforcing |height(left) − height(right)| ≤ 1 at every single node.',
      'Four imbalance shapes arise after insertion: Left-Left (single right rotation), Right-Right (single left rotation), Left-Right (left rotate child, then right rotate node), and Right-Left (right rotate child, then left rotate node).',
      'Red-Black trees relax the balance ratio slightly (longest path ≤ 2× shortest path) to perform fewer rotations on writes, making them popular in standard libraries (TreeMap, std::map) while AVL excels at read-heavy lookups.',
    ],
    howItWorks: [
      'Insert the key using standard BST logic.',
      'On recursion unwind, recompute node.height = 1 + max(h(left), h(right)).',
      'Compute balance factor bf = h(left) − h(right).',
      'If |bf| > 1, apply the matching single or double rotation.',
    ],
    invariants: [
      'Balance factor bf ∈ {−1, 0, +1} at every node after rebalancing.',
      'Rotations preserve BST inorder ordering strictly.',
    ],
    useCases: [
      'In-memory ordered indexes optimized for fast reads.',
      'Database engines (conceptually alongside B+ trees) and geometry sweep lines.',
    ],
    pitfalls: [
      'Forgetting to update heights of the lower rotated node BEFORE the new parent node.',
      'Applying single rotation on a zig-zag (LR/RL) imbalance.',
    ],
    complexity: {
      timeBest: 'O(1) rotation',
      timeAverage: 'O(log n)',
      timeWorst: 'O(log n) guaranteed',
      space: 'O(n)',
      note: 'Maximum height is strictly ≤ 1.44 · log₂(n + 2).',
    },
    code: {
      python: `def rotate_right(y):
    x = y.left
    t2 = x.right
    x.right = y
    y.left = t2
    y.height = 1 + max(h(y.left), h(y.right))
    x.height = 1 + max(h(x.left), h(x.right))
    return x`,
      typescript: `function rotateRight(y: AVLNode): AVLNode {
  const x = y.left!;
  const t2 = x.right;
  x.right = y;
  y.left = t2;
  y.height = 1 + Math.max(h(y.left), h(y.right));
  x.height = 1 + Math.max(h(x.left), h(x.right));
  return x;
}`,
      java: `static AVLNode rotateRight(AVLNode y) {
    AVLNode x = y.left, t2 = x.right;
    x.right = y;
    y.left = t2;
    y.height = 1 + Math.max(h(y.left), h(y.right));
    x.height = 1 + Math.max(h(x.left), h(x.right));
    return x;
}`,
      cpp: `AVLNode* rotateRight(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* t2 = x->right;
    x->right = y;
    y->left = t2;
    y->height = 1 + max(h(y->left), h(y->right));
    x->height = 1 + max(h(x->left), h(x->right));
    return x;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 370,
      nodes: [
        { id: 'start', label: 'BST Insert + Update Height', type: 'start', x: 260, y: 38 },
        { id: 'bf', label: '|bf| > 1?', type: 'decision', x: 260, y: 128, w: 145, h: 64 },
        { id: 'ok', label: 'Balanced — Return', type: 'end', x: 430, y: 128, w: 120, h: 44 },
        { id: 'shape', label: 'LL / RR or LR / RL?', type: 'decision', x: 260, y: 235, w: 170, h: 66 },
        { id: 'rot1', label: 'Single Rotation', sublabel: 'O(1) rewire', type: 'process', x: 110, y: 325, w: 150, h: 46 },
        { id: 'rot2', label: 'Double Rotation', sublabel: 'Child then Parent', type: 'process', x: 410, y: 325, w: 150, h: 46 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'bf' },
        { id: 'e2', from: 'bf', to: 'ok', label: 'No' },
        { id: 'e3', from: 'bf', to: 'shape', label: 'Yes' },
        { id: 'e4', from: 'shape', to: 'rot1', label: 'Straight' },
        { id: 'e5', from: 'shape', to: 'rot2', label: 'Zig-zag' },
      ],
    },
    trace: [
      {
        title: 'Left-Left imbalance after inserting 10',
        explanation: 'At node 30, left height = 2 and right height = 0 → balance factor = +2 (> 1).',
        nodeId: 'bf',
        edgeId: 'e1',
        codeLines: { python: [1], typescript: [1], java: [1], cpp: [1] },
        variables: { y: 30, x: 20, bf: '+2' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '30', label: '30', sublabel: 'bf=+2', x: 260, y: 40, status: 'active' },
            { id: '20', label: '20', sublabel: 'bf=+1', x: 180, y: 115, status: 'candidate' },
            { id: '10', label: '10', sublabel: 'bf=0', x: 100, y: 185 },
          ],
          edges: [{ from: '30', to: '20', active: true }, { from: '20', to: '10', active: true }],
          caption: 'Unbalanced straight-left chain (LL case)',
        },
      },
      {
        title: 'Apply right rotation on 30',
        explanation: 'Promote x (20) to root, attach y (30) as x.right, and re-home any inner subtree t2.',
        nodeId: 'rot1',
        edgeId: 'e4',
        branch: 'Straight',
        codeLines: { python: [2, 3, 4, 5], typescript: [2, 3, 4, 5], java: [2, 3, 4], cpp: [2, 3, 4, 5] },
        variables: { newRoot: 20, y: 30, bf: 0 },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '20', label: '20', sublabel: 'bf=0', x: 200, y: 45, status: 'found' },
            { id: '10', label: '10', sublabel: 'bf=0', x: 115, y: 135, status: 'visited' },
            { id: '30', label: '30', sublabel: 'bf=0', x: 285, y: 135, status: 'visited' },
          ],
          edges: [{ from: '20', to: '10', active: true }, { from: '20', to: '30', active: true }],
          caption: 'Rebalanced in O(1) while preserving BST order 10 < 20 < 30',
        },
      },
    ],
    examples: [
      { title: 'Sorted Inserts 1..1000', input: 'Ascending keys', output: 'Height ≈ 10', walkthrough: 'Plain BST reaches height 1000; AVL stays strictly logarithmic.' },
      { title: 'LR Case', input: '30 → 10 → 20', output: 'Root 20 (L:10, R:30)', walkthrough: 'Left-rotate 10, then right-rotate 30.' },
    ],
    relatedIds: ['bst', 'binary-trees', 'heaps'],
  },
  {
    id: 'heaps',
    slug: 'heaps',
    title: 'Heaps & Priority Queues',
    category: 'trees-heaps',
    difficulty: 'Intermediate',
    type: 'Data Structure',
    summary: 'Complete binary tree packed in an array offering O(1) min/max peek and O(log n) push/pop.',
    mentalModel:
      'Think of an emergency room triage board. Patients aren’t sorted completely; the hospital only cares that the single most urgent patient is always sitting right at the top.',
    detailedExplanation: [
      'A binary heap satisfies the heap property (min-heap: parent ≤ children; max-heap: parent ≥ children) and completeness (every level filled left-to-right).',
      'Because it is complete, no node pointers are needed! Stored in a flat 0-indexed array: parent(i) = (i − 1) // 2, left(i) = 2i + 1, right(i) = 2i + 2.',
      'Push appends to the array end and sifts up while violating the heap property. Pop removes index 0, swaps the last leaf to the root, and sifts down along the smaller/larger child. Building a heap from an unsorted array bottom-up (Floyd’s heapify) runs in O(n)!',
    ],
    howItWorks: [
      'Append new value at the end of the array.',
      'Compute parent index p = (i − 1) // 2.',
      'While i > 0 and heap[i] < heap[p], swap them and move i = p.',
      'Stop once parent ≤ child or root index 0 is reached.',
    ],
    invariants: [
      'Min-heap root (index 0) is always the global minimum.',
      'Shape is always a complete binary tree: height = ⌊log₂(n)⌋.',
    ],
    useCases: [
      'Dijkstra’s shortest path, Prim’s MST, and A* pathfinding open sets.',
      'Top-K elements, k-way merge of sorted streams, and running median (two heaps).',
    ],
    pitfalls: [
      'Expecting a heap to be fully sorted across arbitrary indices (only root is guaranteed min/max).',
      'Python’s heapq is a min-heap—negate values to simulate a max-heap.',
    ],
    complexity: {
      timeBest: 'O(1) peek',
      timeAverage: 'O(log n) push / pop',
      timeWorst: 'O(log n) push / pop',
      space: 'O(n)',
      note: 'Bottom-up heapify of n items runs in O(n) time.',
    },
    code: {
      python: `def heap_push(heap, val):
    heap.append(val)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[i] < heap[parent]:
            heap[i], heap[parent] = heap[parent], heap[i]
            i = parent
        else:
            break`,
      typescript: `function heapPush(heap: number[], val: number): void {
  heap.push(val);
  let i = heap.length - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (heap[i] < heap[parent]) {
      [heap[i], heap[parent]] = [heap[parent], heap[i]];
      i = parent;
    } else break;
  }
}`,
      java: `static void heapPush(List<Integer> heap, int val) {
    heap.add(val);
    int i = heap.size() - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap.get(i) < heap.get(p)) {
            Collections.swap(heap, i, p);
            i = p;
        } else break;
    }
}`,
      cpp: `void heapPush(vector<int>& heap, int val) {
    heap.push_back(val);
    int i = (int)heap.size() - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[i] < heap[p]) {
            swap(heap[i], heap[p]);
            i = p;
        } else break;
    }
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 370,
      nodes: [
        { id: 'start', label: 'Append val at end', type: 'start', x: 260, y: 36 },
        { id: 'cond', label: 'i > 0 & heap[i] < heap[p]?', type: 'decision', x: 260, y: 138, w: 205, h: 72 },
        { id: 'swap', label: 'Swap(heap[i], heap[p])', sublabel: 'i = parent', type: 'process', x: 260, y: 255, w: 190, h: 52 },
        { id: 'end', label: 'Heap Property Restored', type: 'end', x: 260, y: 338 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'swap', label: 'Yes' },
        { id: 'e_back', from: 'swap', to: 'cond', path: 'M 165 255 L 70 255 L 70 138 L 156 138', label: 'Sift up', labelX: 88, labelY: 195 },
        { id: 'e3', from: 'cond', to: 'end', path: 'M 364 138 L 455 138 L 455 338 L 352 338', label: 'No', labelX: 432, labelY: 235 },
      ],
    },
    trace: [
      {
        title: 'Append 2 to min-heap [4, 9, 6, 12]',
        explanation: 'Insert 2 at index 4 (child of index 1, value 9). Heap property temporarily violated!',
        nodeId: 'start',
        codeLines: { python: [2, 3], typescript: [2, 3], java: [2, 3], cpp: [2, 3] },
        variables: { i: 4, parent: 1, val: 2 },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '0', label: '4', sublabel: '[0]', x: 200, y: 40 },
            { id: '1', label: '9', sublabel: '[1]', x: 115, y: 110, status: 'candidate' },
            { id: '2', label: '6', sublabel: '[2]', x: 285, y: 110 },
            { id: '3', label: '12', sublabel: '[3]', x: 65, y: 180 },
            { id: '4', label: '2', sublabel: '[4]', x: 165, y: 180, status: 'active' },
          ],
          edges: [{ from: '0', to: '1' }, { from: '0', to: '2' }, { from: '1', to: '3' }, { from: '1', to: '4', active: true }],
          auxList: { label: 'Array', items: ['4', '9', '6', '12', '2'] },
        },
      },
      {
        title: 'Sift up: swap 2 and 9',
        explanation: '2 < 9 so swap index 4 and index 1. Now i = 1, parent = 0 (value 4).',
        nodeId: 'swap',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [6, 7, 8], typescript: [6, 7, 8], java: [6, 7, 8], cpp: [6, 7, 8] },
        variables: { i: 1, parent: 0, swapped: '2 ↔ 9' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '0', label: '4', sublabel: '[0]', x: 200, y: 40, status: 'candidate' },
            { id: '1', label: '2', sublabel: '[1]', x: 115, y: 110, status: 'active' },
            { id: '2', label: '6', sublabel: '[2]', x: 285, y: 110 },
            { id: '3', label: '12', sublabel: '[3]', x: 65, y: 180 },
            { id: '4', label: '9', sublabel: '[4]', x: 165, y: 180 },
          ],
          edges: [{ from: '0', to: '1', active: true }, { from: '0', to: '2' }, { from: '1', to: '3' }, { from: '1', to: '4' }],
          auxList: { label: 'Array', items: ['4', '2', '6', '12', '9'] },
        },
      },
      {
        title: 'Sift up: swap 2 and 4 → root!',
        explanation: '2 < 4 so swap index 1 and root index 0. i reaches 0; min-heap invariant restored.',
        nodeId: 'end',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [7, 8, 10], typescript: [7, 8, 9], java: [7, 8, 9], cpp: [7, 8, 9] },
        variables: { i: 0, minRoot: 2 },
        visual: {
          kind: 'tree',
          nodes: [
            { id: '0', label: '2', sublabel: '[0]', x: 200, y: 40, status: 'found' },
            { id: '1', label: '4', sublabel: '[1]', x: 115, y: 110, status: 'visited' },
            { id: '2', label: '6', sublabel: '[2]', x: 285, y: 110 },
            { id: '3', label: '12', sublabel: '[3]', x: 65, y: 180 },
            { id: '4', label: '9', sublabel: '[4]', x: 165, y: 180 },
          ],
          edges: [{ from: '0', to: '1' }, { from: '0', to: '2' }, { from: '1', to: '3' }, { from: '1', to: '4' }],
          auxList: { label: 'Array', items: ['2', '4', '6', '12', '9'] },
          caption: 'Minimum 2 is now at root index 0',
        },
      },
    ],
    examples: [
      { title: 'Kth Largest Element', input: '[3,2,1,5,6,4], k = 2', output: '5', walkthrough: 'Maintain a min-heap of size k; top holds the kth largest.' },
      { title: 'Merge K Sorted Lists', input: 'k sorted linked lists', output: 'Single sorted list', walkthrough: 'Push each list head; repeatedly pop min and push its next.' },
    ],
    relatedIds: ['heap-sort', 'dijkstra', 'prim-kruskal', 'a-star'],
  },
  {
    id: 'tries',
    slug: 'tries',
    title: 'Tries (Prefix Trees)',
    category: 'trees-heaps',
    difficulty: 'Intermediate',
    type: 'Data Structure',
    summary: 'Character-by-character tree indexing words so prefix lookup and autocomplete run in O(L) regardless of dictionary size.',
    mentalModel:
      'Think of stepping through a spell-check maze where each hallway branch is a single letter. Words like "car", "card", and "cart" share the exact same c → a → r corridor before branching out.',
    detailedExplanation: [
      'A Trie stores strings by placing one character per edge, with each node holding a map/array of child characters and an isEnd boolean flag indicating whether a complete word terminates there.',
      'Unlike a hash table (which only tests exact whole-string equality), a Trie resolves both exact lookups and prefix queries ("all words starting with app") in O(L) time, where L is the word length—independent of storing 100 or 10 million words.',
    ],
    howItWorks: [
      'Start curr at root.',
      'For each character ch in word: create child node if missing, then advance curr = curr.children[ch].',
      'After the last character, mark curr.isEnd = True.',
      'For startsWith(prefix), return True if every character path exists; for search(word), also require curr.isEnd.',
    ],
    invariants: [
      'Path from root to any node spells the exact prefix represented by that node.',
      'Shared prefixes occupy memory only once.',
    ],
    useCases: [
      'Search autocomplete, spell-checking, and IP longest-prefix routing tables.',
      'Word search puzzles (pruning DFS early when a prefix does not exist in the Trie).',
    ],
    pitfalls: [
      'Confusing prefix existence with complete word existence (forgetting isEnd check).',
      'High memory overhead if using fixed 26-element arrays on sparse large Unicode alphabets.',
    ],
    complexity: {
      timeBest: 'O(1) mismatch',
      timeAverage: 'O(L) word length',
      timeWorst: 'O(L) insert / search / prefix',
      space: 'O(total chars)',
      note: 'Independent of total dictionary word count n.',
    },
    code: {
      python: `class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node['#'] = True  # End-of-word marker

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node:
                return False
            node = node[ch]
        return '#' in node`,
      typescript: `class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}
class Trie {
  root = new TrieNode();
  insert(word: string) {
    let curr = this.root;
    for (const ch of word) {
      if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
      curr = curr.children.get(ch)!;
    }
    curr.isEnd = true;
  }
}`,
      java: `class TrieNode {
    Map<Character, TrieNode> next = new HashMap<>();
    boolean isEnd = false;
}
void insert(TrieNode root, String word) {
    TrieNode curr = root;
    for (char ch : word.toCharArray()) {
        curr = curr.next.computeIfAbsent(ch, k -> new TrieNode());
    }
    curr.isEnd = true;
}`,
      cpp: `struct TrieNode {
    unordered_map<char, TrieNode*> next;
    bool isEnd = false;
};
void insert(TrieNode* root, const string& word) {
    TrieNode* curr = root;
    for (char ch : word) {
        if (!curr->next[ch]) curr->next[ch] = new TrieNode();
        curr = curr->next[ch];
    }
    curr->isEnd = true;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'node = root', type: 'start', x: 260, y: 36 },
        { id: 'next', label: 'More chars ch?', type: 'decision', x: 260, y: 122, w: 150, h: 64 },
        { id: 'create', label: 'Create child if missing', sublabel: 'node = node[ch]', type: 'process', x: 260, y: 230, w: 190, h: 48 },
        { id: 'mark', label: 'Mark node.isEnd = True', type: 'end', x: 425, y: 122, w: 145, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'next' },
        { id: 'e2', from: 'next', to: 'mark', label: 'Done' },
        { id: 'e3', from: 'next', to: 'create', label: 'Yes' },
        { id: 'e_back', from: 'create', to: 'next', path: 'M 165 230 L 85 230 L 85 122 L 184 122', label: 'Next ch', labelX: 100, labelY: 175 },
      ],
    },
    trace: [
      {
        title: 'Trie holding "cat" and "car"',
        explanation: 'Both words share prefix c → a; "t" and "r" branch out with end markers.',
        nodeId: 'start',
        codeLines: { python: [6], typescript: [8], java: [6], cpp: [6] },
        variables: { inserting: 'card', node: 'root' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: 'r', label: 'root', x: 200, y: 32, status: 'active' },
            { id: 'c', label: 'c', x: 200, y: 88 },
            { id: 'a', label: 'a', x: 200, y: 144 },
            { id: 't', label: 't*', x: 135, y: 200, status: 'visited' },
            { id: 'rr', label: 'r*', x: 265, y: 200, status: 'visited' },
          ],
          edges: [{ from: 'r', to: 'c' }, { from: 'c', to: 'a' }, { from: 'a', to: 't' }, { from: 'a', to: 'rr' }],
          caption: 'Asterisk (*) marks isEnd = true',
        },
      },
      {
        title: 'Traverse existing prefix c → a → r',
        explanation: 'Reuse existing shared nodes for c, a, and r—zero duplicate storage!',
        nodeId: 'create',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [7, 8], typescript: [9, 10, 11], java: [7, 8], cpp: [7, 8, 9] },
        variables: { ch: 'r', node: 'r*' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: 'r', label: 'root', x: 200, y: 32, status: 'visited' },
            { id: 'c', label: 'c', x: 200, y: 88, status: 'visited' },
            { id: 'a', label: 'a', x: 200, y: 144, status: 'visited' },
            { id: 't', label: 't*', x: 135, y: 200 },
            { id: 'rr', label: 'r*', x: 265, y: 200, status: 'active' },
          ],
          edges: [{ from: 'r', to: 'c', active: true }, { from: 'c', to: 'a', active: true }, { from: 'a', to: 't' }, { from: 'a', to: 'rr', active: true }],
        },
      },
      {
        title: 'Add new node "d" and mark end',
        explanation: 'Create child d under r and set isEnd = true. "card" inserted in 4 steps!',
        nodeId: 'mark',
        edgeId: 'e2',
        branch: 'Done',
        codeLines: { python: [9], typescript: [13], java: [10], cpp: [11] },
        variables: { inserted: 'card', isEnd: 'true' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: 'r', label: 'root', x: 200, y: 26, status: 'visited' },
            { id: 'c', label: 'c', x: 200, y: 74, status: 'visited' },
            { id: 'a', label: 'a', x: 200, y: 122, status: 'visited' },
            { id: 't', label: 't*', x: 135, y: 170 },
            { id: 'rr', label: 'r*', x: 265, y: 170, status: 'visited' },
            { id: 'd', label: 'd*', x: 325, y: 215, status: 'found' },
          ],
          edges: [{ from: 'r', to: 'c' }, { from: 'c', to: 'a' }, { from: 'a', to: 't' }, { from: 'a', to: 'rr' }, { from: 'rr', to: 'd', active: true }],
          caption: 'Exact lookup and autocomplete run in O(L)',
        },
      },
    ],
    examples: [
      { title: 'Autocomplete "ca"', input: 'startsWith("ca")', output: '["cat","car","card"]', walkthrough: 'Walk c → a then DFS collect all descendant words.' },
      { title: 'Exact Search', input: 'search("ca")', output: 'false', walkthrough: 'Node "a" exists, but isEnd is false.' },
    ],
    relatedIds: ['strings', 'hash-tables', 'dfs', 'kmp-string-matching'],
  },
  {
    id: 'segment-fenwick-tree',
    slug: 'segment-fenwick-tree',
    title: 'Segment Tree & Fenwick Tree',
    category: 'trees-heaps',
    difficulty: 'Advanced',
    type: 'Data Structure',
    summary: 'Support both dynamic point updates AND range aggregate queries (sum, min, max) in O(log n) time.',
    mentalModel:
      'Think of a corporate budget tree: each leaf is one employee, each manager stores the sum of their team. When one salary changes, only the managers straight up to the CEO update—not the whole company.',
    detailedExplanation: [
      'Prefix sums answer range queries in O(1) but updating a single array element costs O(n). Plain arrays update in O(1) but range sums cost O(n). Segment Trees and Fenwick Trees (Binary Indexed Trees) hit the sweet spot: O(log n) for BOTH updates and range queries.',
      'A Segment Tree stores associative range aggregates (sum, min, max, gcd) over recursive halves of the array inside a ~4n array. A Fenwick Tree (BIT) achieves the same O(log n) prefix-sum updates in just n+1 memory using the lowest set bit trick (i += i & -i).',
    ],
    howItWorks: [
      'Each segment node stores aggregate of range [l, r].',
      'Query [ql, qr]: return 0 if disjoint, return node value if completely covered, otherwise recurse left and right and combine.',
      'Point update: descend to leaf index idx, update value, and recompute parent sums on the way back up.',
    ],
    invariants: [
      'Every internal node strictly equals combine(leftChild, rightChild).',
      'Any arbitrary range [ql, qr] decomposes into at most O(log n) segment nodes.',
    ],
    useCases: [
      'Real-time leaderboard range totals and stock OHLC window min/max.',
      'Competitive programming range updates with lazy propagation.',
    ],
    pitfalls: [
      'Allocating only 2n array size instead of 4n for recursive Segment Tree storage.',
      'Mixing 0-based and 1-based indexing in Fenwick Trees (BIT requires 1-based indices).',
    ],
    complexity: {
      timeBest: 'O(log n) query / update',
      timeAverage: 'O(log n) query / update',
      timeWorst: 'O(n) build / O(log n) op',
      space: 'O(n)',
      note: 'Fenwick Tree uses 4× less memory than recursive Segment Tree for invertible ops (sum/xor).',
    },
    code: {
      python: `class FenwickTree:
    def __init__(self, n):
        self.bit = [0] * (n + 1)

    def update(self, i, delta):  # 1-indexed
        while i < len(self.bit):
            self.bit[i] += delta
            i += i & -i          # Jump to parent range

    def prefix_sum(self, i):
        s = 0
        while i > 0:
            s += self.bit[i]
            i -= i & -i          # Strip lowest set bit
        return s`,
      typescript: `class FenwickTree {
  bit: number[];
  constructor(n: number) { this.bit = new Array(n + 1).fill(0); }

  update(i: number, delta: number) {
    for (; i < this.bit.length; i += i & -i) {
      this.bit[i] += delta;
    }
  }
  prefixSum(i: number): number {
    let s = 0;
    for (; i > 0; i -= i & -i) s += this.bit[i];
    return s;
  }
}`,
      java: `class FenwickTree {
    int[] bit;
    FenwickTree(int n) { bit = new int[n + 1]; }
    void update(int i, int delta) {
        for (; i < bit.length; i += i & -i) bit[i] += delta;
    }
    int prefixSum(int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
}`,
      cpp: `struct Fenwick {
    vector<int> bit;
    Fenwick(int n) : bit(n + 1, 0) {}
    void update(int i, int delta) {
        for (; i < (int)bit.size(); i += i & -i) bit[i] += delta;
    }
    int prefixSum(int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
};`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Start query [ql, qr]', type: 'start', x: 260, y: 36 },
        { id: 'disjoint', label: 'Disjoint range?', type: 'decision', x: 260, y: 120, w: 150, h: 62 },
        { id: 'cover', label: 'Fully covered?', type: 'decision', x: 260, y: 215, w: 150, h: 62 },
        { id: 'split', label: 'Sum(left) + Sum(right)', type: 'process', x: 260, y: 310, w: 195, h: 46 },
        { id: 'zero', label: 'Return 0', type: 'end', x: 430, y: 120, w: 110, h: 42 },
        { id: 'node', label: 'Return node.sum', type: 'end', x: 430, y: 215, w: 130, h: 42 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'disjoint' },
        { id: 'e2', from: 'disjoint', to: 'zero', label: 'Yes' },
        { id: 'e3', from: 'disjoint', to: 'cover', label: 'No' },
        { id: 'e4', from: 'cover', to: 'node', label: 'Yes' },
        { id: 'e5', from: 'cover', to: 'split', label: 'Partial' },
      ],
    },
    trace: [
      {
        title: 'Query sum over range [1..2]',
        explanation: 'Root [0..3] holds total sum 14. Range [1..2] partially overlaps both halves.',
        nodeId: 'split',
        edgeId: 'e5',
        branch: 'Partial',
        codeLines: { python: [10, 11, 12], typescript: [10, 11, 12], java: [7, 8, 9], cpp: [7, 8, 9] },
        variables: { query: '[1..2]', root: '[0..3]=14' },
        visual: {
          kind: 'tree',
          nodes: [
            { id: 'r', label: '14', sublabel: '[0..3]', x: 200, y: 36, status: 'active' },
            { id: 'l', label: '6', sublabel: '[0..1]', x: 115, y: 108, status: 'candidate' },
            { id: 'rr', label: '8', sublabel: '[2..3]', x: 285, y: 108, status: 'candidate' },
            { id: 'a', label: '2', sublabel: '[0]', x: 65, y: 180 },
            { id: 'b', label: '4', sublabel: '[1]', x: 165, y: 180 },
            { id: 'c', label: '5', sublabel: '[2]', x: 235, y: 180 },
            { id: 'd', label: '3', sublabel: '[3]', x: 335, y: 180 },
          ],
          edges: [{ from: 'r', to: 'l', active: true }, { from: 'r', to: 'rr', active: true }, { from: 'l', to: 'a' }, { from: 'l', to: 'b' }, { from: 'rr', to: 'c' }, { from: 'rr', to: 'd' }],
        },
      },
      {
        title: 'Collect covered leaves [1] and [2]',
        explanation: 'Leaves [0] and [3] return 0 (disjoint). Leaves [1]=4 and [2]=5 are fully covered → return 4 + 5 = 9.',
        nodeId: 'node',
        edgeId: 'e4',
        branch: 'Yes',
        codeLines: { python: [13, 14, 15], typescript: [12, 13], java: [9, 10], cpp: [9, 10] },
        variables: { left: 4, right: 5, total: 9 },
        visual: {
          kind: 'tree',
          nodes: [
            { id: 'r', label: '14', sublabel: '[0..3]', x: 200, y: 36, status: 'visited' },
            { id: 'l', label: '6', sublabel: '[0..1]', x: 115, y: 108 },
            { id: 'rr', label: '8', sublabel: '[2..3]', x: 285, y: 108 },
            { id: 'a', label: '2', sublabel: '[0]', x: 65, y: 180 },
            { id: 'b', label: '4', sublabel: '[1]', x: 165, y: 180, status: 'found' },
            { id: 'c', label: '5', sublabel: '[2]', x: 235, y: 180, status: 'found' },
            { id: 'd', label: '3', sublabel: '[3]', x: 335, y: 180 },
          ],
          edges: [{ from: 'r', to: 'l' }, { from: 'r', to: 'rr' }, { from: 'l', to: 'a' }, { from: 'l', to: 'b', active: true }, { from: 'rr', to: 'c', active: true }, { from: 'rr', to: 'd' }],
          caption: 'Range sum [1..2] = 4 + 5 = 9 in O(log n)',
        },
      },
    ],
    examples: [
      { title: 'Point Update + Sum', input: 'add(idx=2, +3), sum(1, 3)', output: '15', walkthrough: 'Updates propagate up log₂(n) ancestors only.' },
    ],
    relatedIds: ['prefix-sum', 'bit-manipulation', 'binary-trees'],
  },
];
