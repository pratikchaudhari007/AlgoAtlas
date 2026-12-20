<div align="center">

# AlgoAtlas

**An interactive, dual-theme visual guide to Data Structures & Algorithms**

Explore **40 core DSA topics** across **8 color-coded tracks** with plain-English explanations, solved real-world problems, multi-language implementations (**Python**, **TypeScript**, **Java**, **C++**), custom-input playgrounds, and **live control-flow diagrams synchronized line by line**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-AlgoAtlas-0284C7?style=for-the-badge)](https://ais-pre-ef64i3lfd7lnclhdcw3j7d-820957920699.asia-northeast1.run.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0F172A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

<p>
  <a href="#features-in-detail">Features</a> •
  <a href="#how-it-works-architecture">Architecture</a> •
  <a href="#complete-40-topic-curriculum">Curriculum</a> •
  <a href="#pattern-decision-flowchart">Pattern Guide</a> •
  <a href="#interactive-readme-quiz">Quiz</a> •
  <a href="#getting-started">Setup</a> •
  <a href="#adding-a-new-topic">Contribute</a>
</p>

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features in Detail](#features-in-detail)
  - [Playable 3-Mode Hero Sandbox](#1-playable-3-mode-hero-sandbox)
  - [Synchronized Step Tracer & Flowcharts](#2-synchronized-step-tracer--flowcharts)
  - [10 Live Data Structure Visualizers](#3-10-live-data-structure-visualizers)
  - [Line-by-Line Code Visualization (4 Languages)](#4-line-by-line-code-visualization-4-languages)
  - [Custom-Input Interactive Playground](#5-custom-input-interactive-playground)
  - [40 Solved Practice Problems & Quick Checks](#6-40-solved-practice-problems--quick-checks)
  - [Dual-Theme Blueprint Studio](#7-dual-theme-blueprint-studio)
  - [Complexity Simulator & Reference Guide](#8-complexity-simulator--reference-guide)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [How It Works (Architecture)](#how-it-works-architecture)
- [Complete 40-Topic Curriculum](#complete-40-topic-curriculum)
- [Pattern Decision Flowchart](#pattern-decision-flowchart)
- [Interactive README Quiz](#interactive-readme-quiz)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Adding a New Topic](#adding-a-new-topic)
- [Browser Persistence](#browser-persistence)
- [Contribution Checklist](#contribution-checklist)
- [Contact](#contact)

---

## Overview

Learning Data Structures and Algorithms from static walls of text or disconnected code snippets makes it hard to build intuition. **AlgoAtlas** brings every piece of an algorithm onto one synchronized interactive canvas:

1. **Mental Model First** — Every topic starts with a plain-English analogy so the idea clicks before any code appears.
2. **Visual Code Flow** — An interactive SVG control-flow graph lights up start terminators, decision diamonds, loop-back paths, and return exits step by step.
3. **Live Memory State** — Watch arrays, pointers, linked lists, trees, graphs, hash buckets, grids, bits, call stacks, and growth curves mutate in real time.
4. **Line-by-Line Code Sync** — Click any line of code in Python, TypeScript, Java, or C++ (or press **Walk**) to read what that line does, why it exists, and jump the flowchart to the matching trace step.
5. **Practice & Verification** — Solve a dedicated real-world example with a dry-run table, optional hint, and instant quick-check question.

---

## Features in Detail

### 1. Playable 3-Mode Hero Sandbox

Right on the Curriculum landing screen (`src/components/HeroSandbox.tsx`), users can experiment with three classic algorithms before opening a single lesson:

| Mode | What You Can Do | Linked Lesson |
| :--- | :--- | :--- |
| **Binary Search** | Click any number in the sorted array to set it as the target, then step through each halving comparison (`MID` / `HIT`). | `binary-search` |
| **Sort Bars** | Press **Shuffle** to generate random values and **Sort** to watch bar comparisons and swaps animate live. | `quick-sort` |
| **BFS Maze** | Click grid tiles to toggle walls (`#`) between `S` (Start) and `G` (Goal), then launch **Wave BFS** to watch the shortest-path wave ripple outward. | `bfs` |

---

### 2. Synchronized Step Tracer & Flowcharts

`src/components/StepTracer.tsx` and `src/components/FlowchartCanvas.tsx` work together to turn every algorithm into an interactive debugger:

- **Playback Controls**: Reset, Previous Step, Play/Pause/Replay, Next Step, and speed selector (`0.5×`, `1×`, `2×`).
- **Clickable Flowchart Nodes**: Jump directly to any point in the trace by clicking its node in the SVG diagram.
- **Step Timeline Strip**: Scrub directly to any numbered step along the bottom bar.
- **Live Variable Watch**: Displays the exact variable values (`low`, `mid`, `high`, `curr`, `dist`, etc.) active at that step in tabular monospace typography.
- **Theme-Aware SVG Tokens**: Every node, diamond, label, and active flow edge uses semantic CSS variables (`--svg-*`) so diagrams remain crisp in both Light Studio and Dark Lab themes.

---

### 3. 10 Live Data Structure Visualizers

`src/components/DataVisualizer.tsx` renders specialized visuals tailored to each topic's `VisualState`:

| Visual Kind | What It Renders | Example Topics |
| :--- | :--- | :--- |
| `array` | Indexed cells with pointers, active highlights, windows, and found states | Binary Search, Two Pointers, Sliding Window, Sorting |
| `linkedlist` | Node boxes with value + pointer arrows and head/tail markers | Linked Lists, LRU Cache |
| `stackqueue` | Vertical LIFO stacks and horizontal FIFO queues/deques | Stacks, Queues & Deques, Monotonic Stack |
| `tree` | Hierarchical SVG node-and-edge trees with traversal highlights | Binary Trees, BST, AVL Trees, Heaps, Tries |
| `graph` | Directed/undirected SVG graphs with unique arrow markers and weighted edges | BFS, DFS, Dijkstra, MST, Topological Sort |
| `hashtable` | Bucket array showing key → value slots and collision chains | Hash Tables, Prefix Sum |
| `grid` | 2D matrix / DP table highlighting active cells and transitions | Dynamic Programming, Grid BFS, A* |
| `bits` | Binary bit-slot strip showing `0`/`1` states and masks | Bit Manipulation |
| `callstack` | Stacked execution frames visualizing recursion depth & returns | Recursion & Call Stack, Divide & Conquer |
| `growth` | Inline visual growth comparison bars/curves | Time & Space Complexity, Big-O Notation |

---

### 4. Line-by-Line Code Visualization (4 Languages)

`src/components/CodeViewer.tsx` + `src/utils/lineExplainer.ts` provide an interactive code studio supporting **Python**, **TypeScript**, **Java**, and **C++**:

- **Split View (default)**: Click any line of code to inspect its plain-English breakdown (*What this line does*, *Why we need it*, category tag such as `Setup`, `Loop`, `Condition`, `Update`, `Call`, `Return`, and live example variables).
- **Walk Mode**: Automatically steps through every non-empty line in sequence, syncing the flowchart and data visualizer whenever a line maps to a trace step.
- **All Lines Explained Table**: Toggles into a full line-by-line annotated reference table showing line number, syntax-highlighted code, and explanation side by side.
- **One-Click Copy**: Copies the active language implementation to your clipboard.
- **Persistent Language Preference**: Remembers your chosen language in `localStorage`.

---

### 5. Custom-Input Interactive Playground

Inside supported lessons, `src/components/InteractivePlayground.tsx` lets you enter **your own inputs** and generate a live step-by-step trace on the fly:

- `binary-search` — Custom sorted numbers + target value
- `sliding-window` — Custom numbers + window size / threshold
- `two-pointers` — Custom numbers + target pair sum
- `prefix-sum` — Custom numbers + range query indices
- `stacks` — Custom bracket/token string (e.g. `{[()]}`)
- `bit-manipulation` — Custom integer to inspect binary operations

---

### 6. 40 Solved Practice Problems & Quick Checks

Every single topic in AlgoAtlas includes a matching `SolvedExample` (`src/data/solvedExamplesPart1.ts` & `src/data/solvedExamplesPart2.ts`) rendered via `src/components/SolvedExampleCard.tsx`:

- **Everyday Story** framing the problem in relatable terms
- **Example Input & Expected Output**
- **Collapsible Hint** (revealed only when you ask)
- **Why This Topic Makes It Simple**
- **Toggleable Step-by-Step Dry Run Table** (`Step`, `Current State`, `What Happens`, `Result`)
- **Interactive Quick-Check Quiz** with immediate color-coded feedback and explanation

---

### 7. Dual-Theme Blueprint Studio

Designed as an **Interactive Blueprint Studio** (`src/index.css`):

- **Light Studio** — Clean drafting dot-grid canvas with crisp slate ink and sky-blue blueprint highlights.
- **Dark Lab** — Midnight lab theme using Tailwind CSS v4 `@custom-variant dark (&:where(.dark, .dark *));` with full dark-mode contrast pairing across every card, table, modal, chart, and SVG diagram.
- **8 Color-Coded Track Accents** — Defined in `src/components/TopicMotif.tsx`, paired with miniature geometric SVG motifs on every curriculum card.
- **Compositor-Safe Motion** — Smooth view-rise transitions, card hover lifts, and active edge animations guarded by `prefers-reduced-motion`.
- **Header Progress Hairline** — A subtle 2px bar along the bottom edge of the sticky header tracks overall study completion.

---

### 8. Complexity Simulator & Reference Guide

- **Flow Diagrams Gallery** (`src/components/FlowGalleryView.tsx`) — Filter and preview all 40 control-flow diagrams in one grid, then jump straight into any tracer.
- **Big-O Growth Simulator** (`src/components/ComplexityView.tsx`) — Drag the input-size slider (`n = 2` to `32`) to compare exact operation counts across `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`, and `O(2ⁿ)`, plus a searchable, filterable 40-topic Complexity Matrix.
- **Quick Reference & Pattern Guide** (`src/components/ReferenceView.tsx`) — Signal-to-pattern decision table, sorting algorithm comparison table, constraint-to-complexity rule of thumb (`n ≤ 10` through `n ≥ 10⁶`), and flowchart symbol legend.
- **Global Search & Filtering** (`src/components/TopicSearchModal.tsx`, `src/components/OverviewView.tsx`) — Press `⌘K` / `Ctrl+K` anywhere to search by title, summary, category, type, or Big-O notation. On the Curriculum page, filter simultaneously by **Difficulty**, **Type** (`Data Structure`, `Algorithm`, `Technique`, `Concept`), and **Track**, or click **Surprise Me** to open a random lesson.

---

## Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| `Cmd + K` / `Ctrl + K` | Anywhere | Open or close the Topic Search modal |
| `Esc` | Search Modal | Close the modal |
| `←` (Left Arrow) | Topic Tracer | Move to the previous trace step |
| `→` (Right Arrow) | Topic Tracer | Move to the next trace step |
| `Space` | Topic Tracer | Play / pause trace animation *(ignored inside inputs)* |

---

## How It Works (Architecture)

```mermaid
flowchart LR
  subgraph Data["Static Typed Curriculum"]
    C["categories.ts\n(8 Tracks)"]
    T["topics/*.ts\n(40 Topics + Flowcharts + Traces)"]
    SE["solvedExamples*.ts\n(40 Solved Problems + Quizzes)"]
    LE["lineExplainer.ts\n(Plain-English Code Parser)"]
  end

  subgraph State["Client State + localStorage"]
    APP["App.tsx\n(view, topicId, theme,\nlanguage, completedIds)"]
  end

  subgraph UI["Interactive Views & Labs"]
    OV["OverviewView +\nHeroSandbox + TopicMotif"]
    TD["TopicDetailView"]
    ST["StepTracer\n(FlowchartCanvas +\nDataVisualizer + CodeViewer)"]
    PG["InteractivePlayground\n(Custom Input Runner)"]
    SC["SolvedExampleCard\n(Dry Run + Quick Check)"]
    SEC["FlowGalleryView |\nComplexityView | ReferenceView"]
  end

  C & T --> APP
  SE --> TD
  APP --> OV & TD & SEC
  TD --> ST & PG & SC
  LE --> ST
  ST <-->|"Two-way line ↔ step sync"| ST
```

### Two-Way Sync Guarantee

When a user clicks a code line or runs **Walk** mode in `CodeViewer`, the component:
1. Updates the selected line and renders its plain-English explanation.
2. Finds the matching trace step in `topic.trace` for the active language.
3. Sets a ref guard (`skipNextActiveSyncRef`) and notifies `StepTracer` *outside* React state updaters, preventing `setState`-in-render loops while immediately updating both the SVG flowchart and live data structure visual.

---

## Complete 40-Topic Curriculum

Click any track below to expand its topics, types, difficulty levels, and complexities.

<details>
<summary><b>01. Foundations &amp; Complexity</b> — 4 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `time-space-complexity` | Time & Space Complexity | Concept | Beginner | `O(n) / O(n log n)` | `O(1) to O(n)` |
| `big-o-analysis` | Big-O, Omega & Theta Notation | Concept | Beginner | `Θ(g(n))` | `Depends on structure` |
| `recursion-call-stack` | Recursion & Call Stack | Technique | Beginner | `O(n) linear / O(2ⁿ) branching` | `O(depth)` |
| `bit-manipulation` | Bit Manipulation | Technique | Intermediate | `O(k) set bits` | `O(1)` |

</details>

<details>
<summary><b>02. Linear Data Structures</b> — 5 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `arrays` | Arrays & Dynamic Arrays | Data Structure | Beginner | `O(1) amortized push` | `O(n)` |
| `strings` | Strings & Pattern Matching | Data Structure | Beginner | `O(n) scan` | `O(1) in-place / O(n) buffer` |
| `linked-lists` | Linked Lists (Singly & Doubly) | Data Structure | Beginner | `O(n) search / index` | `O(1) reversal / O(n) nodes` |
| `stacks` | Stacks (LIFO) | Data Structure | Beginner | `O(1) push/pop/peek` | `O(n)` |
| `queues-deques` | Queues & Deques (FIFO) | Data Structure | Beginner | `O(1) enqueue / dequeue` | `O(n)` |

</details>

<details>
<summary><b>03. Hashing &amp; Core Patterns</b> — 4 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `hash-tables` | Hash Tables & Collisions | Data Structure | Beginner | `O(1) get / put / delete` | `O(n)` |
| `two-pointers` | Two Pointers | Technique | Beginner | `O(n)` | `O(1)` |
| `sliding-window` | Sliding Window | Technique | Intermediate | `O(n)` | `O(1) fixed / O(k) freq map` |
| `prefix-sum` | Prefix Sum | Technique | Beginner | `O(n) build, O(1) query` | `O(n)` |

</details>

<details>
<summary><b>04. Trees, Heaps &amp; Tries</b> — 6 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `binary-trees` | Binary Trees & Traversals | Data Structure | Beginner | `O(n) traversal` | `O(h) DFS / O(w) BFS` |
| `bst` | Binary Search Trees (BST) | Data Structure | Intermediate | `O(log n)` | `O(1) iterative / O(h) recursive` |
| `avl-trees` | AVL & Balanced Trees | Data Structure | Advanced | `O(log n)` | `O(n)` |
| `heaps` | Heaps & Priority Queues | Data Structure | Intermediate | `O(log n) push / pop` | `O(n)` |
| `tries` | Tries (Prefix Trees) | Data Structure | Intermediate | `O(L) word length` | `O(total chars)` |
| `segment-fenwick-tree` | Segment Tree & Fenwick Tree | Data Structure | Advanced | `O(log n) query / update` | `O(n)` |

</details>

<details>
<summary><b>05. Graph Algorithms</b> — 8 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `graph-representations` | Graph Representations | Data Structure | Beginner | `O(V + E) list build` | `O(V + E) list / O(V²) matrix` |
| `bfs` | Breadth-First Search (BFS) | Algorithm | Intermediate | `O(V + E)` | `O(V)` |
| `dfs` | Depth-First Search (DFS) | Algorithm | Intermediate | `O(V + E)` | `O(V)` |
| `dijkstra` | Dijkstra's Shortest Path | Algorithm | Intermediate | `O((V + E) log V)` | `O(V + E)` |
| `bellman-ford` | Bellman-Ford & Floyd-Warshall | Algorithm | Advanced | `O(V · E)` | `O(V) / O(V²) FW` |
| `prim-kruskal` | Minimum Spanning Tree (Kruskal & Prim) | Algorithm | Intermediate | `O(E log E)` | `O(V + E)` |
| `topological-sort` | Topological Sort (Kahn's Algorithm) | Algorithm | Intermediate | `O(V + E)` | `O(V + E)` |
| `union-find` | Union-Find (Disjoint Set) | Data Structure | Intermediate | `O(α(n)) ≈ O(1)` | `O(n)` |

</details>

<details>
<summary><b>06. Searching &amp; Sorting</b> — 5 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `binary-search` | Binary Search | Algorithm | Beginner | `O(log n)` | `O(1)` |
| `merge-sort` | Merge Sort | Algorithm | Intermediate | `Θ(n log n)` | `O(n)` |
| `quick-sort` | Quick Sort | Algorithm | Intermediate | `O(n log n)` | `O(log n) stack` |
| `heap-sort` | Heap Sort | Algorithm | Intermediate | `O(n log n)` | `O(1)` |
| `counting-radix-sort` | Counting & Radix Sort | Algorithm | Intermediate | `O(n + k)` | `O(n + k)` |

</details>

<details>
<summary><b>07. Algorithmic Paradigms</b> — 4 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `greedy` | Greedy Algorithms | Technique | Intermediate | `O(n log n)` | `O(1)` |
| `backtracking` | Backtracking | Technique | Intermediate | `O(2ⁿ) / O(n!)` | `O(n) stack` |
| `divide-conquer` | Divide & Conquer | Technique | Intermediate | `O(log n) / O(n log n)` | `O(log n) stack` |
| `dynamic-programming` | Dynamic Programming (1D & 2D) | Technique | Advanced | `O(amount · coins)` | `O(amount)` |

</details>

<details>
<summary><b>08. Advanced Structures &amp; Algorithms</b> — 4 topics</summary>

| Topic ID | Title | Type | Difficulty | Avg Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `lru-cache` | LRU Cache | Data Structure | Advanced | `O(1) get / put` | `O(capacity)` |
| `kmp-string-matching` | KMP String Matching | Algorithm | Advanced | `O(n + m)` | `O(m)` |
| `a-star` | A* Pathfinding | Algorithm | Advanced | `O(E) heuristic-guided` | `O(V)` |
| `monotonic-stack` | Monotonic Stack | Technique | Intermediate | `O(n)` | `O(n)` |

</details>

---

## Pattern Decision Flowchart

Use this quick visual map whenever you face a new problem:

```mermaid
flowchart TD
  START([New DSA Problem]) --> Q1{Sorted array or\nmonotonic answer?}
  Q1 -->|Yes| BS[Binary Search / Two Pointers]
  Q1 -->|No| Q2{Contiguous subarray\nor substring?}
  Q2 -->|Yes| Q2A{Negative numbers\npossible?}
  Q2A -->|Yes| PS[Prefix Sum + Hash Map]
  Q2A -->|No| SW[Sliding Window]
  Q2 -->|No| Q3{Graph, grid, or\ndependencies?}
  Q3 -->|Yes| Q3A{Shortest path?}
  Q3A -->|Unweighted| BFS[BFS]
  Q3A -->|Weighted >= 0| DIJ[Dijkstra]
  Q3A -->|Negative weights| BF[Bellman-Ford]
  Q3A -->|Ordering / cycles| TOPO[Topological Sort / Union-Find]
  Q3 -->|No| Q4{Optimal value over\noverlapping subproblems?}
  Q4 -->|Yes| DP[Dynamic Programming]
  Q4 -->|No| Q5{Need all subsets,\npaths, or boards?}
  Q5 -->|Yes| BT[Backtracking]
  Q5 -->|No| Q6{Range queries +\npoint updates?}
  Q6 -->|Yes| ST[Segment / Fenwick Tree]
  Q6 -->|No| HM[Hash Table / Heap / Monotonic Stack]
```

---

## Interactive README Quiz

Test your intuition right here — click each question to reveal the answer!

<details>
<summary><b>Q1.</b> You need the shortest path between two cells in an unweighted 2D maze with walls. Which algorithm guarantees the optimal path first?</summary>

**Answer:** **Breadth-First Search (BFS)** (`O(V + E)`). Because every move has equal cost (1 step), BFS expands level by level and reaches the target using the fewest possible steps. Try it live in the **BFS Maze** tab of the Hero Sandbox!
</details>

<details>
<summary><b>Q2.</b> Why can't you always use a Sliding Window to find a subarray whose sum equals K?</summary>

**Answer:** If the array contains **negative numbers**, expanding or shrinking the window no longer changes the sum monotonically. Switch to **Prefix Sum + Hash Map** (`O(n)`) and look up `runningSum - K`.
</details>

<details>
<summary><b>Q3.</b> Which data structure powers an O(1) LRU Cache for both <code>get</code> and <code>put</code>?</summary>

**Answer:** A **Hash Map** combined with a **Doubly Linked List**. The hash map gives `O(1)` key lookup, while the doubly linked list lets you move accessed entries to the head and evict the least-recently-used tail in `O(1)`.
</details>

<details>
<summary><b>Q4.</b> You have <code>n = 200,000</code> elements and a 1-second time limit (~10⁸ ops). Which worst-case complexity is safe?</summary>

**Answer:** **`O(n log n)`** (or better, like `O(n)` or `O(log n)`). `O(n²)` would require `4 × 10¹⁰` operations and time out, whereas `200,000 × log₂(200,000)` is roughly `3.5 × 10⁶` operations.
</details>

<details>
<summary><b>Q5.</b> How do you find the "next greater element" for every item in an array in O(n) time?</summary>

**Answer:** Use a **Monotonic Stack** storing indices in decreasing value order. Each element is pushed once and popped at most once, guaranteeing linear `O(n)` total work.
</details>

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (or **Bun**)
- **npm** (or `bun install`)

### Local Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# 2. Install dependencies
npm install

# 3. Start the development server on port 3000
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the Vite dev server on port `3000` (`--host 0.0.0.0`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Removes `dist/` and `server.js` |

---

## Project Structure

```text
.
├── index.html                        # HTML entry point, metadata, Google Fonts
├── metadata.json                     # App name & description
├── package.json                      # Scripts & dependencies
├── tsconfig.json                     # TypeScript configuration
├── vite.config.ts                    # Vite + React + Tailwind v4 setup
└── src/
    ├── main.tsx                      # React root mount
    ├── index.css                     # Tailwind v4, Light/Dark tokens, dot-grid & motion
    ├── App.tsx                       # App shell, 3-zone header, theme & localStorage state
    ├── types/
    │   └── dsa.ts                    # All shared TypeScript interfaces (Topic, Trace, Visual)
    ├── utils/
    │   └── lineExplainer.ts          # Plain-English line-by-line explainer for 4 languages
    ├── data/
    │   ├── categories.ts             # Metadata for the 8 curriculum tracks
    │   ├── solvedExamples.ts         # Unified solved-example lookup
    │   ├── solvedExamplesPart1.ts    # Solved problems (part 1)
    │   ├── solvedExamplesPart2.ts    # Solved problems (part 2)
    │   └── topics/
    │       ├── index.ts              # Aggregates ALL_TOPICS & helper selectors
    │       ├── foundations.ts        # Track 01 (4 topics)
    │       ├── linear.ts             # Track 02 (5 topics)
    │       ├── hashingPatterns.ts    # Track 03 (4 topics)
    │       ├── treesHeaps.ts         # Track 04 (6 topics)
    │       ├── graphs.ts             # Track 05 (8 topics)
    │       ├── searchSort.ts         # Track 06 (5 topics)
    │       ├── paradigms.ts          # Track 07 (4 topics)
    │       └── advanced.ts           # Track 08 (4 topics)
    └── components/
        ├── Sidebar.tsx               # Sticky topic rail, theme toggle, Surprise Me, progress
        ├── OverviewView.tsx          # Hero sandbox + filterable 8-track curriculum grid
        ├── HeroSandbox.tsx           # Playable Binary Search, Sort Bars, BFS Maze lab
        ├── TopicMotif.tsx            # Category accent palette & miniature SVG emblems
        ├── TopicDetailView.tsx       # Full lesson page layout & prev/next navigation
        ├── StepTracer.tsx            # Playback controls, keyboard shortcuts, timeline strip
        ├── FlowchartCanvas.tsx       # Theme-aware interactive SVG control-flow diagram
        ├── DataVisualizer.tsx        # 10 live data structure visualizers
        ├── CodeViewer.tsx            # Multi-language split explainer + Walk mode + full table
        ├── InteractivePlayground.tsx # Custom-input live runner for 6 core topics
        ├── SolvedExampleCard.tsx     # Story, I/O, hint, dry-run table & quick-check quiz
        ├── FlowGalleryView.tsx       # Filterable gallery of all 40 flowcharts
        ├── ComplexityView.tsx        # Interactive Big-O slider chart & 40-topic matrix
        ├── ReferenceView.tsx         # Pattern guide, sorting table & flowchart legend
        └── TopicSearchModal.tsx      # Cmd/Ctrl+K instant topic search modal
```

---

## Adding a New Topic

AlgoAtlas is strongly typed — adding a new topic takes 3 simple steps:

<details>
<summary><b>Click to expand step-by-step recipe</b></summary>

1. **Add the `DSATopic` definition** in the appropriate file inside `src/data/topics/` (following `DSATopic` in `src/types/dsa.ts`):

```ts
{
  id: 'my-algorithm',
  slug: 'my-algorithm',
  title: 'My Algorithm',
  category: 'search-sort',
  difficulty: 'Intermediate',
  type: 'Algorithm',
  summary: 'One-sentence overview.',
  mentalModel: 'Simple everyday analogy.',
  detailedExplanation: ['Paragraph 1...', 'Paragraph 2...'],
  howItWorks: ['Step 1', 'Step 2'],
  invariants: ['Key invariant that stays true'],
  useCases: ['Real-world scenario'],
  pitfalls: ['Common bug to watch for'],
  complexity: {
    timeBest: 'O(n)',
    timeAverage: 'O(n log n)',
    timeWorst: 'O(n²)',
    space: 'O(1)',
  },
  code: { python: '...', typescript: '...', java: '...', cpp: '...' },
  flowchart: { viewBoxWidth: 600, viewBoxHeight: 320, nodes: [], edges: [] },
  trace: [/* TraceStep[] mapping nodeId ↔ codeLines ↔ visual state */],
  examples: [],
  relatedIds: ['binary-search'],
}
```

2. **Add a matching `SolvedExample`** in `src/data/solvedExamplesPart1.ts` or `src/data/solvedExamplesPart2.ts` using the same `topicId`.
3. **Verify everything compiles and type-checks cleanly**:

```bash
npm run lint && npm run build
```

</details>

---

## Browser Persistence

AlgoAtlas stores **no personal data on any server**. All preferences live locally in `localStorage`:

| Key | Purpose |
| :--- | :--- |
| `algoatlas_completed_v1` | JSON array of topic IDs marked as completed |
| `algoatlas_language_v1` | Selected code language (`python`, `typescript`, `java`, `cpp`) |
| `algoatlas_theme_v1` | Active theme mode (`light` or `dark`) |

---

## Contribution Checklist

- [ ] New topic added to the right track file in `src/data/topics/`
- [ ] All 4 languages provided (`python`, `typescript`, `java`, `cpp`)
- [ ] Flowchart node IDs and `trace[].codeLines` verified across languages
- [ ] Matching solved example, dry-run table, and quick-check quiz added
- [ ] Verified in both **Light Studio** and **Dark Lab** themes
- [ ] `npm run lint && npm run build` passes with zero errors

---

## Contact

- **Live App**: [AlgoAtlas Shared Preview](https://ais-pre-ef64i3lfd7lnclhdcw3j7d-820957920699.asia-northeast1.run.app)
- **Maintainer**: [pratikc9960@gmail.com](mailto:pratikc9960@gmail.com)

<div align="center">
  <sub>Built with React, TypeScript, Tailwind CSS v4, Lucide Icons, and Vite.</sub>
</div>
