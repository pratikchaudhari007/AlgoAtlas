import { CategoryMeta } from '../types/dsa';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'foundations',
    order: 1,
    title: 'Foundations & Complexity',
    shortTitle: 'Foundations',
    description: 'Asymptotic notation, time-space tradeoffs, recursion mechanics, and bit-level operations.',
  },
  {
    id: 'linear',
    order: 2,
    title: 'Linear Data Structures',
    shortTitle: 'Linear Structures',
    description: 'Contiguous memory arrays, strings, pointer-linked lists, stacks, queues, and deques.',
  },
  {
    id: 'hashing-patterns',
    order: 3,
    title: 'Hashing & Core Patterns',
    shortTitle: 'Hashing & Patterns',
    description: 'Hash tables, collision resolution, two pointers, sliding window, and prefix sums.',
  },
  {
    id: 'trees-heaps',
    order: 4,
    title: 'Trees, Heaps & Tries',
    shortTitle: 'Trees & Heaps',
    description: 'Hierarchical structures including binary trees, BSTs, AVL balancing, heaps, tries, and range trees.',
  },
  {
    id: 'graphs',
    order: 5,
    title: 'Graph Algorithms',
    shortTitle: 'Graphs',
    description: 'Representations, traversals, shortest paths, spanning trees, topological ordering, and union-find.',
  },
  {
    id: 'search-sort',
    order: 6,
    title: 'Searching & Sorting',
    shortTitle: 'Search & Sort',
    description: 'Logarithmic searching, divide-and-conquer sorting, heap sort, and non-comparison linear sorts.',
  },
  {
    id: 'paradigms',
    order: 7,
    title: 'Algorithmic Paradigms',
    shortTitle: 'Paradigms',
    description: 'Greedy choice, exhaustive backtracking, divide and conquer, and dynamic programming.',
  },
  {
    id: 'advanced',
    order: 8,
    title: 'Advanced Structures & Algorithms',
    shortTitle: 'Advanced',
    description: 'Production-grade hybrids: LRU caches, linear-time pattern matching, A* search, and monotonic stacks.',
  },
];
