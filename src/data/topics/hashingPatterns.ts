import { DSATopic } from '../../types/dsa';

export const HASHING_PATTERNS_TOPICS: DSATopic[] = [
  {
    id: 'hash-tables',
    slug: 'hash-tables',
    title: 'Hash Tables & Collisions',
    category: 'hashing-patterns',
    difficulty: 'Beginner',
    type: 'Data Structure',
    summary: 'Map arbitrary keys to array buckets using a hash function for average O(1) lookup, insert, and delete.',
    mentalModel:
      'Think of a library coat check where a deterministic rule converts your name into a hook number. Most people get their own hook instantly; if two names map to the same hook (collision), you hang them on a short chain together.',
    detailedExplanation: [
      'A hash table pairs an underlying array of m buckets with a hash function h(key) % m that computes an integer slot for any hashable key.',
      'When two distinct keys map to the same bucket index, a collision occurs. Two primary strategies resolve it: separate chaining (each bucket holds a linked list or small array of pairs) and open addressing (linear/quadratic probing searches for the next empty slot inside the table itself).',
      'Performance depends on load factor α = n / m. When α exceeds a threshold (often 0.75), the table doubles its bucket array and rehashes every entry so average lookup stays O(1).',
    ],
    howItWorks: [
      'Compute bucket index = hash(key) % capacity.',
      'Inspect that bucket: if key already exists, update its value; otherwise append (key, value).',
      'On lookup, jump directly to bucket index and scan the short chain.',
      'If load factor exceeds 0.75, double capacity and re-insert all pairs.',
    ],
    invariants: [
      'Equal keys must always produce identical hash codes.',
      'With a uniform hash function and bounded load factor, expected bucket chain length is O(1).',
    ],
    useCases: [
      'Counting frequencies, deduplication, and O(1) complement lookups (Two Sum).',
      'Database indexes, DNS caches, compilers’ symbol tables, and memoization maps.',
    ],
    pitfalls: [
      'Using mutable objects (lists/arrays) as hash keys breaks invariants after mutation.',
      'Adversarial inputs crafted to trigger identical hashes degrade performance to O(n).',
      'Hash tables do NOT preserve sorted key order.',
    ],
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(1) get / put / delete',
      timeWorst: 'O(n) all collide',
      space: 'O(n)',
      note: 'Rehashing costs O(n) occasionally, amortized O(1) per insertion.',
    },
    code: {
      python: `def two_sum(nums, target):
    seen = {}  # value -> index
    for i, x in enumerate(nums):
        comp = target - x
        if comp in seen:
            return [seen[comp], i]
        seen[x] = i
    return []`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (seen.has(comp)) {
      return [seen.get(comp)!, i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
      java: `static int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int comp = target - nums[i];
        if (seen.containsKey(comp)) {
            return new int[]{ seen.get(comp), i };
        }
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
      cpp: `vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); ++i) {
        int comp = target - nums[i];
        if (seen.count(comp)) return { seen[comp], i };
        seen[nums[i]] = i;
    }
    return {};
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'Init empty HashMap', type: 'start', x: 260, y: 36 },
        { id: 'loop', label: 'Compute comp = target − x', type: 'process', x: 260, y: 120 },
        { id: 'check', label: 'comp in seen?', type: 'decision', x: 260, y: 215, w: 155, h: 66 },
        { id: 'put', label: 'seen[x] = i; next i', type: 'process', x: 100, y: 215, w: 130, h: 46 },
        { id: 'found', label: 'Return [seen[comp], i]', type: 'end', x: 260, y: 325 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'loop' },
        { id: 'e2', from: 'loop', to: 'check' },
        { id: 'e3', from: 'check', to: 'found', label: 'Yes' },
        { id: 'e4', from: 'check', to: 'put', label: 'No' },
        { id: 'e_back', from: 'put', to: 'loop', path: 'M 100 192 L 100 120 L 172 120', label: 'Next', labelX: 112, labelY: 108 },
      ],
    },
    trace: [
      {
        title: 'Insert 2 → bucket 2',
        explanation: 'i = 0, x = 2, comp = 7. Bucket 2 is empty; store (2, idx 0).',
        nodeId: 'put',
        edgeId: 'e4',
        branch: 'No',
        codeLines: { python: [4, 5, 7], typescript: [4, 5, 8], java: [4, 5, 8], cpp: [4, 5, 6] },
        variables: { i: 0, x: 2, comp: 7, target: 9 },
        visual: {
          kind: 'hashtable',
          formula: 'bucket = key % 5',
          buckets: [
            { index: 0, entries: [] },
            { index: 1, entries: [] },
            { index: 2, entries: [{ key: '2', val: '0', status: 'active' }] },
            { index: 3, entries: [] },
            { index: 4, entries: [] },
          ],
          caption: 'nums = [2, 11, 7, 15], target = 9',
        },
      },
      {
        title: 'Insert 11 → bucket 1',
        explanation: 'i = 1, x = 11, comp = −2. Not found; hash 11 % 5 = 1.',
        nodeId: 'put',
        edgeId: 'e_back',
        codeLines: { python: [4, 5, 7], typescript: [4, 5, 8], java: [4, 5, 8], cpp: [4, 5, 6] },
        variables: { i: 1, x: 11, comp: -2 },
        visual: {
          kind: 'hashtable',
          formula: '11 % 5 = 1',
          buckets: [
            { index: 0, entries: [] },
            { index: 1, entries: [{ key: '11', val: '1', status: 'active' }] },
            { index: 2, entries: [{ key: '2', val: '0' }] },
            { index: 3, entries: [] },
            { index: 4, entries: [] },
          ],
        },
      },
      {
        title: 'Collision demo & lookup: x = 7',
        explanation: '7 % 5 = 2! Bucket 2 already holds key 2 (collision). Comparing keys finds comp = 2 immediately!',
        nodeId: 'check',
        edgeId: 'e2',
        codeLines: { python: [4, 5], typescript: [4, 5], java: [4, 5], cpp: [4, 5] },
        variables: { i: 2, x: 7, comp: 2, bucket: '2 % 5 = 2' },
        visual: {
          kind: 'hashtable',
          formula: 'comp = 2 → 2 % 5 = 2 (HIT!)',
          buckets: [
            { index: 0, entries: [] },
            { index: 1, entries: [{ key: '11', val: '1' }] },
            { index: 2, entries: [{ key: '2', val: '0', status: 'found' }, { key: '7', val: '2', status: 'collision' }] },
            { index: 3, entries: [] },
            { index: 4, entries: [] },
          ],
          caption: 'Separate chaining stores colliding keys in bucket 2',
        },
      },
      {
        title: 'Return [0, 2]',
        explanation: 'nums[0] + nums[2] = 2 + 7 = 9. Solved in single O(n) pass!',
        nodeId: 'found',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [6], typescript: [6], java: [6], cpp: [5] },
        variables: { result: '[0, 2]' },
        visual: {
          kind: 'hashtable',
          formula: 'Lookup O(1) average',
          buckets: [
            { index: 0, entries: [] },
            { index: 1, entries: [{ key: '11', val: '1' }] },
            { index: 2, entries: [{ key: '2', val: '0', status: 'found' }] },
            { index: 3, entries: [] },
            { index: 4, entries: [] },
          ],
          caption: 'Found pair indices [0, 2] without nested loops',
        },
      },
    ],
    examples: [
      { title: 'Two Sum', input: 'nums=[2,7,11,15], target=9', output: '[0, 1]', walkthrough: 'Each number checks if its complement already lives in the map.' },
      { title: 'Group Anagrams', input: '["eat","tea","tan"]', output: '[["eat","tea"],["tan"]]', walkthrough: 'Key each word by its sorted characters or 26-count tuple.' },
    ],
    relatedIds: ['arrays', 'lru-cache', 'prefix-sum'],
  },
  {
    id: 'two-pointers',
    slug: 'two-pointers',
    title: 'Two Pointers',
    category: 'hashing-patterns',
    difficulty: 'Beginner',
    type: 'Technique',
    summary: 'Coordinate two indices across sorted arrays or linked lists to cut quadratic brute-force scans down to O(n).',
    mentalModel:
      'Think of two people reading a sorted phone book from opposite ends to find two entries summing to a target. If the combined value is too big, the right person steps left; if too small, the left person steps right.',
    detailedExplanation: [
      'Two pointers eliminate redundant pairs by exploiting monotonicity—typically in a sorted array. Each comparison lets you safely discard an entire row or column of candidate pairs in O(1).',
      'There are two primary flavors: opposite-direction pointers (start at 0 and n−1, used for Two Sum II, Container With Most Water, palindromes) and same-direction slow/fast pointers (used for in-place deduplication, partitioning, and cycle detection).',
    ],
    howItWorks: [
      'Sort the input first if needed (O(n log n)) or verify sortedness.',
      'Place left = 0 and right = n - 1.',
      'Evaluate sum = arr[left] + arr[right].',
      'If sum < target, increment left (only way to grow sum); if sum > target, decrement right.',
    ],
    invariants: [
      'Every discarded element outside [left, right] cannot form a valid pair with any remaining element.',
      'Since left only increases and right only decreases, total loop iterations are at most n.',
    ],
    useCases: [
      'Pair/triplet sums (Two Sum II, 3Sum), Container With Most Water.',
      'Removing duplicates in-place from a sorted array.',
      'Merging two sorted lists in Merge Sort.',
    ],
    pitfalls: [
      'Applying opposite-direction two pointers on an unsorted array (breaks monotonicity).',
      'Forgetting to skip duplicate values in 3Sum results.',
    ],
    complexity: {
      timeBest: 'O(1)',
      timeAverage: 'O(n)',
      timeWorst: 'O(n) sorted / O(n log n) unsorted',
      space: 'O(1)',
      note: 'Zero auxiliary data structures needed.',
    },
    code: {
      python: `def two_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        s = nums[left] + nums[right]
        if s == target:
            return [left, right]
        elif s < target:
            left += 1
        else:
            right -= 1
    return []`,
      typescript: `function twoSumSorted(nums: number[], target: number): number[] {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [];
}`,
      java: `static int[] twoSumSorted(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) return new int[]{ left, right };
        if (sum < target) left++;
        else right--;
    }
    return new int[]{};
}`,
      cpp: `vector<int> twoSumSorted(const vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) return { left, right };
        if (sum < target) left++;
        else right--;
    }
    return {};
}`,
    },
    flowchart: {
      viewBoxWidth: 540,
      viewBoxHeight: 380,
      nodes: [
        { id: 'start', label: 'left = 0, right = n − 1', type: 'start', x: 270, y: 36 },
        { id: 'cond', label: 'left < right?', type: 'decision', x: 270, y: 120, w: 140, h: 62 },
        { id: 'cmp', label: 'sum vs target', type: 'decision', x: 270, y: 222, w: 155, h: 68 },
        { id: 'inc', label: 'left += 1', type: 'process', x: 95, y: 222, w: 112, h: 44 },
        { id: 'dec', label: 'right −= 1', type: 'process', x: 445, y: 222, w: 112, h: 44 },
        { id: 'end', label: 'Return [left, right]', type: 'end', x: 270, y: 332 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'cmp', label: 'Yes' },
        { id: 'e3', from: 'cmp', to: 'inc', label: '< target' },
        { id: 'e4', from: 'cmp', to: 'dec', label: '> target' },
        { id: 'e5', from: 'cmp', to: 'end', label: '== target' },
        { id: 'e_l', from: 'inc', to: 'cond', path: 'M 95 200 L 95 120 L 198 120', label: 'Retry', labelX: 115, labelY: 108 },
        { id: 'e_r', from: 'dec', to: 'cond', path: 'M 445 200 L 445 120 L 342 120', label: 'Retry', labelX: 420, labelY: 108 },
      ],
    },
    trace: [
      {
        title: 'Place L=0, R=5 (target = 16)',
        explanation: 'sum = 1 + 18 = 19 > 16. Since array is sorted, only decrementing R can reduce sum.',
        nodeId: 'dec',
        edgeId: 'e4',
        branch: '> target',
        codeLines: { python: [4, 9, 10], typescript: [5, 8], java: [4, 7], cpp: [4, 7] },
        variables: { left: 0, right: 5, sum: 19, target: 16 },
        visual: { kind: 'array', values: [1, 4, 6, 9, 12, 18], compare: [0, 5], pointers: [{ label: 'L', index: 0, color: 'blue' }, { label: 'R', index: 5, color: 'amber' }], caption: '1 + 18 = 19 > 16 → move R left' },
      },
      {
        title: 'Try L=0, R=4 → sum = 13',
        explanation: 'sum = 1 + 12 = 13 < 16. Move L right to increase sum.',
        nodeId: 'inc',
        edgeId: 'e3',
        branch: '< target',
        codeLines: { python: [4, 7, 8], typescript: [5, 7], java: [4, 6], cpp: [4, 6] },
        variables: { left: 0, right: 4, sum: 13, target: 16 },
        visual: { kind: 'array', values: [1, 4, 6, 9, 12, 18], compare: [0, 4], pointers: [{ label: 'L', index: 0, color: 'blue' }, { label: 'R', index: 4, color: 'amber' }], caption: '1 + 12 = 13 < 16 → move L right' },
      },
      {
        title: 'Match L=1, R=4 → sum = 16',
        explanation: '4 + 12 = 16 == target! Return [1, 4] immediately.',
        nodeId: 'end',
        edgeId: 'e5',
        branch: '== target',
        codeLines: { python: [5, 6], typescript: [6], java: [5], cpp: [5] },
        variables: { left: 1, right: 4, sum: 16, result: '[1, 4]' },
        visual: { kind: 'array', values: [1, 4, 6, 9, 12, 18], found: [1, 4], pointers: [{ label: 'L', index: 1, color: 'green' }, { label: 'R', index: 4, color: 'green' }], caption: 'Found in 3 steps instead of 15 pairs' },
      },
    ],
    examples: [
      { title: 'Container With Most Water', input: '[1,8,6,2,5,4,8,3,7]', output: '49', walkthrough: 'Always move the shorter wall inward since height is limited by it.' },
      { title: 'Move Zeroes', input: '[0,1,0,3,12]', output: '[1,3,12,0,0]', walkthrough: 'Slow pointer tracks next write index for non-zero values.' },
    ],
    relatedIds: ['sliding-window', 'arrays', 'strings', 'binary-search'],
  },
  {
    id: 'sliding-window',
    slug: 'sliding-window',
    title: 'Sliding Window',
    category: 'hashing-patterns',
    difficulty: 'Intermediate',
    type: 'Technique',
    summary: 'Maintain a dynamic contiguous subarray or substring window, updating aggregates incrementally in O(n) total time.',
    mentalModel:
      'Imagine sliding a rectangular cutout frame across a painted mural. Instead of repainting what you see inside from scratch each inch, you only add the new pixel entering the right edge and drop the old pixel leaving the left edge.',
    detailedExplanation: [
      'Sliding window solves contiguous subarray/substring problems in linear time by keeping a window [left, right] and incrementally updating running state (sum, frequency map, distinct count) instead of recomputing from scratch.',
      'Fixed-size windows keep length k constant by adding arr[right] and subtracting arr[right - k] simultaneously.',
      'Variable-size windows expand right to satisfy a condition (e.g., sum ≥ target) and shrink left as tightly as possible while preserving validity (or restoring validity when duplicates appear).',
    ],
    howItWorks: [
      'Initialize left = 0 and running window state (e.g., windowSum = 0).',
      'Advance right across the array, folding arr[right] into the window.',
      'Once the window reaches size k (or breaks a constraint), update the best answer and remove arr[left], incrementing left.',
    ],
    invariants: [
      'Both left and right move strictly forward from 0 to n − 1, guaranteeing O(n) total work.',
      'Window aggregate exactly reflects elements within [left, right].',
    ],
    useCases: [
      'Max sum subarray of size k, moving averages, network throughput smoothing.',
      'Longest substring without repeating characters.',
      'Minimum window substring covering a required character set.',
    ],
    pitfalls: [
      'Variable-size sum ≥ target fails if the array contains negative numbers (use Prefix Sum + Monotonic Deque/HashMap instead).',
      'Forgetting to decrement or remove zero-count keys from frequency maps.',
    ],
    complexity: {
      timeBest: 'O(n)',
      timeAverage: 'O(n)',
      timeWorst: 'O(n)',
      space: 'O(1) fixed / O(k) freq map',
      note: 'Each element enters and exits the window at most once.',
    },
    code: {
      python: `def max_subarray_sum(nums, k):
    window_sum = sum(nums[:k])
    best = window_sum
    for right in range(k, len(nums)):
        window_sum += nums[right] - nums[right - k]
        best = max(best, window_sum)
    return best`,
      typescript: `function maxSubarraySum(nums: number[], k: number): number {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i];
  let best = windowSum;
  for (let right = k; right < nums.length; right++) {
    windowSum += nums[right] - nums[right - k];
    best = Math.max(best, windowSum);
  }
  return best;
}`,
      java: `static int maxSubarraySum(int[] nums, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += nums[i];
    int best = windowSum;
    for (int right = k; right < nums.length; right++) {
        windowSum += nums[right] - nums[right - k];
        best = Math.max(best, windowSum);
    }
    return best;
}`,
      cpp: `int maxSubarraySum(const vector<int>& nums, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; ++i) windowSum += nums[i];
    int best = windowSum;
    for (int right = k; right < (int)nums.size(); ++right) {
        windowSum += nums[right] - nums[right - k];
        best = max(best, windowSum);
    }
    return best;
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 370,
      nodes: [
        { id: 'start', label: 'Sum first k items', type: 'start', x: 260, y: 38 },
        { id: 'cond', label: 'right < n?', type: 'decision', x: 260, y: 128, w: 140, h: 64 },
        { id: 'slide', label: 'sum += nums[r] − nums[r−k]', type: 'process', x: 260, y: 235, w: 210, h: 48 },
        { id: 'upd', label: 'best = max(best, sum)', type: 'process', x: 260, y: 315, w: 180, h: 44 },
        { id: 'end', label: 'Return best', type: 'end', x: 430, y: 128, w: 112, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'cond' },
        { id: 'e2', from: 'cond', to: 'end', label: 'No' },
        { id: 'e3', from: 'cond', to: 'slide', label: 'Yes' },
        { id: 'e4', from: 'slide', to: 'upd' },
        { id: 'e_back', from: 'upd', to: 'cond', path: 'M 170 315 L 65 315 L 65 128 L 188 128', label: 'right++', labelX: 85, labelY: 225 },
      ],
    },
    trace: [
      {
        title: 'Initial window [0..2], sum = 7',
        explanation: 'First k=3 elements: 2 + 1 + 4 = 7. Set best = 7.',
        nodeId: 'start',
        codeLines: { python: [2, 3], typescript: [2, 3, 4], java: [2, 3, 4], cpp: [2, 3, 4] },
        variables: { window: '[0..2]', sum: 7, best: 7 },
        visual: { kind: 'array', values: [2, 1, 4, 3, 6, 2], window: { start: 0, end: 2, label: 'sum = 7' }, caption: 'Fixed window size k = 3' },
      },
      {
        title: 'Slide to [1..3], sum = 8',
        explanation: 'Add nums[3]=3, drop nums[0]=2 → sum = 7 + 3 − 2 = 8. Update best = 8.',
        nodeId: 'slide',
        edgeId: 'e3',
        branch: 'Yes',
        codeLines: { python: [5, 6], typescript: [6, 7], java: [6, 7], cpp: [6, 7] },
        variables: { right: 3, added: 3, removed: 2, sum: 8, best: 8 },
        visual: { kind: 'array', values: [2, 1, 4, 3, 6, 2], window: { start: 1, end: 3, label: 'sum = 8' }, caption: 'Incremental update in O(1)' },
      },
      {
        title: 'Slide to [2..4], sum = 13',
        explanation: 'Add nums[4]=6, drop nums[1]=1 → sum = 8 + 6 − 1 = 13. New best = 13!',
        nodeId: 'upd',
        edgeId: 'e4',
        codeLines: { python: [5, 6], typescript: [6, 7], java: [6, 7], cpp: [6, 7] },
        variables: { right: 4, added: 6, removed: 1, sum: 13, best: 13 },
        visual: { kind: 'array', values: [2, 1, 4, 3, 6, 2], window: { start: 2, end: 4, label: 'sum = 13 (best)' }, found: [2, 3, 4], caption: 'Best window located: [4, 3, 6]' },
      },
      {
        title: 'Slide to [3..5], sum = 11',
        explanation: 'Add nums[5]=2, drop nums[2]=4 → sum = 11. best stays 13.',
        nodeId: 'slide',
        edgeId: 'e_back',
        codeLines: { python: [5, 6], typescript: [6, 7], java: [6, 7], cpp: [6, 7] },
        variables: { right: 5, sum: 11, best: 13 },
        visual: { kind: 'array', values: [2, 1, 4, 3, 6, 2], window: { start: 3, end: 5, label: 'sum = 11' } },
      },
      {
        title: 'Return best = 13',
        explanation: 'right reached n. Return maximum sum 13 in O(n) time and O(1) space.',
        nodeId: 'end',
        edgeId: 'e2',
        branch: 'No',
        codeLines: { python: [7], typescript: [9], java: [9], cpp: [9] },
        variables: { result: 13 },
        visual: { kind: 'array', values: [2, 1, 4, 3, 6, 2], found: [2, 3, 4], caption: 'Maximum k=3 subarray sum is 13' },
      },
    ],
    examples: [
      { title: 'Longest Unique Substring', input: '"abcabcbb"', output: '3 ("abc")', walkthrough: 'Shrink left past the previous occurrence when a duplicate enters.' },
      { title: 'Min Size Subarray Sum', input: 'target=7, [2,3,1,2,4,3]', output: '2 ([4,3])', walkthrough: 'Expand right until sum ≥ 7, then shrink left greedily.' },
    ],
    relatedIds: ['two-pointers', 'prefix-sum', 'monotonic-stack', 'queues-deques'],
  },
  {
    id: 'prefix-sum',
    slug: 'prefix-sum',
    title: 'Prefix Sum',
    category: 'hashing-patterns',
    difficulty: 'Beginner',
    type: 'Technique',
    summary: 'Precompute cumulative sums so any static range sum query executes in instant O(1) time.',
    mentalModel:
      'Think of mile markers along a highway. To find the distance between Exit 12 and Exit 47, you simply subtract MileMarker[47] − MileMarker[12] instead of re-driving the road.',
    detailedExplanation: [
      'Prefix sums transform an array A of length n into a cumulative array P of length n + 1 where P[0] = 0 and P[i + 1] = P[i] + A[i].',
      'Any subarray sum from index L to R inclusive is computed immediately via P[R + 1] − P[L] in O(1) time—turning Q range queries from O(Q · n) into O(n + Q).',
      'Paired with a Hash Map, prefix sums solve "Subarray Sum Equals K" even when negative numbers exist (where sliding window fails): count how many prior prefixes equal currentSum − k.',
    ],
    howItWorks: [
      'Allocate P of length n + 1 initialized with P[0] = 0.',
      'Fill P[i + 1] = P[i] + nums[i] for each i from 0 to n − 1.',
      'Answer any range sum [L, R] using P[R + 1] − P[L].',
    ],
    invariants: [
      'P[k] equals the exact sum of the first k elements nums[0..k−1].',
      'P[0] = 0 cleanly handles subarrays starting at index 0 with zero branch checks.',
    ],
    useCases: [
      'Range sum queries on immutable arrays and 2D image integral tables (summed-area tables).',
      'Subarray Sum Equals K with negative integers.',
      'Pivot index and product-of-array-except-self patterns.',
    ],
    pitfalls: [
      'Off-by-one confusion between P[R] − P[L−1] and P[R+1] − P[L] (prefer the n+1 zero-padded form).',
      'Using prefix sums when the array receives frequent point updates (use Fenwick Tree or Segment Tree instead).',
    ],
    complexity: {
      timeBest: 'O(1) per query',
      timeAverage: 'O(n) build, O(1) query',
      timeWorst: 'O(n) build, O(1) query',
      space: 'O(n)',
      note: 'Optimal for read-heavy static range queries.',
    },
    code: {
      python: `def build_prefix(nums):
    prefix = [0] * (len(nums) + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    return prefix

def range_sum(prefix, left, right):
    return prefix[right + 1] - prefix[left]`,
      typescript: `function buildPrefix(nums: number[]): number[] {
  const prefix = new Array(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }
  return prefix;
}

function rangeSum(prefix: number[], left: number, right: number): number {
  return prefix[right + 1] - prefix[left];
}`,
      java: `static int[] buildPrefix(int[] nums) {
    int[] prefix = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    return prefix;
}
static int rangeSum(int[] prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];
}`,
      cpp: `vector<int> buildPrefix(const vector<int>& nums) {
    vector<int> prefix(nums.size() + 1, 0);
    for (size_t i = 0; i < nums.size(); ++i)
        prefix[i + 1] = prefix[i] + nums[i];
    return prefix;
}
int rangeSum(const vector<int>& p, int l, int r) {
    return p[r + 1] - p[l];
}`,
    },
    flowchart: {
      viewBoxWidth: 520,
      viewBoxHeight: 350,
      nodes: [
        { id: 'start', label: 'P[0] = 0', type: 'start', x: 260, y: 38 },
        { id: 'build', label: 'P[i+1] = P[i] + nums[i]', type: 'process', x: 260, y: 128, w: 200, h: 48 },
        { id: 'query', label: 'Query range [L, R]', type: 'io', x: 260, y: 222, w: 180, h: 46 },
        { id: 'end', label: 'Return P[R+1] − P[L]', type: 'end', x: 260, y: 312 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'build' },
        { id: 'e2', from: 'build', to: 'query', label: 'O(n) complete' },
        { id: 'e3', from: 'query', to: 'end', label: 'O(1) answer' },
      ],
    },
    trace: [
      {
        title: 'Initialize P[0] = 0',
        explanation: 'Create a zero-padded prefix array of length n + 1 = 6.',
        nodeId: 'start',
        codeLines: { python: [2], typescript: [2], java: [2], cpp: [2] },
        variables: { n: 5, 'P[0]': 0 },
        visual: {
          kind: 'array',
          values: [3, 1, 4, 2, 5],
          secondaryArray: { label: 'prefix P', values: [0, '?', '?', '?', '?', '?'], highlights: [0] },
          caption: 'Zero sentinel simplifies index math',
        },
      },
      {
        title: 'Accumulate prefix sums',
        explanation: 'Add elements left-to-right: 0, 3, 4, 8, 10, 15.',
        nodeId: 'build',
        edgeId: 'e1',
        codeLines: { python: [3, 4], typescript: [3, 4, 5], java: [3, 4, 5], cpp: [3, 4] },
        variables: { prefix: '[0, 3, 4, 8, 10, 15]' },
        visual: {
          kind: 'array',
          values: [3, 1, 4, 2, 5],
          secondaryArray: { label: 'prefix P', values: [0, 3, 4, 8, 10, 15], highlights: [1, 2, 3, 4, 5] },
          caption: 'Running cumulative totals computed in O(n)',
        },
      },
      {
        title: 'Query range [L=1, R=3]',
        explanation: 'Need sum of nums[1..3] = 1 + 4 + 2. Read P[4] = 10 and P[1] = 3.',
        nodeId: 'query',
        edgeId: 'e2',
        codeLines: { python: [7, 8], typescript: [9, 10], java: [8, 9], cpp: [7, 8] },
        variables: { L: 1, R: 3, 'P[R+1]': 10, 'P[L]': 3 },
        visual: {
          kind: 'array',
          values: [3, 1, 4, 2, 5],
          window: { start: 1, end: 3, label: 'Target range' },
          secondaryArray: { label: 'prefix P', values: [0, 3, 4, 8, 10, 15], highlights: [1, 4] },
          caption: 'Select P[4] and P[1] directly',
        },
      },
      {
        title: 'Return 10 − 3 = 7',
        explanation: 'Verified: 1 + 4 + 2 = 7, answered in constant O(1) time.',
        nodeId: 'end',
        edgeId: 'e3',
        codeLines: { python: [8], typescript: [10], java: [9], cpp: [8] },
        variables: { answer: 7 },
        visual: {
          kind: 'array',
          values: [3, 1, 4, 2, 5],
          found: [1, 2, 3],
          secondaryArray: { label: 'P[4] − P[1]', values: [10, '−', 3, '=', 7], highlights: [4] },
        },
      },
    ],
    examples: [
      { title: 'Subarray Sum Equals K', input: '[1,1,1], k = 2', output: '2', walkthrough: 'Track seen prefix counts; add freq[currSum - k] at each index.' },
      { title: '2D Region Sum', input: 'Rectangle (r1,c1) to (r2,c2)', output: 'O(1) query', walkthrough: 'Inclusion-exclusion over 2D cumulative sums.' },
    ],
    relatedIds: ['segment-fenwick-tree', 'sliding-window', 'hash-tables', 'arrays'],
  },
];
