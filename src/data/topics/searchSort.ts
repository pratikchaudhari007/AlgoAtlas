import { DSATopic } from '../../types/dsa';

export const SEARCH_SORT_TOPICS: DSATopic[] = [
  {
    id: 'binary-search',
    slug: 'binary-search',
    title: 'Binary Search',
    category: 'search-sort',
    difficulty: 'Beginner',
    type: 'Algorithm',
    summary: 'Eliminate half the remaining sorted search space on every comparison to locate targets in O(log n) time.',
    mentalModel:
      'Think of looking up a word in a paper dictionary: open to the middle page. If your word comes alphabetically after it, rip off the entire first half mentally and repeat on the second half.',
    detailedExplanation: [
      'Binary search exploits monotonicity: whenever an array (or an answer space predicate f(x)) transitions cleanly from false to true, inspecting the midpoint reveals which half contains the answer.',
      'Even on 1 billion sorted items, binary search needs at most 30 comparisons (log₂(10⁹) ≈ 29.9) instead of 1 billion linear checks.',
      'Use mid = low + Math.floor((high - low) / 2) to prevent 32-bit integer overflow when low + high exceeds INT_MAX.',
    ],
    howItWorks: [
      'Set low = 0 and high = len(arr) − 1.',
      'While low ≤ high, compute mid = low + (high − low) // 2.',
      'If arr[mid] == target, return mid immediately.',
      'If arr[mid] < target, set low = mid + 1; else set high = mid − 1.',
    ],
    invariants: [
      'If target exists anywhere in arr, it ALWAYS lies inside the closed interval [low, high].',
      'Each iteration strictly shrinks the interval size by at least half.',
    ],
    useCases: [
      'Searching sorted arrays, finding first/last occurrence bounds (lower_bound / upper_bound).',
      'Binary search on answer (minimum ship capacity, Koko eating bananas, aggressive cows).',
    ],
    pitfalls: [
      'Off-by-one infinite loops from using low = mid instead of low = mid + 1 with low <= high.',
      'Forgetting the array must be sorted (or predicate monotonic).',
    ],
    complexity: { timeBest: 'O(1)', timeAverage: 'O(log n)', timeWorst: 'O(log n)', space: 'O(1)' },
    code: {
      python: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
      typescript: `function binarySearch(arr: number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      java: `static int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      cpp: `int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
    },
    flowchart: {
      viewBoxWidth: 540,
      viewBoxHeight: 390,
      nodes: [
        { id: 'start', label: 'low = 0, high = n − 1', type: 'start', x: 270, y: 36 },
        { id: 'loop', label: 'low ≤ high?', type: 'decision', x: 270, y: 118, w: 145, h: 60 },
        { id: 'mid', label: 'mid = low + (high − low) / 2', type: 'process', x: 270, y: 196, w: 225, h: 44 },
        { id: 'cmp', label: 'arr[mid] vs target', type: 'decision', x: 270, y: 276, w: 170, h: 62 },
        { id: 'right', label: 'low = mid + 1', type: 'process', x: 92, y: 276, w: 120, h: 42 },
        { id: 'left', label: 'high = mid − 1', type: 'process', x: 448, y: 276, w: 120, h: 42 },
        { id: 'found', label: 'Return mid', type: 'end', x: 270, y: 356, w: 125, h: 38 },
        { id: 'miss', label: 'Return −1', type: 'end', x: 448, y: 118, w: 115, h: 40 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'loop' },
        { id: 'e2', from: 'loop', to: 'miss', label: 'No' },
        { id: 'e3', from: 'loop', to: 'mid', label: 'Yes' },
        { id: 'e4', from: 'mid', to: 'cmp' },
        { id: 'e5', from: 'cmp', to: 'right', label: '< target' },
        { id: 'e6', from: 'cmp', to: 'left', label: '> target' },
        { id: 'e7', from: 'cmp', to: 'found', label: '==' },
        { id: 'el', from: 'right', to: 'loop', path: 'M 92 255 L 92 118 L 196 118', label: 'Search right', labelX: 118, labelY: 105 },
        { id: 'er', from: 'left', to: 'loop', path: 'M 448 255 L 448 160 L 325 160 L 325 148', label: 'Search left', labelX: 430, labelY: 175 },
      ],
    },
    trace: [
      {
        title: 'Initialize search bounds [0..7]',
        explanation: 'Looking for target = 31 inside a sorted 8-element array.',
        nodeId: 'start',
        codeLines: { python: [2], typescript: [2, 3], java: [2], cpp: [2] },
        variables: { low: 0, high: 7, target: 31 },
        visual: {
          kind: 'array',
          values: [4, 9, 15, 22, 31, 45, 58, 72],
          window: { start: 0, end: 7, label: 'Search space' },
          pointers: [{ label: 'L', index: 0, color: 'blue' }, { label: 'H', index: 7, color: 'amber' }],
          caption: 'Full array active: 8 candidates',
        },
      },
      {
        title: 'Check mid = 3 (value 22 < 31)',
        explanation: '22 is strictly less than 31, so discard indices 0..3 immediately and set low = 4.',
        nodeId: 'right',
        edgeId: 'e5',
        branch: '< target',
        codeLines: { python: [4, 7, 8], typescript: [5, 7], java: [4, 6], cpp: [4, 6] },
        variables: { low: 4, high: 7, mid: 3, 'arr[mid]': 22 },
        visual: {
          kind: 'array',
          values: [4, 9, 15, 22, 31, 45, 58, 72],
          window: { start: 4, end: 7, label: 'Active half' },
          compare: [3],
          pointers: [{ label: 'M', index: 3, color: 'amber' }, { label: 'L', index: 4, color: 'blue' }, { label: 'H', index: 7, color: 'amber' }],
          caption: 'Left half eliminated in one comparison',
        },
      },
      {
        title: 'Check mid = 5 (value 45 > 31)',
        explanation: '45 is greater than 31, so discard indices 5..7 and set high = 4.',
        nodeId: 'left',
        edgeId: 'e6',
        branch: '> target',
        codeLines: { python: [4, 9, 10], typescript: [5, 8], java: [4, 7], cpp: [4, 7] },
        variables: { low: 4, high: 4, mid: 5, 'arr[mid]': 45 },
        visual: {
          kind: 'array',
          values: [4, 9, 15, 22, 31, 45, 58, 72],
          window: { start: 4, end: 4, label: '1 left' },
          compare: [5],
          pointers: [{ label: 'L=H', index: 4, color: 'blue' }, { label: 'M', index: 5, color: 'amber' }],
          caption: 'Search space halved again to index 4',
        },
      },
      {
        title: 'Found target 31 at mid = 4!',
        explanation: 'arr[4] == 31 matches! Returned index 4 in only 3 comparisons.',
        nodeId: 'found',
        edgeId: 'e7',
        branch: '==',
        codeLines: { python: [5, 6], typescript: [6], java: [5], cpp: [5] },
        variables: { mid: 4, 'arr[4]': 31, result: 4 },
        visual: {
          kind: 'array',
          values: [4, 9, 15, 22, 31, 45, 58, 72],
          found: [4],
          pointers: [{ label: 'FOUND', index: 4, color: 'green' }],
          caption: 'O(log n): 3 steps instead of 8',
        },
      },
    ],
    examples: [{ title: 'First True Position', input: '[F, F, F, T, T]', output: 'Index 3', walkthrough: 'When predicate(mid) is true, record answer and shrink high = mid − 1.' }],
    relatedIds: ['time-space-complexity', 'bst', 'divide-conquer'],
  },
  {
    id: 'merge-sort',
    slug: 'merge-sort',
    title: 'Merge Sort',
    category: 'search-sort',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Stable divide-and-conquer sort guaranteeing Θ(n log n) performance in best, average, and worst cases.',
    mentalModel:
      'Think of sorting a messy deck of cards by splitting it in half repeatedly until every pile has 1 card (trivially sorted), then zipping two sorted piles together by always picking the smaller top card.',
    detailedExplanation: [
      'Merge Sort recursively divides an array into two halves (O(log n) levels) and merges each pair of sorted halves in O(n) linear time per level—yielding rock-solid Θ(n log n) time regardless of input order.',
      'Because it picks the left element on ties (left[i] <= right[j]), Merge Sort is stable (preserving original relative order of equal keys) and excels at sorting linked lists or massive external datasets on disk.',
    ],
    howItWorks: [
      'Base case: arrays of length ≤ 1 are already sorted.',
      'Split array at mid = len(arr) // 2 and recursively sort left and right.',
      'Merge both sorted halves with two pointers i, j picking the smaller front element.',
      'Append any remaining tail items.',
    ],
    invariants: ['After merge(left, right), output contains all elements in non-decreasing sorted order.', 'Recursion tree depth is strictly ⌈log₂(n)⌉.'],
    useCases: ['External sorting of huge disk files, sorting linked lists in O(1) extra space, inversion count problems, and stable sorting (Timsort base).'],
    pitfalls: ['Allocating extra arrays inside merge causes O(n) auxiliary space (not in-place for arrays).'],
    complexity: { timeBest: 'Θ(n log n)', timeAverage: 'Θ(n log n)', timeWorst: 'Θ(n log n)', space: 'O(n)', note: 'Stable sort; deterministic runtime with zero worst-case spikes.' },
    code: {
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(a, b):
    res, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            res.append(a[i]); i += 1
        else:
            res.append(b[j]); j += 1
    return res + a[i:] + b[j:]`,
      typescript: `function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(a: number[], b: number[]): number[] {
  const res: number[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    res.push(a[i] <= b[j] ? a[i++] : b[j++]);
  }
  return res.concat(a.slice(i), b.slice(j));
}`,
      java: `static void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}`,
      cpp: `void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    inplace_merge(arr.begin() + l, arr.begin() + m + 1, arr.begin() + r + 1);
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 360,
      nodes: [
        { id: 'start', label: 'mergeSort(arr)', type: 'start', x: 260, y: 36 },
        { id: 'base', label: 'len(arr) ≤ 1?', type: 'decision', x: 260, y: 120, w: 145, h: 60 },
        { id: 'ret', label: 'Return arr', type: 'end', x: 430, y: 120, w: 112, h: 42 },
        { id: 'split', label: 'Split at mid; sort both halves', type: 'process', x: 260, y: 215, w: 225, h: 48 },
        { id: 'merge', label: 'Merge sorted halves (O(n))', type: 'process', x: 260, y: 295, w: 215, h: 46 },
        { id: 'end', label: 'Return sorted array', type: 'end', x: 260, y: 348, w: 155, h: 36 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'base' },
        { id: 'e2', from: 'base', to: 'ret', label: 'Yes' },
        { id: 'e3', from: 'base', to: 'split', label: 'No' },
        { id: 'e4', from: 'split', to: 'merge' },
        { id: 'e5', from: 'merge', to: 'end' },
      ],
    },
    trace: [
      {
        title: 'Split [38, 27, 43, 10] in half',
        explanation: 'Divide into left [38, 27] and right [43, 10].',
        nodeId: 'split',
        edgeId: 'e3',
        branch: 'No',
        codeLines: { python: [4, 5, 6], typescript: [3, 4, 5], java: [3, 4, 5], cpp: [3, 4, 5] },
        variables: { left: '[38, 27]', right: '[43, 10]' },
        visual: { kind: 'array', values: [38, 27, 43, 10], compare: [0, 1, 2, 3], caption: 'Recursive divide step creates log₂(n) levels' },
      },
      {
        title: 'Sort left [27, 38] and right [10, 43]',
        explanation: 'Singletons merge into two sorted pairs.',
        nodeId: 'merge',
        edgeId: 'e4',
        codeLines: { python: [11, 12, 13, 14, 15], typescript: [11, 12], java: [6], cpp: [6] },
        variables: { leftSorted: '[27, 38]', rightSorted: '[10, 43]' },
        visual: { kind: 'array', values: [27, 38, 10, 43], window: { start: 0, end: 1, label: 'Left' }, secondaryArray: { label: 'Right half', values: [10, 43], highlights: [0] }, caption: 'Compare front elements: 10 < 27' },
      },
      {
        title: 'Final merged output [10, 27, 38, 43]',
        explanation: 'Pick 10, then 27, then 38, then 43 in a single linear merge pass.',
        nodeId: 'end',
        edgeId: 'e5',
        codeLines: { python: [16], typescript: [14], java: [6], cpp: [6] },
        variables: { result: '[10, 27, 38, 43]' },
        visual: { kind: 'array', values: [10, 27, 38, 43], sorted: [0, 1, 2, 3], caption: 'Guaranteed Θ(n log n) stable sort' },
      },
    ],
    examples: [{ title: 'Count Inversions', input: '[2, 4, 1, 3, 5]', output: '3', walkthrough: 'Whenever right[j] < left[i], add (len(left) − i) inversions.' }],
    relatedIds: ['quick-sort', 'divide-conquer', 'two-pointers'],
  },
  {
    id: 'quick-sort',
    slug: 'quick-sort',
    title: 'Quick Sort',
    category: 'search-sort',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Cache-friendly in-place divide-and-conquer sort partitioning around a pivot in O(n log n) average time.',
    mentalModel:
      'Think of organizing books by height: grab one book (pivot), slide every shorter book to its left and taller book to its right—that single book is now in its forever spot! Repeat on both sides.',
    detailedExplanation: [
      'Quick Sort partitions an array around a pivot element so all elements ≤ pivot sit to its left and all elements > pivot sit to its right, then recursively sorts both partitions in place.',
      'Unlike Merge Sort, Quick Sort needs no auxiliary O(n) buffer and exhibits excellent CPU cache locality, making it among the fastest sorts in practice. Choosing a random pivot (or median-of-three) avoids the O(n²) worst case on already-sorted inputs.',
    ],
    howItWorks: [
      'Pick pivot = arr[high] (or randomize pivot to guard against sorted input).',
      'Maintain write boundary i = low − 1. Scan j from low to high − 1.',
      'Whenever arr[j] ≤ pivot, increment i and swap arr[i] with arr[j].',
      'Swap pivot into index i + 1 (its exact final sorted position) and recurse left/right.',
    ],
    invariants: ['Elements in [low..i] are always ≤ pivot; elements in [i+1..j−1] are > pivot.'],
    useCases: ['In-memory sorting libraries (introsort), quickselect for O(n) average Kth-largest element.'],
    pitfalls: ['Always choosing arr[0] or arr[high] on sorted input triggers O(n²) recursion depth!'],
    complexity: { timeBest: 'O(n log n)', timeAverage: 'O(n log n)', timeWorst: 'O(n²) bad pivot', space: 'O(log n) stack', note: 'In-place & cache-friendly; not stable.' },
    code: {
      python: `def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

def quick_sort(arr, low, high):
    if low < high:
        p = partition(arr, low, high)
        quick_sort(arr, low, p - 1)
        quick_sort(arr, p + 1, high)`,
      typescript: `function partition(arr: number[], low: number, high: number): number {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}
function quickSort(arr: number[], low = 0, high = arr.length - 1) {
  if (low < high) {
    const p = partition(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
  }
}`,
      java: `static int partition(int[] a, int lo, int hi) {
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (a[j] <= pivot) {
            i++; int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    }
    int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t;
    return i + 1;
}`,
      cpp: `int partition(vector<int>& a, int lo, int hi) {
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; ++j)
        if (a[j] <= pivot) swap(a[++i], a[j]);
    swap(a[i + 1], a[hi]);
    return i + 1;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 360,
      nodes: [
        { id: 'start', label: 'Choose pivot = arr[high]', type: 'start', x: 260, y: 36 },
        { id: 'scan', label: 'arr[j] ≤ pivot?', type: 'decision', x: 260, y: 126, w: 155, h: 64 },
        { id: 'swap', label: 'i++; swap(arr[i], arr[j])', type: 'process', x: 100, y: 126, w: 145, h: 46 },
        { id: 'place', label: 'Place pivot at index i + 1', type: 'process', x: 260, y: 228, w: 205, h: 46 },
        { id: 'rec', label: 'Sort [lo..p−1] & [p+1..hi]', type: 'end', x: 260, y: 320, w: 215, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'scan' },
        { id: 'e2', from: 'scan', to: 'swap', label: 'Yes' },
        { id: 'e3', from: 'scan', to: 'place', label: 'Loop done' },
        { id: 'e4', from: 'place', to: 'rec' },
      ],
    },
    trace: [
      {
        title: 'Pick pivot = 25 (last element)',
        explanation: 'Partition [40, 12, 35, 18, 25] so values ≤ 25 move left of pivot.',
        nodeId: 'start',
        codeLines: { python: [2, 3], typescript: [2, 3], java: [2], cpp: [2] },
        variables: { pivot: 25, i: -1, j: 0 },
        visual: { kind: 'array', values: [40, 12, 35, 18, 25], highlights: [4], pointers: [{ label: 'j', index: 0, color: 'blue' }, { label: 'pivot', index: 4, color: 'amber' }] },
      },
      {
        title: 'Swap 12 and 18 left of boundary',
        explanation: 'Both 12 ≤ 25 and 18 ≤ 25 swap into slots 0 and 1.',
        nodeId: 'swap',
        edgeId: 'e2',
        branch: 'Yes',
        codeLines: { python: [5, 6, 7], typescript: [5, 6, 7], java: [4, 5], cpp: [4] },
        variables: { pivot: 25, i: 1 },
        visual: { kind: 'array', values: [12, 18, 35, 40, 25], swapped: [0, 1], highlights: [4], caption: 'Partition invariant: [12, 18] ≤ 25 < [35, 40]' },
      },
      {
        title: 'Place pivot 25 at final index 2',
        explanation: 'Swap arr[2] (35) and pivot (25). 25 is permanently sorted at index 2!',
        nodeId: 'place',
        edgeId: 'e3',
        branch: 'Loop done',
        codeLines: { python: [8, 9], typescript: [10, 11], java: [8, 9], cpp: [5, 6] },
        variables: { p: 2, pivotFinal: 25 },
        visual: { kind: 'array', values: [12, 18, 25, 40, 35], sorted: [2], pointers: [{ label: 'p=2', index: 2, color: 'green' }], caption: 'Left [12,18] and Right [40,35] recurse independently' },
      },
      {
        title: 'Sorted: [12, 18, 25, 35, 40]',
        explanation: 'Recurse on [40, 35] → swap to [35, 40]. Whole array sorted in place!',
        nodeId: 'rec',
        edgeId: 'e4',
        codeLines: { python: [13, 14, 15], typescript: [15, 16, 17], java: [8, 9], cpp: [5, 6] },
        variables: { status: 'Sorted' },
        visual: { kind: 'array', values: [12, 18, 25, 35, 40], sorted: [0, 1, 2, 3, 4] },
      },
    ],
    examples: [{ title: 'Quickselect Kth Largest', input: 'k = 2', output: 'O(n) average', walkthrough: 'Recurse only into the partition containing index n − k.' }],
    relatedIds: ['merge-sort', 'heap-sort', 'divide-conquer'],
  },
  {
    id: 'heap-sort',
    slug: 'heap-sort',
    title: 'Heap Sort',
    category: 'search-sort',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'In-place sorting algorithm with guaranteed O(n log n) worst-case time and O(1) extra space using a max-heap.',
    mentalModel:
      'Build a tournament pyramid so the champion sits at the top. Move the champion to the finished podium at the back of the array, shrink the arena by 1, and crown the next champion.',
    detailedExplanation: [
      'Heap Sort combines the best worst-case guarantee of Merge Sort (O(n log n)) with the O(1) extra space of in-place partitioning.',
      'Phase 1 builds a max-heap bottom-up in O(n). Phase 2 repeatedly swaps the root (maximum) with the last unsorted element, shrinks heap size by 1, and sifts the new root down in O(log n).',
    ],
    howItWorks: [
      'Heapify array bottom-up from index n//2 − 1 down to 0.',
      'For end from n − 1 down to 1: swap arr[0] and arr[end].',
      'Sift down index 0 within heap range [0..end−1].',
    ],
    invariants: ['Suffix arr[end..n−1] is always globally sorted and contains the largest elements.'],
    useCases: ['Memory-constrained embedded systems requiring strict O(n log n) worst-case bounds and introsort fallback.'],
    pitfalls: ['Poor cache locality compared to Quick Sort on large modern CPUs; not stable.'],
    complexity: { timeBest: 'O(n log n)', timeAverage: 'O(n log n)', timeWorst: 'O(n log n)', space: 'O(1)' },
    code: {
      python: `def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        sift_down(arr, n, i)
    for end in range(n - 1, 0, -1):
        arr[0], arr[end] = arr[end], arr[0]
        sift_down(arr, end, 0)
    return arr`,
      typescript: `function heapSort(arr: number[]): number[] {
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(arr, n, i);
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    siftDown(arr, end, 0);
  }
  return arr;
}`,
      java: `static void heapSort(int[] a) {
    int n = a.length;
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, n, i);
    for (int end = n - 1; end > 0; end--) {
        int t = a[0]; a[0] = a[end]; a[end] = t;
        siftDown(a, end, 0);
    }
}`,
      cpp: `void heapSort(vector<int>& a) {
    int n = (int)a.size();
    for (int i = n / 2 - 1; i >= 0; --i) siftDown(a, n, i);
    for (int end = n - 1; end > 0; --end) {
        swap(a[0], a[end]);
        siftDown(a, end, 0);
    }
}`,
    },
    flowchart: {
      viewBoxWidth: 500,
      viewBoxHeight: 330,
      nodes: [
        { id: 'start', label: 'Build Max-Heap O(n)', type: 'start', x: 250, y: 36 },
        { id: 'swap', label: 'Swap root arr[0] ↔ arr[end]', type: 'process', x: 250, y: 122, w: 220, h: 46 },
        { id: 'sift', label: 'Sift down index 0 in [0..end−1]', type: 'process', x: 250, y: 215, w: 225, h: 46 },
        { id: 'end', label: 'Array Sorted O(1) space', type: 'end', x: 250, y: 300 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'swap' },
        { id: 'e2', from: 'swap', to: 'sift' },
        { id: 'e3', from: 'sift', to: 'end', label: 'end == 0' },
        { id: 'eb', from: 'sift', to: 'swap', path: 'M 137 215 L 65 215 L 65 122 L 138 122', label: 'end--', labelX: 82, labelY: 168 },
      ],
    },
    trace: [
      {
        title: 'Max-heap built: [15, 9, 12, 4, 6]',
        explanation: 'Maximum element 15 now sits at root index 0.',
        nodeId: 'start',
        codeLines: { python: [3, 4], typescript: [3], java: [3], cpp: [3] },
        variables: { heapSize: 5, maxRoot: 15 },
        visual: { kind: 'array', values: [15, 9, 12, 4, 6], highlights: [0], caption: 'Max-heap root ready to extract' },
      },
      {
        title: 'Swap 15 to back & sift down',
        explanation: 'Lock 15 at index 4; sift remaining heap so 12 rises to index 0.',
        nodeId: 'sift',
        edgeId: 'e2',
        codeLines: { python: [6, 7], typescript: [5, 6], java: [5, 6], cpp: [5, 6] },
        variables: { end: 4, locked: 15 },
        visual: { kind: 'array', values: [12, 9, 6, 4, 15], sorted: [4], highlights: [0], caption: 'Sorted suffix grows from right to left' },
      },
      {
        title: 'Complete: [4, 6, 9, 12, 15]',
        explanation: 'All elements extracted into sorted order with zero extra memory!',
        nodeId: 'end',
        edgeId: 'e3',
        branch: 'end == 0',
        codeLines: { python: [8], typescript: [8], java: [7], cpp: [7] },
        variables: { result: '[4, 6, 9, 12, 15]' },
        visual: { kind: 'array', values: [4, 6, 9, 12, 15], sorted: [0, 1, 2, 3, 4] },
      },
    ],
    examples: [{ title: 'Introsort Guard', input: 'Quick Sort exceeds 2·log(n) depth', output: 'Switches to Heap Sort', walkthrough: 'Prevents quadratic worst-case DoS attacks.' }],
    relatedIds: ['heaps', 'quick-sort', 'merge-sort'],
  },
  {
    id: 'counting-radix-sort',
    slug: 'counting-radix-sort',
    title: 'Counting & Radix Sort',
    category: 'search-sort',
    difficulty: 'Intermediate',
    type: 'Algorithm',
    summary: 'Break the Ω(n log n) comparison barrier to sort bounded integers in linear O(n + k) time.',
    mentalModel:
      'Instead of comparing playing cards face-to-face, sort them by tossing every 2 into the "2" bin, every 3 into the "3" bin, and reading the bins left to right.',
    detailedExplanation: [
      'Comparison sorts cannot beat Ω(n log n) in the worst case. Counting Sort sidesteps comparisons entirely by tallying integer occurrences in a bucket array of size k (value range) and reconstructing the sorted output in O(n + k).',
      'Radix Sort runs stable Counting Sort digit-by-digit from least significant digit (LSD) to most significant digit, sorting d-digit integers in O(d · (n + b)) linear time.',
    ],
    howItWorks: [
      'Find min/max range k and allocate count[k + 1] filled with zeros.',
      'Tally frequency: count[x] += 1 for each element x.',
      'Compute prefix sums of count[] to determine exact ending output positions.',
      'Walk input right-to-left placing each x at its stable position.',
    ],
    invariants: ['Iterating right-to-left during placement guarantees stability for Radix Sort.'],
    useCases: ['Sorting ages, HTTP status codes, fixed-width 32/64-bit integers, and suffix arrays.'],
    pitfalls: ['Terrible memory usage if value range k is huge (e.g., sorting 5 numbers between 0 and 10⁹).'],
    complexity: { timeBest: 'O(n + k)', timeAverage: 'O(n + k)', timeWorst: 'O(n + k)', space: 'O(n + k)', note: 'Linear time when k = O(n).' },
    code: {
      python: `def counting_sort(arr, max_val):
    count = [0] * (max_val + 1)
    for x in arr:
        count[x] += 1
    out = []
    for val, freq in enumerate(count):
        out.extend([val] * freq)
    return out`,
      typescript: `function countingSort(arr: number[], maxVal: number): number[] {
  const count = new Array(maxVal + 1).fill(0);
  for (const x of arr) count[x]++;
  const out: number[] = [];
  for (let v = 0; v <= maxVal; v++) {
    for (let c = 0; c < count[v]; c++) out.push(v);
  }
  return out;
}`,
      java: `static int[] countingSort(int[] arr, int maxVal) {
    int[] count = new int[maxVal + 1];
    for (int x : arr) count[x]++;
    int[] out = new int[arr.length];
    int idx = 0;
    for (int v = 0; v <= maxVal; v++)
        while (count[v]-- > 0) out[idx++] = v;
    return out;
}`,
      cpp: `vector<int> countingSort(const vector<int>& arr, int maxVal) {
    vector<int> count(maxVal + 1, 0), out;
    for (int x : arr) count[x]++;
    for (int v = 0; v <= maxVal; ++v)
        out.insert(out.end(), count[v], v);
    return out;
}`,
    },
    flowchart: {
      viewBoxWidth: 500,
      viewBoxHeight: 330,
      nodes: [
        { id: 'start', label: 'Allocate count[0..k]', type: 'start', x: 250, y: 36 },
        { id: 'tally', label: 'count[x] += 1 for each x', type: 'process', x: 250, y: 122, w: 205, h: 46 },
        { id: 'emit', label: 'Emit each value freq times', type: 'process', x: 250, y: 215, w: 215, h: 46 },
        { id: 'end', label: 'Return sorted array O(n+k)', type: 'end', x: 250, y: 300 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'tally' },
        { id: 'e2', from: 'tally', to: 'emit' },
        { id: 'e3', from: 'emit', to: 'end' },
      ],
    },
    trace: [
      {
        title: 'Tally frequencies into buckets 0..5',
        explanation: 'Input [4, 2, 2, 5, 1, 4] fills count[] = [0, 1, 2, 0, 2, 1].',
        nodeId: 'tally',
        edgeId: 'e1',
        codeLines: { python: [3, 4], typescript: [3], java: [3], cpp: [3] },
        variables: { count: '[0, 1, 2, 0, 2, 1]' },
        visual: {
          kind: 'array',
          values: [4, 2, 2, 5, 1, 4],
          secondaryArray: { label: 'count[0..5]', values: [0, 1, 2, 0, 2, 1], highlights: [1, 2, 4, 5] },
        },
      },
      {
        title: 'Reconstruct sorted output',
        explanation: 'Read buckets left-to-right: 1, 2, 2, 4, 4, 5. Zero element-to-element comparisons!',
        nodeId: 'end',
        edgeId: 'e3',
        codeLines: { python: [6, 7, 8], typescript: [5, 6, 7, 8], java: [6, 7, 8], cpp: [4, 5, 6] },
        variables: { result: '[1, 2, 2, 4, 4, 5]' },
        visual: { kind: 'array', values: [1, 2, 2, 4, 4, 5], sorted: [0, 1, 2, 3, 4, 5] },
      },
    ],
    examples: [{ title: 'Sort Colors (0,1,2)', input: '[2,0,2,1,1,0]', output: '[0,0,1,1,2,2]', walkthrough: 'k = 2 gives instant O(n) bucket counting.' }],
    relatedIds: ['prefix-sum', 'merge-sort', 'hash-tables'],
  },
];
