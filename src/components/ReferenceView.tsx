import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ReferenceViewProps {
  onSelectTopic: (id: string) => void;
}

const DECISION_PATTERNS = [
  {
    clue: 'Sorted array or monotonic answer space',
    pattern: 'Binary Search',
    topicId: 'binary-search',
    complexity: 'O(log n)',
    note: 'Discard half the range per comparison.',
  },
  {
    clue: 'Pair / triplet sum in sorted array',
    pattern: 'Two Pointers',
    topicId: 'two-pointers',
    complexity: 'O(n)',
    note: 'Converge left/right inward without nested loops.',
  },
  {
    clue: 'Contiguous subarray / substring with constraint',
    pattern: 'Sliding Window',
    topicId: 'sliding-window',
    complexity: 'O(n)',
    note: 'Expand right, shrink left incrementally (non-negative sums).',
  },
  {
    clue: 'Subarray sum = K with negative numbers',
    pattern: 'Prefix Sum + Hash Map',
    topicId: 'prefix-sum',
    complexity: 'O(n)',
    note: 'Look up runningSum − K in seen prefix frequencies.',
  },
  {
    clue: 'Next greater / smaller element or span',
    pattern: 'Monotonic Stack',
    topicId: 'monotonic-stack',
    complexity: 'O(n)',
    note: 'Maintain strictly increasing/decreasing stack of indices.',
  },
  {
    clue: 'Top-K, Kth largest, or k-way merge',
    pattern: 'Heap / Priority Queue',
    topicId: 'heaps',
    complexity: 'O(n log k)',
    note: 'Keep a bounded min-heap of size k.',
  },
  {
    clue: 'Shortest path in unweighted graph / grid',
    pattern: 'Breadth-First Search (BFS)',
    topicId: 'bfs',
    complexity: 'O(V + E)',
    note: 'Mark visited at enqueue time to avoid duplicates.',
  },
  {
    clue: 'Shortest path with non-negative weights',
    pattern: "Dijkstra's Algorithm",
    topicId: 'dijkstra',
    complexity: 'O((V+E) log V)',
    note: 'Switch to Bellman-Ford if negative edges exist.',
  },
  {
    clue: 'Course / task ordering with prerequisites',
    pattern: 'Topological Sort',
    topicId: 'topological-sort',
    complexity: 'O(V + E)',
    note: 'Kahn’s indegree queue detects cycles cleanly.',
  },
  {
    clue: 'Dynamic connectivity or cycle checks',
    pattern: 'Union-Find (DSU)',
    topicId: 'union-find',
    complexity: 'O(α(n))',
    note: 'Combine path compression + union by rank.',
  },
  {
    clue: 'Prefix lookup / autocomplete on strings',
    pattern: 'Trie (Prefix Tree)',
    topicId: 'tries',
    complexity: 'O(L)',
    note: 'Independent of dictionary size n.',
  },
  {
    clue: 'Generate all subsets, permutations, boards',
    pattern: 'Backtracking',
    topicId: 'backtracking',
    complexity: 'O(2ⁿ) / O(n!)',
    note: 'Choose → Explore → Unchoose with early pruning.',
  },
  {
    clue: 'Optimal value over overlapping choices',
    pattern: 'Dynamic Programming',
    topicId: 'dynamic-programming',
    complexity: 'O(states × trans)',
    note: 'Define dp[state], recurrence, base case, and order.',
  },
  {
    clue: 'Frequent updates AND range sum/min queries',
    pattern: 'Segment / Fenwick Tree',
    topicId: 'segment-fenwick-tree',
    complexity: 'O(log n)',
    note: 'Prefer Fenwick for simple prefix sums/XOR.',
  },
];

const SORTING_SUMMARY = [
  { name: 'Merge Sort', best: 'Θ(n log n)', avg: 'Θ(n log n)', worst: 'Θ(n log n)', space: 'O(n)', stable: 'Yes' },
  { name: 'Quick Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'No' },
  { name: 'Heap Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: 'No' },
  { name: 'Counting Sort', best: 'O(n + k)', avg: 'O(n + k)', worst: 'O(n + k)', space: 'O(n + k)', stable: 'Yes' },
  { name: 'Radix Sort', best: 'O(d(n+b))', avg: 'O(d(n+b))', worst: 'O(d(n+b))', space: 'O(n + b)', stable: 'Yes' },
];

export const ReferenceView: React.FC<ReferenceViewProps> = ({ onSelectTopic }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
      <header className="space-y-2 pb-5 border-b border-[#E2E8F0] dark:border-[#1F2A40]">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
          Quick Reference &amp; Pattern Guide
        </h1>
        <p className="text-base text-[#475569] dark:text-[#94A3B8] max-w-2xl">
          Match problem clues directly to the optimal data structure or algorithmic pattern, and compare sorting tradeoffs at a glance.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#0F172A] dark:text-white">
          When to Use Which Pattern?
        </h2>
        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-[#0D1424] border-b border-[#E2E8F0] dark:border-[#1F2A40] text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                <th className="py-3 px-4">Problem Signal</th>
                <th className="py-3 px-4">Recommended Pattern</th>
                <th className="py-3 px-4">Typical Time</th>
                <th className="py-3 px-4">Key Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#1F2A40]">
              {DECISION_PATTERNS.map((row) => (
                <tr key={row.pattern} className="hover:bg-[#F8FAFC] dark:hover:bg-[#162033] transition-colors">
                  <td className="py-3 px-4 text-[#0F172A] dark:text-[#F1F5F9]">{row.clue}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => onSelectTopic(row.topicId)}
                      className="inline-flex items-center gap-1 font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>{row.pattern}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#334155] dark:text-[#CBD5E1] whitespace-nowrap">
                    {row.complexity}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#64748B] dark:text-[#94A3B8]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#0F172A] dark:text-white">
          Sorting Algorithms Comparison
        </h2>
        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-[#0D1424] border-b border-[#E2E8F0] dark:border-[#1F2A40] text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                <th className="py-3 px-4">Algorithm</th>
                <th className="py-3 px-4">Best</th>
                <th className="py-3 px-4">Average</th>
                <th className="py-3 px-4">Worst</th>
                <th className="py-3 px-4">Space</th>
                <th className="py-3 px-4">Stable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#1F2A40]">
              {SORTING_SUMMARY.map((s) => (
                <tr key={s.name} className="hover:bg-[#F8FAFC] dark:hover:bg-[#162033]">
                  <td className="py-3 px-4 font-medium text-[#0F172A] dark:text-[#F1F5F9]">{s.name}</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#059669] dark:text-[#34D399]">
                    {s.best}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#0F172A] dark:text-white">
                    {s.avg}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#BE123C] dark:text-[#FB7185]">
                    {s.worst}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#0369A1] dark:text-[#38BDF8]">
                    {s.space}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#334155] dark:text-[#CBD5E1]">{s.stable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2A40] space-y-3">
          <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
            Constraint-to-Complexity Rule of Thumb
          </h3>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Approximate upper bound to stay well within ~10⁸ operations/sec:
          </p>
          <ul className="space-y-2 text-xs font-mono tabular-nums text-[#334155] dark:text-[#CBD5E1] pt-1">
            <li className="flex justify-between border-b border-[#F1F5F9] dark:border-[#1F2A40] pb-1.5">
              <span>n ≤ 10</span>
              <span className="text-[#0369A1] dark:text-[#38BDF8] font-semibold">O(n!) · Permutations</span>
            </li>
            <li className="flex justify-between border-b border-[#F1F5F9] dark:border-[#1F2A40] pb-1.5">
              <span>n ≤ 20</span>
              <span className="text-[#0369A1] dark:text-[#38BDF8] font-semibold">O(2ⁿ) · Bitmask / Backtrack</span>
            </li>
            <li className="flex justify-between border-b border-[#F1F5F9] dark:border-[#1F2A40] pb-1.5">
              <span>n ≤ 500</span>
              <span className="text-[#0369A1] dark:text-[#38BDF8] font-semibold">O(n³) · Floyd-Warshall / 3D DP</span>
            </li>
            <li className="flex justify-between border-b border-[#F1F5F9] dark:border-[#1F2A40] pb-1.5">
              <span>n ≤ 5,000</span>
              <span className="text-[#0369A1] dark:text-[#38BDF8] font-semibold">O(n²) · 2D DP / Nested Loops</span>
            </li>
            <li className="flex justify-between border-b border-[#F1F5F9] dark:border-[#1F2A40] pb-1.5">
              <span>n ≤ 200,000</span>
              <span className="text-[#0369A1] dark:text-[#38BDF8] font-semibold">O(n log n) · Sort / Heap / SegTree</span>
            </li>
            <li className="flex justify-between">
              <span>n ≥ 1,000,000</span>
              <span className="text-[#059669] dark:text-[#34D399] font-semibold">O(n) or O(log n)</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2A40] space-y-3">
          <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
            Flowchart Symbol Legend
          </h3>
          <div className="space-y-3 text-sm text-[#475569] dark:text-[#94A3B8] pt-1">
            <div className="flex items-center gap-3">
              <div className="w-16 h-7 rounded-full bg-[#F0F9FF] dark:bg-[#0C2438] border border-[#7DD3FC] dark:border-[#38BDF8] flex items-center justify-center text-[10px] font-semibold text-[#0C4A6E] dark:text-[#E0F2FE] shrink-0">
                Start
              </div>
              <span className="text-xs">Terminator node marking function entry or return exit.</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-7 rounded bg-white dark:bg-[#0D1424] border border-[#CBD5E1] dark:border-[#334155] flex items-center justify-center text-[10px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] shrink-0">
                Step
              </div>
              <span className="text-xs">Process step modifying variables, pointers, or data structures.</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-7 flex items-center justify-center shrink-0">
                <div className="w-5 h-5 rotate-45 bg-[#FFFBEB] dark:bg-[#451A03] border border-[#D97706] dark:border-[#FBBF24]" />
              </div>
              <span className="text-xs">Decision diamond branching execution on a boolean condition.</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-7 rounded bg-[#E0F2FE] dark:bg-[#0C2C47] border border-[#0284C7] dark:border-[#38BDF8] flex items-center justify-center text-[10px] font-semibold text-[#0C4A6E] dark:text-[#E0F2FE] shrink-0">
                Active
              </div>
              <span className="text-xs">Currently executing node synced with highlighted code lines.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
