import { DSATopic } from '../../types/dsa';

export const LINEAR_TOPICS: DSATopic[] = [
  {
    id: 'arrays',
    slug: 'arrays',
    title: 'Arrays & Dynamic Arrays',
    category: 'linear',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'Contiguous memory blocks offering O(1) random access and amortized O(1) appends via geometric resizing.',
    mentalModel:
      'Think of a row of numbered lockers bolted together in a hallway. Knowing locker #0’s address lets you jump straight to locker #47 with simple arithmetic—no walking past #1 through #46.',
    detailedExplanation: [
      'Static arrays store fixed-size elements side by side in contiguous memory. Because every slot has identical byte width, address(i) = base + i × sizeof(element), enabling true O(1) random access and exceptional CPU cache locality.',
      'Dynamic arrays (Python list, JS Array, Java ArrayList, C++ vector) wrap a static buffer and automatically double capacity when full. Although a single resize copies n elements in O(n), doubling guarantees amortized O(1) cost per append.',
      'Inserting or deleting in the middle or at index 0 requires shifting subsequent elements to maintain contiguity, making arbitrary insert/delete O(n).',
    ],
    howItWorks: [
      'Track current logical length (size) and backing buffer capacity.',
      'On append: if size < capacity, write at arr[size] and increment size.',
      'If full: allocate a new buffer of 2 × capacity, copy existing elements, then append.',
      'On delete at index i: shift elements [i+1 .. size-1] left by one slot.',
    ],
    invariants: [
      '0 ≤ size ≤ capacity always holds.',
      'Elements are densely packed at indices 0 .. size - 1 with zero gaps.',
      'Geometric growth (factor 1.5×–2×) yields amortized O(1) appends.',
    ],
    useCases: [
      'Lookup tables, matrix buffers, image pixels, and sequential iteration.',
      'Backing storage for stacks, binary heaps, hash tables, and adjacency lists.',
      'Any workload benefiting from CPU L1/L2 cache prefetching.',
    ],
    pitfalls: [
      'Repeatedly inserting at index 0 turns an O(n) loop into O(n²).',
      'Off-by-one boundary errors when iterating up to length instead of length - 1.',
      'Forgetting shallow vs deep copy when cloning nested 2D arrays.',
    ],
    complexity: {
      timeBest: 'O(1) access / append',
      timeAverage: 'O(1) amortized push',
      timeWorst: 'O(n) insert / delete / resize',
      space: 'O(n)',
      note: 'Random access is strictly O(1) due to contiguous address arithmetic.',
    },
    code: {
      python: `def insert_at(arr, index, value):
    # Shift elements right to make room
    arr.append(None)
    for i in range(len(arr) - 1, index, -1):
        arr[i] = arr[i - 1]
    arr[index] = value
    return arr`,
      typescript: `function insertAt(arr: number[], index: number, value: number): number[] {
  // Extend logical length and shift right
  arr.push(0);
  for (let i = arr.length - 1; i > index; i--) {
    arr[i] = arr[i - 1];
  }
  arr[index] = value;
  return arr;
}`,
      java: `static int[] insertAt(int[] arr, int size, int index, int value) {
    // Assumes arr.length > size
    for (int i = size; i > index; i--) {
        arr[i] = arr[i - 1];
    }
    arr[index] = value;
    return arr;
}`,
      cpp: `void insertAt(vector<int>& arr, int index, int value) {
    arr.push_back(0);
    for (int i = (int)arr.size() - 1; i > index; --i) {
        arr[i] = arr[i - 1];
    }
    arr[index] = value;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'Insert value at index', type: 'start', x: 260, y: 38 },
        { id: 'grow', label: 'Grow length by 1', sublabel: 'Resize 2× if full', type: 'process', x: 260, y: 118 },
        { id: 'loop', label: 'Is i > index?', type: 'decision', x: 260, y: 210, w: 150, h: 68 },
        { id: 'shift', label: 'arr[i] = arr[i − 1]; i--', type: 'process', x: 110, y: 210, w: 145, h: 48 },
        { id: 'write', label: 'arr[index] = value', type: 'process', x: 260, y: 300 },
        { id: 'end', label: 'Return array', type: 'end', x: 260, y: 360, w: 130, h: 36 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'grow' },
        { id: 'e2', from: 'grow', to: 'loop' },
        { id: 'e3', from: 'loop', to: 'shift', label: 'Yes' },
        { id: 'e_back', from: 'shift', to: 'loop', path: 'M 110 186 L 110 158 L 235 158 L 235 178', label: 'Next', labelX: 165, labelY: 148 },
        { id: 'e4', from: 'loop', to: 'write', label: 'No' },
        { id: 'e5', from: 'write', to: 'end' },
      ],
    },
    trace: [
      {
        title: 'Start with [10, 20, 40, 50]',
        explanation: 'Goal: insert 30 at index 2 while keeping elements in contiguous order.',
        nodeId: 'start',
        codeLines: { python: [1], typescript: [1], java: [1], cpp: [1] },
        variables: { index: 2, value: 30, size: 4 },
        visual: { kind: 'array', values: [10, 20, 40, 50], pointers: [{ label: 'idx', index: 2, color: 'amber' }], caption: 'Original dense array' },
      },
      {
        title: 'Allocate spare slot at tail',
        explanation: 'Append a placeholder slot at index 4 so rightward shifts never overwrite data.',
        nodeId: 'grow',
        edgeId: 'e1',
        codeLines: { python: [3], typescript: [3], java: [2], cpp: [2] },
        variables: { i: 4, index: 2, value: 30 },
        visual: { kind: 'array', values: [10, 20, 40, 50, '_'], pointers: [{ label: 'i', index: 4, color: 'blue' }, { label: 'idx', index: 2, color: 'amber' }], caption: 'Tail slot opened for shifting' },
      },
      {
        title: 'Shift 50 right (4 ← 3)',
        explanation: 'Copy arr[3] (50) into arr[4], then decrement i to 3.',
        nodeId: 'shift',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [4, 5], typescript: [4, 5], java: [3, 4], cpp: [3, 4] },
        variables: { i: 3, moved: 50 },
        visual: { kind: 'array', values: [10, 20, 40, 50, 50], swapped: [3, 4], pointers: [{ label: 'i', index: 3, color: 'blue' }, { label: 'idx', index: 2, color: 'amber' }], caption: '50 shifted to index 4' },
      },
      {
        title: 'Shift 40 right (3 ← 2)',
        explanation: 'Copy arr[2] (40) into arr[3], then decrement i to 2.',
        nodeId: 'shift',
        edgeId: 'e_back',
        codeLines: { python: [4, 5], typescript: [4, 5], java: [3, 4], cpp: [3, 4] },
        variables: { i: 2, moved: 40 },
        visual: { kind: 'array', values: [10, 20, 40, 40, 50], swapped: [2, 3], pointers: [{ label: 'i', index: 2, color: 'blue' }], caption: '40 shifted to index 3; gap ready at index 2' },
      },
      {
        title: 'Write value 30 at index 2',
        explanation: 'i == index so shifting terminates. Write 30 directly into arr[2].',
        nodeId: 'write',
        edgeId: 'e4',
        branch: 'No',
        codeLines: { python: [6], typescript: [7], java: [6], cpp: [6] },
        variables: { index: 2, written: 30, size: 5 },
        visual: { kind: 'array', values: [10, 20, 30, 40, 50], found: [2], caption: '30 inserted in O(n) shift time' },
      },
    ],
    examples: [
      { title: 'Random read', input: 'arr[3] on [10,20,30,40,50]', output: '40', walkthrough: 'Single address offset: base + 3 × elementSize → O(1).' },
      { title: 'Doubling resize', input: 'Push 5th item into capacity-4 array', output: 'New capacity = 8', walkthrough: 'Copies 4 items once; next 3 pushes cost O(1) each.' },
    ],
    relatedIds: ['linked-lists', 'two-pointers', 'sliding-window', 'prefix-sum'],
  },
  {
    id: 'strings',
    slug: 'strings',
    title: 'Strings & Pattern Matching',
    category: 'linear',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'Character sequences (often immutable) powering text search, parsing, palindromes, and encoding algorithms.',
    mentalModel:
      'Think of a printed ribbon of tiles. In languages with immutable strings, replacing even one letter means printing an entirely new ribbon—so build edits on a scratchpad (builder/array) and join once.',
    detailedExplanation: [
      'A string is a contiguous sequence of characters (ASCII bytes or Unicode code points). Languages like Python, Java, and JavaScript treat strings as immutable, meaning concatenation inside a loop copies the entire string each time—silently degrading to O(n²).',
      'Using a mutable buffer (Python list + join, JS array + join, Java StringBuilder, C++ std::string) keeps construction strictly O(n).',
      'Many classic string problems reduce to familiar array patterns: two pointers for palindromes, frequency arrays of size 26 for anagrams, sliding window for unique substrings, and KMP or Rabin-Karp for linear-time substring search.',
    ],
    howItWorks: [
      'Use two pointers (left = 0, right = n - 1) converging inward for symmetric checks.',
      'Use a fixed-size frequency array (e.g., 26 ints) or hash map for character counts.',
      'Accumulate modifications in a mutable buffer instead of repeated += concatenation.',
    ],
    invariants: [
      'In a palindrome check, all pairs outside [left, right] have already matched.',
      'Lowercase English alphabet counts fit in a fixed 26-slot array → O(1) auxiliary space.',
    ],
    useCases: [
      'Search engines, spell-checkers, DNA sequence matching, and compilers/lexers.',
      'Data serialization (JSON/CSV), validation, and URL routing.',
    ],
    pitfalls: [
      'Quadratic string concatenation inside loops in Python/Java/JS.',
      'Ignoring Unicode surrogate pairs or case sensitivity/whitespace normalization.',
    ],
    complexity: {
      timeBest: 'O(1) mismatch',
      timeAverage: 'O(n) scan',
      timeWorst: 'O(n · m) naive search',
      space: 'O(1) in-place / O(n) buffer',
      note: 'Use KMP or Z-algorithm to reduce worst-case search to O(n + m).',
    },
    code: {
      python: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True`,
      typescript: `function isPalindrome(s: string): boolean {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}`,
      java: `static boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
      cpp: `bool isPalindrome(const string& s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        if (s[left] != s[right]) return false;
        left++;
        right--;
    }
    return true;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'left = 0, right = n − 1', type: 'start', x: 260, y: 38 },
        { id: 'loop', label: 'left < right?', type: 'decision', x: 260, y: 128, w: 140, h: 66 },
        { id: 'eq', label: 's[left] == s[right]?', type: 'decision', x: 260, y: 235, w: 165, h: 68 },
        { id: 'move', label: 'left++; right--', type: 'process', x: 95, y: 235, w: 120, h: 46 },
        { id: 'false', label: 'Return False', type: 'end', x: 435, y: 235, w: 115, h: 44 },
        { id: 'true', label: 'Return True', type: 'end', x: 435, y: 128, w: 115, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'loop' },
        { id: 'e2', from: 'loop', to: 'true', label: 'No' },
        { id: 'e3', from: 'loop', to: 'eq', label: 'Yes' },
        { id: 'e4', from: 'eq', to: 'false', label: 'No' },
        { id: 'e5', from: 'eq', to: 'move', label: 'Yes' },
        { id: 'e_back', from: 'move', to: 'loop', path: 'M 95 212 L 95 128 L 188 128', label: 'Next pair', labelX: 115, labelY: 115 },
      ],
    },
    trace: [
      {
        title: 'Initialize boundary pointers',
        explanation: 'Set left to index 0 and right to index 4 on "radar".',
        nodeId: 'start',
        codeLines: { python: [2], typescript: [2, 3], java: [2], cpp: [2] },
        variables: { left: 0, right: 4, s: 'radar' },
        visual: { kind: 'array', values: ['r', 'a', 'd', 'a', 'r'], pointers: [{ label: 'L', index: 0, color: 'blue' }, { label: 'R', index: 4, color: 'amber' }], caption: 'Compare outermost characters first' },
      },
      {
        title: 'Match "r" == "r"',
        explanation: 'Both outer characters match. Advance left to 1 and decrement right to 3.',
        nodeId: 'move',
        edgeId: 'e5',
        branch: 'Yes',
        codeLines: { python: [4, 6, 7], typescript: [5, 8, 9], java: [4, 7, 8], cpp: [4, 5, 6] },
        variables: { left: 1, right: 3, match: "'r' == 'r'" },
        visual: { kind: 'array', values: ['r', 'a', 'd', 'a', 'r'], sorted: [0, 4], compare: [1, 3], pointers: [{ label: 'L', index: 1, color: 'blue' }, { label: 'R', index: 3, color: 'amber' }], caption: 'Outer pair verified' },
      },
      {
        title: 'Match "a" == "a"',
        explanation: 'Inner pair matches as well. Move pointers to index 2 (middle character).',
        nodeId: 'move',
        edgeId: 'e_back',
        codeLines: { python: [4, 6, 7], typescript: [5, 8, 9], java: [4, 7, 8], cpp: [4, 5, 6] },
        variables: { left: 2, right: 2, match: "'a' == 'a'" },
        visual: { kind: 'array', values: ['r', 'a', 'd', 'a', 'r'], sorted: [0, 1, 3, 4], highlights: [2], pointers: [{ label: 'L=R', index: 2, color: 'green' }], caption: 'Pointers meet at center' },
      },
      {
        title: 'Return True',
        explanation: 'left < right is now false. Every mirrored pair matched, so "radar" is a palindrome.',
        nodeId: 'true',
        edgeId: 'e2',
        branch: 'No',
        codeLines: { python: [8], typescript: [11], java: [10], cpp: [8] },
        variables: { result: 'true' },
        visual: { kind: 'array', values: ['r', 'a', 'd', 'a', 'r'], found: [0, 1, 2, 3, 4], caption: 'Verified palindrome in O(n) time, O(1) space' },
      },
    ],
    examples: [
      { title: 'Valid Anagram', input: '"listen", "silent"', output: 'true', walkthrough: 'Decrement letter counts for the second string; all 26 buckets end at 0.' },
      { title: 'Reverse String', input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]', walkthrough: 'Swap left and right pointers converging to center.' },
    ],
    relatedIds: ['arrays', 'two-pointers', 'kmp-string-matching'],
  },
  {
    id: 'linked-lists',
    slug: 'linked-lists',
    title: 'Linked Lists (Singly & Doubly)',
    category: 'linear',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'Nodes chained by pointers enabling O(1) head/tail insertions without contiguous memory or shifting.',
    mentalModel:
      'Think of a scavenger hunt where each clue tells you where the next clue is hidden. Adding a new stop at the front is instant—just hand someone a new first clue—but reaching the 50th stop requires following all 49 clues in order.',
    detailedExplanation: [
      'A singly linked list node holds a value and a single next pointer; a doubly linked list adds a prev pointer so you can traverse backward and unlink any known node in O(1).',
      'Unlike arrays, linked lists do not require contiguous memory and never resize or shift elements on insertion/deletion once you hold a pointer to the neighborhood. However, random indexing is O(n) and pointer chasing reduces CPU cache efficiency.',
      'Master two indispensable techniques: a dummy sentinel head node (eliminates edge-case null checks when deleting head) and slow/fast pointers (detects cycles and finds the midpoint in one pass).',
    ],
    howItWorks: [
      'To reverse in place, maintain three pointers: prev (None), curr (head), and next.',
      'Before redirecting curr.next = prev, save nxt = curr.next so the remaining chain is not lost.',
      'Advance prev = curr and curr = nxt until curr reaches null.',
      'Return prev, which now points to the new head.',
    ],
    invariants: [
      'At every step of reversal, nodes behind prev are fully reversed and nodes from curr onward remain intact.',
      'Always save curr.next before mutating it to avoid orphan memory leaks.',
    ],
    useCases: [
      'LRU caches (doubly linked list + hash map for O(1) eviction and promotion).',
      'Undo/redo history chains, OS process scheduler queues, and polynomial arithmetic.',
      'Adjacency lists in sparse graph representations.',
    ],
    pitfalls: [
      'Losing the rest of the list by overwriting curr.next before saving it.',
      'Null dereferences when head is null or the list has only 1 node.',
      'Creating accidental cycles when manipulating doubly linked prev/next pointers.',
    ],
    complexity: {
      timeBest: 'O(1) insert/delete at head',
      timeAverage: 'O(n) search / index',
      timeWorst: 'O(n) search / index',
      space: 'O(1) reversal / O(n) nodes',
      note: 'Each node incurs extra pointer storage overhead.',
    },
    code: {
      python: `def reverse_list(head):
    prev, curr = None, head
    while curr is not None:
        nxt = curr.next      # Save rest of chain
        curr.next = prev     # Flip pointer backward
        prev = curr          # Advance prev
        curr = nxt           # Advance curr
    return prev`,
      typescript: `function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr: ListNode | null = head;
  while (curr !== null) {
    const nxt = curr.next; // Save rest of chain
    curr.next = prev;      // Flip link backward
    prev = curr;           // Advance prev
    curr = nxt;            // Advance curr
  }
  return prev;
}`,
      java: `static ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
      cpp: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 390,
      nodes: [
        { id: 'start', label: 'prev = null, curr = head', type: 'start', x: 260, y: 38 },
        { id: 'cond', label: 'curr ≠ null?', type: 'decision', x: 260, y: 128, w: 145, h: 66 },
        { id: 'save', label: 'nxt = curr.next', type: 'process', x: 260, y: 222, w: 160, h: 44 },
        { id: 'flip', label: 'curr.next = prev', type: 'process', x: 260, y: 290, w: 160, h: 44 },
        { id: 'adv', label: 'prev = curr; curr = nxt', type: 'process', x: 105, y: 290, w: 145, h: 46 },
        { id: 'end', label: 'Return prev', type: 'end', x: 425, y: 128, w: 115, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'end', label: 'No' },
        { id: 'e3', from: 'cond', to: 'save', label: 'Yes' },
        { id: 'e4', from: 'save', to: 'flip' },
        { id: 'e5', from: 'flip', to: 'adv' },
        { id: 'e_back', from: 'adv', to: 'cond', path: 'M 105 267 L 105 128 L 186 128', label: 'Loop', labelX: 110, labelY: 114 },
      ],
    },
    trace: [
      {
        title: 'Initialize prev and curr',
        explanation: 'Start with prev = null and curr pointing to node A (head).',
        nodeId: 'start',
        codeLines: { python: [2], typescript: [2, 3], java: [2], cpp: [2, 3] },
        variables: { prev: 'null', curr: 'A' },
        visual: {
          kind: 'linkedlist',
          nodes: [{ id: 'a', value: 'A', status: 'active' }, { id: 'b', value: 'B' }, { id: 'c', value: 'C' }, { id: 'd', value: 'D' }],
          pointers: [{ label: 'curr', nodeIndex: 0, color: 'blue' }],
          caption: 'Original list: A → B → C → D → null',
        },
      },
      {
        title: 'Flip A.next to null',
        explanation: 'Save nxt = B, point A.next to prev (null), advance prev = A and curr = B.',
        nodeId: 'flip',
        edgeId: 'e4',
        codeLines: { python: [4, 5, 6, 7], typescript: [5, 6, 7, 8], java: [4, 5, 6, 7], cpp: [5, 6, 7, 8] },
        variables: { prev: 'A', curr: 'B', nxt: 'B' },
        visual: {
          kind: 'linkedlist',
          nodes: [{ id: 'a', value: 'A', status: 'found' }, { id: 'b', value: 'B', status: 'active' }, { id: 'c', value: 'C' }, { id: 'd', value: 'D' }],
          pointers: [{ label: 'prev', nodeIndex: 0, color: 'green' }, { label: 'curr', nodeIndex: 1, color: 'blue' }],
          caption: 'Reversed: null ← A | Remaining: B → C → D',
        },
      },
      {
        title: 'Flip B.next to A',
        explanation: 'Save nxt = C, redirect B.next to A, then slide both pointers right.',
        nodeId: 'adv',
        edgeId: 'e5',
        codeLines: { python: [4, 5, 6, 7], typescript: [5, 6, 7, 8], java: [4, 5, 6, 7], cpp: [5, 6, 7, 8] },
        variables: { prev: 'B', curr: 'C', nxt: 'C' },
        visual: {
          kind: 'linkedlist',
          nodes: [{ id: 'a', value: 'A', status: 'found' }, { id: 'b', value: 'B', status: 'found' }, { id: 'c', value: 'C', status: 'active' }, { id: 'd', value: 'D' }],
          pointers: [{ label: 'prev', nodeIndex: 1, color: 'green' }, { label: 'curr', nodeIndex: 2, color: 'blue' }],
          caption: 'Reversed: null ← A ← B | Remaining: C → D',
        },
      },
      {
        title: 'Flip C.next and D.next',
        explanation: 'Continue until curr becomes null. Node D becomes the new head.',
        nodeId: 'adv',
        edgeId: 'e_back',
        codeLines: { python: [4, 5, 6, 7], typescript: [5, 6, 7, 8], java: [4, 5, 6, 7], cpp: [5, 6, 7, 8] },
        variables: { prev: 'D', curr: 'null' },
        visual: {
          kind: 'linkedlist',
          nodes: [{ id: 'd', value: 'D', status: 'found' }, { id: 'c', value: 'C', status: 'found' }, { id: 'b', value: 'B', status: 'found' }, { id: 'a', value: 'A', status: 'found' }],
          pointers: [{ label: 'prev (head)', nodeIndex: 0, color: 'green' }],
          caption: 'Reversed list: D → C → B → A → null',
        },
      },
      {
        title: 'Return new head D',
        explanation: 'curr is null, so loop exits and prev (node D) is returned in O(n) time, O(1) space.',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'No',
        codeLines: { python: [8], typescript: [10], java: [9], cpp: [10] },
        variables: { newHead: 'D' },
        visual: {
          kind: 'linkedlist',
          nodes: [{ id: 'd', value: 'D', status: 'found' }, { id: 'c', value: 'C', status: 'found' }, { id: 'b', value: 'B', status: 'found' }, { id: 'a', value: 'A', status: 'found' }],
          pointers: [{ label: 'head', nodeIndex: 0, color: 'green' }],
          caption: 'In-place reversal complete',
        },
      },
    ],
    examples: [
      { title: 'Cycle Detection', input: '1 → 2 → 3 → 4 → 2', output: 'true', walkthrough: 'Floyd’s slow (1 step) and fast (2 steps) pointers meet inside the cycle.' },
      { title: 'Middle Node', input: '1 → 2 → 3 → 4 → 5', output: '3', walkthrough: 'When fast hits the tail, slow is precisely at the midpoint.' },
    ],
    relatedIds: ['arrays', 'lru-cache', 'two-pointers', 'stacks'],
  },
  {
    id: 'stacks',
    slug: 'stacks',
    title: 'Stacks (LIFO)',
    category: 'linear',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'Last-In, First-Out container powering bracket matching, undo stacks, DFS, and expression evaluation.',
    mentalModel:
      'Think of a vertical spring-loaded dispenser of cafeteria plates. You always place a fresh plate on top and always remove the topmost plate—the earliest plate sits buried at the bottom until everything above it leaves.',
    detailedExplanation: [
      'A stack enforces strict LIFO (Last-In, First-Out) ordering using only two core operations: push (add to top) and pop (remove from top), plus peek (inspect top without removing). All three run in O(1) time.',
      'Stacks can be backed by a dynamic array (push/pop at the end—fastest in practice due to cache locality) or a singly linked list (insert/delete at head—strict worst-case O(1)).',
      'Whenever a problem asks you to remember the most recent unmatched item (nested parentheses, HTML tags, browser back history, function calls, DFS traversal), a stack is the natural fit.',
    ],
    howItWorks: [
      'Scan tokens left to right.',
      'Push opening symbols ("(", "[", "{") onto the top of the stack.',
      'When encountering a closing symbol, check the stack is non-empty and pop the top—it must match.',
      'After processing all tokens, the stack must be completely empty for the input to be valid.',
    ],
    invariants: [
      'Stack holds only unmatched opening delimiters in strict nesting order.',
      'Top element is always the most recently opened delimiter awaiting closure.',
    ],
    useCases: [
      'Function call stacks, exception unwinding, and iterative DFS.',
      'Syntax parsing, balanced brackets, and Reverse Polish Notation calculators.',
      'Undo history in text editors and monotonic stack range queries.',
    ],
    pitfalls: [
      'Calling pop() or peek() on an empty stack (underflow).',
      'Returning True without checking len(stack) == 0 at the end (misses unclosed openers like "(((").',
    ],
    complexity: {
      timeBest: 'O(1) push/pop/peek',
      timeAverage: 'O(1) push/pop/peek',
      timeWorst: 'O(n) search',
      space: 'O(n)',
      note: 'No random access by design.',
    },
    code: {
      python: `def is_valid_brackets(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        else:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0`,
      typescript: `function isValidBrackets(s: string): boolean {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else {
      if (stack.length === 0 || stack.pop() !== pairs[ch]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}`,
      java: `static boolean isValidBrackets(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char ch : s.toCharArray()) {
        if (ch == '(' || ch == '[' || ch == '{') {
            stack.push(ch);
        } else {
            if (stack.isEmpty()) return false;
            char top = stack.pop();
            if ((ch == ')' && top != '(') || (ch == ']' && top != '[') || (ch == '}' && top != '{'))
                return false;
        }
    }
    return stack.isEmpty();
}`,
      cpp: `bool isValidBrackets(const string& s) {
    vector<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push_back(ch);
        } else {
            if (st.empty()) return false;
            char top = st.back(); st.pop_back();
            if ((ch == ')' && top != '(') || (ch == ']' && top != '[') || (ch == '}' && top != '{'))
                return false;
        }
    }
    return st.empty();
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'Init empty stack', type: 'start', x: 260, y: 36 },
        { id: 'read', label: 'Next char ch?', type: 'decision', x: 260, y: 120, w: 145, h: 62 },
        { id: 'open', label: 'Is opener ([{ ?', type: 'decision', x: 260, y: 215, w: 155, h: 64 },
        { id: 'push', label: 'stack.push(ch)', type: 'process', x: 95, y: 215, w: 125, h: 44 },
        { id: 'match', label: 'Pop matches ch?', type: 'decision', x: 260, y: 315, w: 155, h: 64 },
        { id: 'false', label: 'Return False', type: 'end', x: 435, y: 315, w: 112, h: 42 },
        { id: 'end', label: 'Return stack empty', type: 'end', x: 435, y: 120, w: 130, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'read' },
        { id: 'e2', from: 'read', to: 'end', label: 'Done' },
        { id: 'e3', from: 'read', to: 'open', label: 'Yes' },
        { id: 'e4', from: 'open', to: 'push', label: 'Yes' },
        { id: 'e5', from: 'open', to: 'match', label: 'No' },
        { id: 'e6', from: 'match', to: 'false', label: 'No' },
        { id: 'e_p', from: 'push', to: 'read', path: 'M 95 193 L 95 120 L 186 120', label: 'Next', labelX: 110, labelY: 108 },
        { id: 'e_m', from: 'match', to: 'read', path: 'M 182 315 L 40 315 L 40 120 L 186 120', label: 'Yes', labelX: 60, labelY: 295 },
      ],
    },
    trace: [
      {
        title: 'Push "(" onto stack',
        explanation: 'Scan "{[()]}" → Wait: scanning "([)]" vs "{[()]}". Let’s trace "{[()]}": push "{" first.',
        nodeId: 'push',
        edgeId: 'e4',
        branch: 'Yes',
        codeLines: { python: [5, 6], typescript: [5, 6], java: [4, 5], cpp: [4, 5] },
        variables: { ch: '{', size: 1 },
        visual: { kind: 'stackqueue', mode: 'stack', items: [{ value: '{', status: 'new' }], caption: 'Opener "{" pushed to top' },
      },
      {
        title: 'Push "[" onto stack',
        explanation: 'Another opener arrives, so "[" is stacked directly above "{".',
        nodeId: 'push',
        edgeId: 'e_p',
        codeLines: { python: [5, 6], typescript: [5, 6], java: [4, 5], cpp: [4, 5] },
        variables: { ch: '[', size: 2 },
        visual: { kind: 'stackqueue', mode: 'stack', items: [{ value: '{' }, { value: '[', status: 'new' }], caption: 'Stack grows upward (LIFO)' },
      },
      {
        title: 'Push "(" onto stack',
        explanation: 'Push innermost opener "(".',
        nodeId: 'push',
        edgeId: 'e_p',
        codeLines: { python: [5, 6], typescript: [5, 6], java: [4, 5], cpp: [4, 5] },
        variables: { ch: '(', size: 3 },
        visual: { kind: 'stackqueue', mode: 'stack', items: [{ value: '{' }, { value: '[' }, { value: '(', status: 'new' }], caption: 'Peak stack height = 3' },
      },
      {
        title: 'Pop & match ")" with "("',
        explanation: 'Top element "(" matches ")". Pop it off.',
        nodeId: 'match',
        edgeId: 'e5',
        branch: 'No',
        codeLines: { python: [8], typescript: [8], java: [7, 8], cpp: [7, 8] },
        variables: { ch: ')', popped: '(', size: 2 },
        visual: { kind: 'stackqueue', mode: 'stack', items: [{ value: '{' }, { value: '[', status: 'active' }], caption: 'Matched pair () removed' },
      },
      {
        title: 'Pop & match "]" and "}"',
        explanation: 'Closing "]" pops "[" and closing "}" pops "{". Stack is now empty.',
        nodeId: 'match',
        edgeId: 'e_m',
        codeLines: { python: [8], typescript: [8], java: [7, 8], cpp: [7, 8] },
        variables: { ch: '}', popped: '{', size: 0 },
        visual: { kind: 'stackqueue', mode: 'stack', items: [], caption: 'All openers matched in exact LIFO order' },
      },
      {
        title: 'Return True',
        explanation: 'No characters left and stack is empty → valid nested brackets!',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'Done',
        codeLines: { python: [10], typescript: [13], java: [13], cpp: [13] },
        variables: { stackEmpty: 'true', result: 'true' },
        visual: { kind: 'stackqueue', mode: 'stack', items: [], caption: 'Valid expression verified in O(n)' },
      },
    ],
    examples: [
      { title: 'Balanced', input: '"{[()]}"', output: 'true', walkthrough: 'Every closer matches the top opener and stack ends empty.' },
      { title: 'Unbalanced', input: '"([)]"', output: 'false', walkthrough: '")" expects "(", but top of stack is "[".' },
    ],
    relatedIds: ['queues-deques', 'monotonic-stack', 'recursion-call-stack', 'dfs'],
  },
  {
    id: 'queues-deques',
    slug: 'queues-deques',
    title: 'Queues & Deques (FIFO)',
    category: 'linear',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'First-In, First-Out queues and double-ended queues for fair scheduling, BFS frontiers, and sliding window extrema.',
    mentalModel:
      'Think of a checkout line at a coffee shop. People join at the back (enqueue) and get served from the front (dequeue). A deque is a VIP line where both ends allow instant entry and exit.',
    detailedExplanation: [
      'A Queue strictly follows FIFO (First-In, First-Out): items are added at the rear and removed from the front. A naive array-based queue fails because shift/pop(0) takes O(n) time; real queues use either a circular ring buffer or a linked list for O(1) operations.',
      'A Deque (double-ended queue) generalizes both stacks and queues by supporting O(1) push/pop at both front and back. Python collections.deque and Java ArrayDeque provide production-ready ring-buffer deques.',
      'Queues are the engine behind Breadth-First Search (level-by-level graph exploration), job schedulers, rate limiters, and producer-consumer pipelines.',
    ],
    howItWorks: [
      'Enqueue pushes a new item to the back index (tail).',
      'Dequeue removes and returns the front item (head), advancing head = (head + 1) % capacity in a ring buffer.',
      'In a deque, pushFront and popBack also execute in O(1) modular arithmetic.',
    ],
    invariants: [
      'FIFO order: the element that arrived earliest is always the next one removed.',
      'Circular buffer indices wrap cleanly modulo capacity to prevent wasted front space.',
    ],
    useCases: [
      'Breadth-First Search (BFS) shortest paths on unweighted graphs.',
      'Task queues, printer spoolers, network packet buffers, and event loops.',
      'Monotonic deque for O(n) sliding window maximum.',
    ],
    pitfalls: [
      'Using Python list.pop(0) or JS Array.shift() inside loops—both are O(n) and silently create O(n²) BFS.',
      'Forgetting to mark graph nodes visited at enqueue time (causing duplicate enqueues).',
    ],
    complexity: {
      timeBest: 'O(1) enqueue / dequeue',
      timeAverage: 'O(1) enqueue / dequeue',
      timeWorst: 'O(n) search',
      space: 'O(n)',
      note: 'Requires circular buffer or doubly linked list for true O(1) dequeue.',
    },
    code: {
      python: `from collections import deque

def process_queue(tasks):
    q = deque(tasks)
    order = []
    while q:
        current = q.popleft()   # O(1) dequeue
        order.append(current)
    return order`,
      typescript: `function processQueue<T>(tasks: T[]): T[] {
  const q = [...tasks];
  let head = 0;               // Avoid O(n) shift()
  const order: T[] = [];
  while (head < q.length) {
    const current = q[head++];
    order.push(current);
  }
  return order;
}`,
      java: `static List<String> processQueue(List<String> tasks) {
    Deque<String> q = new ArrayDeque<>(tasks);
    List<String> order = new ArrayList<>();
    while (!q.isEmpty()) {
        order.add(q.pollFirst()); // O(1) dequeue
    }
    return order;
}`,
      cpp: `vector<string> processQueue(const vector<string>& tasks) {
    deque<string> q(tasks.begin(), tasks.end());
    vector<string> order;
    while (!q.empty()) {
        order.push_back(q.front());
        q.pop_front(); // O(1)
    }
    return order;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'Load items into Queue', type: 'start', x: 260, y: 38 },
        { id: 'cond', label: 'Queue empty?', type: 'decision', x: 260, y: 128, w: 145, h: 66 },
        { id: 'pop', label: 'Dequeue front item', sublabel: 'FIFO O(1)', type: 'process', x: 260, y: 235 },
        { id: 'record', label: 'Append to output', type: 'process', x: 105, y: 235, w: 130, h: 46 },
        { id: 'end', label: 'Return order', type: 'end', x: 425, y: 128, w: 115, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'end', label: 'Yes' },
        { id: 'e3', from: 'cond', to: 'pop', label: 'No' },
        { id: 'e4', from: 'pop', to: 'record' },
        { id: 'e_back', from: 'record', to: 'cond', path: 'M 105 212 L 105 128 L 186 128', label: 'Next', labelX: 115, labelY: 114 },
      ],
    },
    trace: [
      {
        title: 'Enqueue tasks A, B, C, D',
        explanation: 'All four jobs line up in arrival order; A stands at the front.',
        nodeId: 'start',
        codeLines: { python: [4], typescript: [2, 3], java: [2], cpp: [2] },
        variables: { front: 'A', rear: 'D', size: 4 },
        visual: { kind: 'stackqueue', mode: 'queue', items: [{ value: 'A', status: 'active' }, { value: 'B' }, { value: 'C' }, { value: 'D' }], caption: 'Front (exit) on left · Rear (entry) on right' },
      },
      {
        title: 'Dequeue A',
        explanation: 'First item in (A) leaves first. Output becomes [A].',
        nodeId: 'pop',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [7, 8], typescript: [6, 7], java: [5], cpp: [5, 6] },
        variables: { current: 'A', size: 3 },
        visual: { kind: 'stackqueue', mode: 'queue', items: [{ value: 'B', status: 'active' }, { value: 'C' }, { value: 'D' }], secondaryLabel: 'Served', secondaryItems: ['A'], caption: 'Head advances to B in O(1)' },
      },
      {
        title: 'Dequeue B',
        explanation: 'Second job B exits from the front.',
        nodeId: 'record',
        edgeId: 'e4',
        codeLines: { python: [7, 8], typescript: [6, 7], java: [5], cpp: [5, 6] },
        variables: { current: 'B', size: 2 },
        visual: { kind: 'stackqueue', mode: 'queue', items: [{ value: 'C', status: 'active' }, { value: 'D' }], secondaryLabel: 'Served', secondaryItems: ['A', 'B'] },
      },
      {
        title: 'Dequeue C and D',
        explanation: 'Remaining items exit in strict arrival order: C, then D.',
        nodeId: 'record',
        edgeId: 'e_back',
        codeLines: { python: [7, 8], typescript: [6, 7], java: [5], cpp: [5, 6] },
        variables: { current: 'D', size: 0 },
        visual: { kind: 'stackqueue', mode: 'queue', items: [], secondaryLabel: 'Served', secondaryItems: ['A', 'B', 'C', 'D'], caption: 'All tasks processed in exact FIFO order' },
      },
      {
        title: 'Return [A, B, C, D]',
        explanation: 'Queue is empty, loop terminates.',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [9], typescript: [9], java: [7], cpp: [8] },
        variables: { output: '[A, B, C, D]' },
        visual: { kind: 'stackqueue', mode: 'queue', items: [], secondaryLabel: 'Final Order', secondaryItems: ['A', 'B', 'C', 'D'] },
      },
    ],
    examples: [
      { title: 'Job Scheduler', input: 'enqueue(P1), enqueue(P2), dequeue()', output: 'P1', walkthrough: 'Fair FIFO processing guarantees no starvation.' },
      { title: 'Deque Window', input: 'pushBack, popFront, popBack', output: 'O(1) each', walkthrough: 'Supports sliding window max/min tracking in linear time.' },
    ],
    relatedIds: ['stacks', 'bfs', 'sliding-window', 'monotonic-stack'],
  },
];
