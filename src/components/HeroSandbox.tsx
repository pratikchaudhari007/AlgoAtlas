import React from 'react';
import { ArrowRight, Play, RotateCcw, Shuffle } from 'lucide-react';

interface HeroSandboxProps {
  onOpenTopic: (topicId: string) => void;
}

type LabMode = 'binary' | 'sort' | 'bfs';

const GRID_ROWS = 5;
const GRID_COLS = 7;
const START_CELL = { r: 2, c: 0 };
const GOAL_CELL = { r: 2, c: 6 };
const DEFAULT_WALLS = new Set(['1,2', '2,2', '3,2', '1,4', '2,4']);

function keyOf(r: number, c: number) {
  return `${r},${c}`;
}

export const HeroSandbox: React.FC<HeroSandboxProps> = ({ onOpenTopic }) => {
  const [mode, setMode] = React.useState<LabMode>('binary');

  /* ---- Binary Search Lab State ---- */
  const [bsArr] = React.useState<number[]>([4, 9, 15, 22, 31, 38, 45, 58, 72]);
  const [bsTarget, setBsTarget] = React.useState<number>(38);
  const [bsStep, setBsStep] = React.useState<number>(0);

  const bsFrames = React.useMemo(() => {
    const frames: { low: number; high: number; mid: number; status: string }[] = [];
    let low = 0;
    let high = bsArr.length - 1;
    while (low <= high) {
      const mid = low + Math.floor((high - low) / 2);
      if (bsArr[mid] === bsTarget) {
        frames.push({ low, high, mid, status: `Found ${bsTarget} at index ${mid} in ${frames.length + 1} checks!` });
        break;
      } else if (bsArr[mid] < bsTarget) {
        frames.push({ low, high, mid, status: `${bsArr[mid]} < ${bsTarget} → drop left half` });
        low = mid + 1;
      } else {
        frames.push({ low, high, mid, status: `${bsArr[mid]} > ${bsTarget} → drop right half` });
        high = mid - 1;
      }
    }
    if (frames.length === 0) frames.push({ low: 0, high: -1, mid: -1, status: 'Not found' });
    return frames;
  }, [bsArr, bsTarget]);

  const activeBs = bsFrames[Math.min(bsStep, bsFrames.length - 1)];

  /* ---- Quick Visual Sort Lab State ---- */
  const [sortArr, setSortArr] = React.useState<number[]>([52, 24, 78, 36, 90, 18, 64, 44]);
  const [sortActive, setSortActive] = React.useState<number[]>([]);
  const [sorting, setSorting] = React.useState(false);
  const [sortNote, setSortNote] = React.useState('Press Sort to watch bars organize step by step');

  const handleShuffleSort = () => {
    if (sorting) return;
    const next = Array.from({ length: 8 }, () => Math.floor(Math.random() * 76) + 16);
    setSortArr(next);
    setSortActive([]);
    setSortNote('Shuffled — press Sort to animate');
  };

  const handleRunSort = async () => {
    if (sorting) return;
    setSorting(true);
    const a = [...sortArr];
    let swaps = 0;
    for (let i = 0; i < a.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < a.length; j++) {
        setSortActive([minIdx, j]);
        setSortNote(`Comparing ${a[j]} with current min ${a[minIdx]}`);
        await new Promise((r) => setTimeout(r, 170));
        if (a[j] < a[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [a[i], a[minIdx]] = [a[minIdx], a[i]];
        swaps++;
        setSortArr([...a]);
      }
    }
    setSortActive([]);
    setSortNote(`Sorted completely in ${swaps} swaps!`);
    setSorting(false);
  };

  /* ---- BFS Ripple Grid Lab State ---- */
  const [walls, setWalls] = React.useState<Set<string>>(() => new Set(DEFAULT_WALLS));
  const [visitedCells, setVisitedCells] = React.useState<Set<string>>(new Set());
  const [pathCells, setPathCells] = React.useState<Set<string>>(new Set());
  const [bfsStatus, setBfsStatus] = React.useState('Click any tile to toggle walls, then launch Wave BFS');
  const [bfsRunning, setBfsRunning] = React.useState(false);

  const toggleWall = (r: number, c: number) => {
    if (bfsRunning) return;
    if ((r === START_CELL.r && c === START_CELL.c) || (r === GOAL_CELL.r && c === GOAL_CELL.c)) return;
    const k = keyOf(r, c);
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
    setVisitedCells(new Set());
    setPathCells(new Set());
  };

  const runBfsWave = async () => {
    if (bfsRunning) return;
    setBfsRunning(true);
    setVisitedCells(new Set());
    setPathCells(new Set());

    const startK = keyOf(START_CELL.r, START_CELL.c);
    const goalK = keyOf(GOAL_CELL.r, GOAL_CELL.c);
    const q: { r: number; c: number; d: number }[] = [{ ...START_CELL, d: 0 }];
    const parent = new Map<string, string>();
    const seen = new Set<string>([startK]);
    let found = false;

    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (q.length > 0) {
      const waveLen = q.length;
      const nextSeen = new Set(seen);
      for (let i = 0; i < waveLen; i++) {
        const cur = q.shift()!;
        const ck = keyOf(cur.r, cur.c);
        if (ck === goalK) {
          found = true;
          break;
        }
        for (const [dr, dc] of dirs) {
          const nr = cur.r + dr;
          const nc = cur.c + dc;
          const nk = keyOf(nr, nc);
          if (nr >= 0 && nr < GRID_ROWS && nc >= 0 && nc < GRID_COLS && !walls.has(nk) && !seen.has(nk)) {
            seen.add(nk);
            nextSeen.add(nk);
            parent.set(nk, ck);
            q.push({ r: nr, c: nc, d: cur.d + 1 });
          }
        }
      }
      setVisitedCells(new Set(nextSeen));
      setBfsStatus(found ? 'Shortest path discovered!' : 'Expanding BFS wave outward…');
      await new Promise((r) => setTimeout(r, 180));
      if (found) break;
    }

    if (found) {
      const route = new Set<string>();
      let cur = goalK;
      while (cur && cur !== startK) {
        route.add(cur);
        cur = parent.get(cur) ?? '';
      }
      route.add(startK);
      setPathCells(route);
      setBfsStatus(`Shortest path found: ${route.size - 1} steps around your walls!`);
    } else {
      setBfsStatus('Blocked! Remove a wall so BFS can reach the goal.');
    }
    setBfsRunning(false);
  };

  const resetBfs = () => {
    if (bfsRunning) return;
    setWalls(new Set(DEFAULT_WALLS));
    setVisitedCells(new Set());
    setPathCells(new Set());
    setBfsStatus('Click any tile to toggle walls, then launch Wave BFS');
  };

  const modeTopicId = mode === 'binary' ? 'binary-search' : mode === 'sort' ? 'quick-sort' : 'bfs';

  return (
    <div className="rounded-2xl border border-[#CBD5E1] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-hidden flex flex-col justify-between">
      {/* Segmented mode selector */}
      <div className="px-4 py-3 border-b border-[#E2E8F0] dark:border-[#1F2A40] bg-[#F8FAFC] dark:bg-[#0D1424] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#E2E8F0]/80 dark:bg-[#1E293B]">
          {[
            { id: 'binary' as LabMode, label: 'Binary Search' },
            { id: 'sort' as LabMode, label: 'Sort Bars' },
            { id: 'bfs' as LabMode, label: 'BFS Maze' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === tab.id
                  ? 'bg-white dark:bg-[#0F172A] text-[#0F172A] dark:text-white shadow-xs'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => onOpenTopic(modeTopicId)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Full Lesson</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Playable Interactive Stage */}
      <div className="p-5 sm:p-6 min-h-[250px] flex flex-col justify-between gap-5">
        {mode === 'binary' && (
          <>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Click any number below to search for it:
              </span>
              <span className="text-xs font-mono font-semibold text-[#0284C7] dark:text-[#38BDF8] tabular-nums">
                Target = {bsTarget} · Step {Math.min(bsStep + 1, bsFrames.length)}/{bsFrames.length}
              </span>
            </div>

            <div className="flex items-end justify-center gap-1.5 sm:gap-2 py-2">
              {bsArr.map((val, idx) => {
                const inRange = idx >= activeBs.low && idx <= activeBs.high;
                const isMid = idx === activeBs.mid;
                const isFound = isMid && val === bsTarget;

                let cls = 'bg-[#F1F5F9] dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#94A3B8] opacity-45';
                if (isFound) {
                  cls = 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5] scale-105';
                } else if (isMid) {
                  cls = 'bg-[#FEF3C7] dark:bg-[#451A03] border-[#D97706] dark:border-[#FBBF24] text-[#78350F] dark:text-[#FEF3C7] scale-105';
                } else if (inRange) {
                  cls = 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE]';
                }

                return (
                  <button
                    key={val}
                    onClick={() => {
                      setBsTarget(val);
                      setBsStep(0);
                    }}
                    className={`flex flex-col items-center gap-1.5 cursor-pointer transition-transform duration-150`}
                    title={`Search for ${val}`}
                  >
                    <span className="text-[10px] font-mono tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                      {isFound ? 'HIT' : isMid ? 'MID' : idx}
                    </span>
                    <div
                      className={`w-9 sm:w-11 h-12 rounded-lg border-2 flex items-center justify-center font-mono text-xs sm:text-sm font-bold tabular-nums transition-all duration-150 ${cls}`}
                    >
                      {val}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1F2A40]">
              <p className="text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">{activeBs.status}</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setBsStep(0)}
                  className="p-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
                  aria-label="Reset binary search"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setBsStep((s) => (s + 1) % bsFrames.length)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{bsStep >= bsFrames.length - 1 ? 'Restart' : 'Next Halving'}</span>
                </button>
              </div>
            </div>
          </>
        )}

        {mode === 'sort' && (
          <>
            <div className="flex items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
              <span>Live animated array sorting</span>
              <span className="font-mono tabular-nums">{sortArr.length} bars</span>
            </div>

            <div className="h-[116px] flex items-end justify-center gap-2.5 px-2 pt-2">
              {sortArr.map((val, idx) => {
                const active = sortActive.includes(idx);
                return (
                  <div key={idx} className="flex-1 max-w-[44px] flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[10px] font-mono tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                      {val}
                    </span>
                    <div
                      className={`w-full rounded-t-md transition-all duration-150 ${
                        active
                          ? 'bg-[#D97706] dark:bg-[#FBBF24]'
                          : 'bg-[#0284C7] dark:bg-[#38BDF8]'
                      }`}
                      style={{ height: `${Math.max(18, val)}%` }}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1F2A40]">
              <p className="text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">{sortNote}</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShuffleSort}
                  disabled={sorting}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] text-[#334155] dark:text-[#CBD5E1] text-xs font-medium hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] disabled:opacity-45 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle</span>
                </button>
                <button
                  onClick={handleRunSort}
                  disabled={sorting}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{sorting ? 'Sorting…' : 'Sort'}</span>
                </button>
              </div>
            </div>
          </>
        )}

        {mode === 'bfs' && (
          <>
            <div className="flex items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
              <span>Draw obstacles, then watch BFS find the shortest path</span>
              <span className="font-mono text-[#059669] dark:text-[#34D399]">S → G</span>
            </div>

            <div className="flex justify-center py-1">
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: GRID_ROWS }, (_, r) =>
                  Array.from({ length: GRID_COLS }, (_, c) => {
                    const k = keyOf(r, c);
                    const isStart = r === START_CELL.r && c === START_CELL.c;
                    const isGoal = r === GOAL_CELL.r && c === GOAL_CELL.c;
                    const isWall = walls.has(k);
                    const onPath = pathCells.has(k);
                    const seen = visitedCells.has(k);

                    let cls =
                      'bg-[#F8FAFC] dark:bg-[#1E293B]/60 border-[#CBD5E1] dark:border-[#334155] hover:border-[#0284C7]';
                    if (isStart) cls = 'bg-[#0284C7] border-[#0369A1] text-white font-bold';
                    else if (isGoal) cls = 'bg-[#059669] border-[#047857] text-white font-bold';
                    else if (isWall) cls = 'bg-[#1E293B] dark:bg-[#020617] border-[#0F172A] dark:border-[#475569] text-[#94A3B8]';
                    else if (onPath) cls = 'bg-[#FDE68A] dark:bg-[#B45309] border-[#D97706] dark:border-[#FBBF24]';
                    else if (seen) cls = 'bg-[#BAE6FD] dark:bg-[#0C4A6E] border-[#38BDF8] dark:border-[#0284C7]';

                    return (
                      <button
                        key={k}
                        onClick={() => toggleWall(r, c)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-md border text-[11px] font-mono flex items-center justify-center transition-colors duration-150 cursor-pointer ${cls}`}
                        aria-label={isStart ? 'Start' : isGoal ? 'Goal' : isWall ? 'Wall' : 'Empty cell'}
                      >
                        {isStart ? 'S' : isGoal ? 'G' : isWall ? '#' : ''}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1F2A40]">
              <p className="text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">{bfsStatus}</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={resetBfs}
                  disabled={bfsRunning}
                  className="p-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
                  aria-label="Reset maze"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={runBfsWave}
                  disabled={bfsRunning}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{bfsRunning ? 'Rippling…' : 'Wave BFS'}</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
