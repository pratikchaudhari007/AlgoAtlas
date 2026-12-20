export type CategoryId =
  | 'foundations'
  | 'linear'
  | 'hashing-patterns'
  | 'trees-heaps'
  | 'graphs'
  | 'search-sort'
  | 'paradigms'
  | 'advanced';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type CodeLanguage = 'python' | 'typescript' | 'java' | 'cpp';

export interface CategoryMeta {
  id: CategoryId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
}

export type FlowNodeType = 'start' | 'process' | 'decision' | 'io' | 'end';

export interface FlowNode {
  id: string;
  label: string;
  sublabel?: string;
  type: FlowNodeType;
  /** Center X coordinate inside SVG viewBox */
  x: number;
  /** Center Y coordinate inside SVG viewBox */
  y: number;
  w?: number;
  h?: number;
}

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  /** Optional explicit SVG path override for loop-back or curved edges */
  path?: string;
  /** Label position when custom path is used */
  labelX?: number;
  labelY?: number;
}

export interface FlowchartDef {
  viewBoxWidth: number;
  viewBoxHeight: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

/* Visual state union for domain-specific live structure visualizers */
export interface ArrayVisualState {
  kind: 'array';
  values: (number | string)[];
  highlights?: number[];
  compare?: number[];
  found?: number[];
  sorted?: number[];
  swapped?: number[];
  pointers?: { label: string; index: number; color?: 'blue' | 'amber' | 'green' | 'rose' }[];
  window?: { start: number; end: number; label?: string };
  caption?: string;
  secondaryArray?: { label: string; values: (number | string)[]; highlights?: number[] };
}

export interface LinkedListVisualState {
  kind: 'linkedlist';
  nodes: { id: string; value: string; next?: boolean; prev?: boolean; status?: 'default' | 'active' | 'found' | 'new' | 'removed' }[];
  pointers?: { label: string; nodeIndex: number; color?: 'blue' | 'amber' | 'green' | 'rose' }[];
  doubly?: boolean;
  caption?: string;
}

export interface StackQueueVisualState {
  kind: 'stackqueue';
  mode: 'stack' | 'queue' | 'deque';
  items: { value: string; status?: 'default' | 'active' | 'new' | 'popped' }[];
  secondaryLabel?: string;
  secondaryItems?: string[];
  caption?: string;
}

export interface TreeVisualState {
  kind: 'tree';
  nodes: {
    id: string;
    label: string;
    sublabel?: string;
    x: number;
    y: number;
    status?: 'default' | 'active' | 'visited' | 'found' | 'candidate';
  }[];
  edges: { from: string; to: string; label?: string; active?: boolean }[];
  caption?: string;
  auxList?: { label: string; items: string[] };
}

export interface GraphVisualState {
  kind: 'graph';
  nodes: {
    id: string;
    label: string;
    sublabel?: string;
    x: number;
    y: number;
    status?: 'default' | 'active' | 'visited' | 'frontier' | 'final';
  }[];
  edges: {
    from: string;
    to: string;
    weight?: number | string;
    directed?: boolean;
    status?: 'default' | 'active' | 'selected' | 'rejected';
  }[];
  auxList?: { label: string; items: string[] };
  caption?: string;
}

export interface HashTableVisualState {
  kind: 'hashtable';
  buckets: {
    index: number;
    entries: { key: string; val: string; status?: 'default' | 'active' | 'collision' | 'found' }[];
  }[];
  formula?: string;
  caption?: string;
}

export interface GridVisualState {
  kind: 'grid';
  rows: number;
  cols: number;
  rowHeaders?: string[];
  colHeaders?: string[];
  cells: {
    r: number;
    c: number;
    val: string;
    status?: 'default' | 'active' | 'dependency' | 'path' | 'blocked' | 'filled';
  }[];
  caption?: string;
}

export interface BitsVisualState {
  kind: 'bits';
  registers: {
    label: string;
    value: number;
    bits: number[];
    highlights?: number[];
  }[];
  operator?: string;
  caption?: string;
}

export interface CallStackVisualState {
  kind: 'callstack';
  frames: {
    call: string;
    state: 'active' | 'waiting' | 'returning';
    note?: string;
  }[];
  caption?: string;
}

export interface GrowthCurveVisualState {
  kind: 'growth';
  highlightSeries: string;
  n: number;
  caption?: string;
}

export type VisualState =
  | ArrayVisualState
  | LinkedListVisualState
  | StackQueueVisualState
  | TreeVisualState
  | GraphVisualState
  | HashTableVisualState
  | GridVisualState
  | BitsVisualState
  | CallStackVisualState
  | GrowthCurveVisualState;

export interface TraceStep {
  title: string;
  explanation: string;
  nodeId: string;
  edgeId?: string;
  branch?: string;
  codeLines: Partial<Record<CodeLanguage, number[]>>;
  variables: Record<string, string | number>;
  visual: VisualState;
}

export interface ComplexityInfo {
  timeBest: string;
  timeAverage: string;
  timeWorst: string;
  space: string;
  note?: string;
}

export interface PracticeExample {
  title: string;
  input: string;
  output: string;
  walkthrough: string;
}

export interface DryRunRow {
  step: string;
  state: string;
  action: string;
  result: string;
}

export interface QuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SolvedExample {
  topicId: string;
  problemTitle: string;
  story: string;
  input: string;
  expectedOutput: string;
  whyThisTopic: string;
  hint: string;
  steps: DryRunRow[];
  quickCheck: QuickCheck;
}

export interface DSATopic {
  id: string;
  slug: string;
  title: string;
  category: CategoryId;
  difficulty: Difficulty;
  type: 'Data Structure' | 'Algorithm' | 'Technique' | 'Concept';
  summary: string;
  mentalModel: string;
  detailedExplanation: string[];
  howItWorks: string[];
  invariants: string[];
  useCases: string[];
  pitfalls: string[];
  complexity: ComplexityInfo;
  code: Record<CodeLanguage, string>;
  flowchart: FlowchartDef;
  trace: TraceStep[];
  examples: PracticeExample[];
  relatedIds: string[];
}
