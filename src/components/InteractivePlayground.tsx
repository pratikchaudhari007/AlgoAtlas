import React from 'react';
import { ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react';

interface InteractivePlaygroundProps {
  topicId: string;
}

interface CustomFrame {
  label: string;
  values: (string | number)[];
  highlight?: number[];
  found?: number[];
  window?: [number, number];
}

const SUPPORTED = new Set([
  'binary-search',
  'sliding-window',
  'two-pointers',
  'prefix-sum',
  'stacks',
  'bit-manipulation',
]);

export const InteractivePlayground: React.FC<InteractivePlaygroundProps> = ({ topicId }) => {
  const [rawArr, setRawArr] = React.useState('3, 8, 12, 19, 25, 31, 42');
  const [param, setParam] = React.useState('25');
  const [rawStr, setRawStr] = React.useState('{[()]}');
  const [rawBit, setRawBit] = React.useState('29');
  const [frames, setFrames] = React.useState<CustomFrame[]>([]);
  const [frameIdx, setFrameIdx] = React.useState(0);

  const computeTrace = React.useCallback(() => {
    const parseNums = () =>
      rawArr
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isFinite(n))
        .slice(0, 12);

    const out: CustomFrame[] = [];

    if (topicId === 'binary-search') {
      const nums = parseNums().sort((a, b) => a - b);
      const target = Number(param);
      let lo = 0;
      let hi = nums.length - 1;
      while (lo <= hi && nums.length > 0) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (nums[mid] === target) {
          out.push({ label: `arr[${mid}] = ${nums[mid]} == ${target} → FOUND at index ${mid}!`, values: nums, found: [mid], window: [lo, hi] });
          break;
        }
        if (nums[mid] < target) {
          out.push({ label: `arr[${mid}] = ${nums[mid]} < ${target} → move low to ${mid + 1}`, values: nums, highlight: [mid], window: [lo, hi] });
          lo = mid + 1;
        } else {
          out.push({ label: `arr[${mid}] = ${nums[mid]} > ${target} → move high to ${mid - 1}`, values: nums, highlight: [mid], window: [lo, hi] });
          hi = mid - 1;
        }
      }
      if (out.length === 0 || (out[out.length - 1].found?.length ?? 0) === 0) {
        out.push({ label: `${target} is not inside the array → return −1`, values: nums });
      }
    } else if (topicId === 'sliding-window') {
      const nums = parseNums();
      const k = Math.max(1, Math.min(nums.length || 1, Math.floor(Number(param) || 3)));
      if (nums.length >= k) {
        let sum = 0;
        for (let i = 0; i < k; i++) sum += nums[i];
        let best = sum;
        out.push({ label: `Initial window [0..${k - 1}] sum = ${sum} (best = ${best})`, values: nums, window: [0, k - 1] });
        for (let r = k; r < nums.length; r++) {
          sum += nums[r] - nums[r - k];
          const isBest = sum > best;
          if (isBest) best = sum;
          out.push({
            label: `Slide to [${r - k + 1}..${r}]: +${nums[r]} −${nums[r - k]} → sum = ${sum}${isBest ? ' (new best!)' : ` (best = ${best})`}`,
            values: nums,
            window: [r - k + 1, r],
            found: isBest ? Array.from({ length: k }, (_, x) => r - k + 1 + x) : undefined,
          });
        }
      }
    } else if (topicId === 'two-pointers') {
      const nums = parseNums().sort((a, b) => a - b);
      const target = Number(param);
      let l = 0;
      let r = nums.length - 1;
      while (l < r) {
        const s = nums[l] + nums[r];
        if (s === target) {
          out.push({ label: `${nums[l]} + ${nums[r]} = ${s} == ${target} → FOUND [${l}, ${r}]!`, values: nums, found: [l, r] });
          break;
        }
        out.push({
          label: `${nums[l]} + ${nums[r]} = ${s} ${s < target ? `< ${target} → move L right` : `> ${target} → move R left`}`,
          values: nums,
          highlight: [l, r],
        });
        if (s < target) l++;
        else r--;
      }
      if (out.length === 0 || !out[out.length - 1].found) {
        out.push({ label: `No pair sums to ${target} → return []`, values: nums });
      }
    } else if (topicId === 'prefix-sum') {
      const nums = parseNums();
      const pref = [0];
      for (let i = 0; i < nums.length; i++) {
        pref.push(pref[i] + nums[i]);
        out.push({
          label: `P[${i + 1}] = P[${i}] + ${nums[i]} = ${pref[i + 1]}`,
          values: [...pref],
          highlight: [i + 1],
        });
      }
      if (nums.length >= 2) {
        const total = pref[pref.length - 1] - pref[1];
        out.push({
          label: `Example O(1) query [1..${nums.length - 1}]: P[${nums.length}] − P[1] = ${pref[pref.length - 1]} − ${pref[1]} = ${total}`,
          values: [...pref],
          found: [1, pref.length - 1],
        });
      }
    } else if (topicId === 'stacks') {
      const stack: string[] = [];
      const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
      let ok = true;
      for (const ch of rawStr) {
        if ('([{'.includes(ch)) {
          stack.push(ch);
          out.push({ label: `Push opener "${ch}" onto top`, values: [...stack], highlight: [stack.length - 1] });
        } else if (')]}'.includes(ch)) {
          const top = stack.pop();
          if (top !== pairs[ch]) {
            ok = false;
            out.push({ label: `Mismatch! "${ch}" expected "${pairs[ch]}", got "${top ?? 'empty'}"`, values: [...stack] });
            break;
          }
          out.push({ label: `Popped "${top}" matches "${ch}"`, values: [...stack] });
        }
      }
      if (ok) {
        out.push({
          label: stack.length === 0 ? 'Stack empty → VALID brackets!' : `Unclosed openers left → INVALID`,
          values: stack.length ? [...stack] : ['EMPTY'],
          found: stack.length === 0 ? [0] : undefined,
        });
      }
    } else if (topicId === 'bit-manipulation') {
      let n = Math.max(0, Math.min(255, Math.floor(Number(rawBit) || 0)));
      let count = 0;
      const toBits = (v: number) => v.toString(2).padStart(8, '0').split('');
      out.push({ label: `Start: ${n} in 8-bit binary`, values: toBits(n) });
      while (n > 0) {
        const next = n & (n - 1);
        count++;
        out.push({ label: `${n} & ${n - 1} = ${next} (cleared lowest 1-bit, count = ${count})`, values: toBits(next), highlight: toBits(next).map((b, i) => (b === '1' ? i : -1)).filter((i) => i >= 0) });
        n = next;
      }
      out.push({ label: `Done! Total set 1-bits = ${count}`, values: toBits(0), found: [0, 1, 2, 3, 4, 5, 6, 7] });
    }

    setFrames(out);
    setFrameIdx(0);
  }, [topicId, rawArr, param, rawStr, rawBit]);

  // Seed sensible defaults when switching topics
  React.useEffect(() => {
    if (topicId === 'binary-search') {
      setRawArr('4, 9, 15, 22, 31, 45, 58');
      setParam('31');
    } else if (topicId === 'sliding-window') {
      setRawArr('2, 1, 4, 3, 6, 2, 5');
      setParam('3');
    } else if (topicId === 'two-pointers') {
      setRawArr('1, 4, 6, 9, 12, 18');
      setParam('16');
    } else if (topicId === 'prefix-sum') {
      setRawArr('3, 1, 4, 2, 5');
    }
  }, [topicId]);

  React.useEffect(() => {
    if (SUPPORTED.has(topicId)) computeTrace();
  }, [topicId, computeTrace]);

  if (!SUPPORTED.has(topicId)) return null;

  const active = frames[Math.min(frameIdx, Math.max(0, frames.length - 1))];

  return (
    <section className="rounded-2xl border border-[#CBD5E1] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-hidden">
      <div className="px-5 py-4 border-b border-[#E2E8F0] dark:border-[#1F2A40] bg-[#F8FAFC] dark:bg-[#0D1424] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            Try Your Own Input
          </h3>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Edit the values below to compute a fresh step-by-step execution trace right in your browser
          </p>
        </div>
        <button
          onClick={computeTrace}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Run Live</span>
        </button>
      </div>

      <div className="p-5 space-y-5">
        {/* Dynamic input controls matching topic */}
        <div className="flex flex-wrap items-end gap-3">
          {topicId === 'stacks' ? (
            <label className="flex-1 min-w-[200px] space-y-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              <span>Bracket string</span>
              <input
                value={rawStr}
                onChange={(e) => setRawStr(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0D1424] text-[#0F172A] dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
              />
            </label>
          ) : topicId === 'bit-manipulation' ? (
            <label className="w-44 space-y-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              <span>Integer (0–255)</span>
              <input
                type="number"
                min={0}
                max={255}
                value={rawBit}
                onChange={(e) => setRawBit(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0D1424] text-[#0F172A] dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
              />
            </label>
          ) : (
            <>
              <label className="flex-1 min-w-[220px] space-y-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                <span>Numbers (comma-separated)</span>
                <input
                  value={rawArr}
                  onChange={(e) => setRawArr(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0D1424] text-[#0F172A] dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
                />
              </label>
              {topicId !== 'prefix-sum' && (
                <label className="w-28 space-y-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  <span>{topicId === 'sliding-window' ? 'Window k' : 'Target'}</span>
                  <input
                    type="number"
                    value={param}
                    onChange={(e) => setParam(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0D1424] text-[#0F172A] dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30"
                  />
                </label>
              )}
            </>
          )}
        </div>

        {/* Live output trace strip */}
        {active && (
          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#0D1424] border border-[#E2E8F0] dark:border-[#1F2A40] space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {active.values.map((v, i) => {
                const isFound = active.found?.includes(i);
                const isHi = active.highlight?.includes(i);
                const inWin = active.window && i >= active.window[0] && i <= active.window[1];
                let cls = 'bg-white dark:bg-[#151F33] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9]';
                if (isFound) cls = 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5] font-bold';
                else if (isHi) cls = 'bg-[#FEF3C7] dark:bg-[#451A03] border-[#D97706] dark:border-[#FBBF24] text-[#78350F] dark:text-[#FEF3C7] font-bold';
                else if (inWin) cls = 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE] font-semibold';
                return (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-mono text-[#64748B] dark:text-[#94A3B8] tabular-nums">{i}</span>
                    <div className={`min-w-[40px] px-2 h-10 rounded-lg border flex items-center justify-center font-mono text-xs tabular-nums ${cls}`}>
                      {v}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1F2A40]">
              <p className="text-xs font-mono text-[#0F172A] dark:text-[#E2E8F0]">{active.label}</p>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setFrameIdx(0)}
                  className="p-1.5 rounded border border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#1E293B] cursor-pointer"
                  aria-label="Reset playground"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setFrameIdx((i) => Math.max(0, i - 1))}
                  disabled={frameIdx === 0}
                  className="p-1.5 rounded border border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#1E293B] disabled:opacity-40 cursor-pointer"
                  aria-label="Previous trace frame"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-mono tabular-nums text-[#64748B] dark:text-[#94A3B8] px-1">
                  {frameIdx + 1}/{frames.length}
                </span>
                <button
                  onClick={() => setFrameIdx((i) => Math.min(frames.length - 1, i + 1))}
                  disabled={frameIdx >= frames.length - 1}
                  className="p-1.5 rounded border border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#1E293B] disabled:opacity-40 cursor-pointer"
                  aria-label="Next trace frame"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
