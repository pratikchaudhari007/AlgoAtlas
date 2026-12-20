import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_TOPICS } from '../data/topics';
import { CATEGORIES } from '../data/categories';
import { CategoryId } from '../types/dsa';

interface ComplexityViewProps {
  onSelectTopic: (id: string) => void;
}

const CURVES = [
  { id: 'O(1)', label: 'O(1) Constant', color: '#059669', calc: () => 1 },
  { id: 'O(log n)', label: 'O(log n) Logarithmic', color: '#0284C7', calc: (n: number) => Math.max(1, Math.round(Math.log2(n))) },
  { id: 'O(n)', label: 'O(n) Linear', color: '#64748B', calc: (n: number) => n },
  { id: 'O(n log n)', label: 'O(n log n) Linearithmic', color: '#D97706', calc: (n: number) => Math.round(n * Math.log2(n)) },
  { id: 'O(n²)', label: 'O(n²) Quadratic', color: '#E11D48', calc: (n: number) => n * n },
  { id: 'O(2ⁿ)', label: 'O(2ⁿ) Exponential', color: '#8B5CF6', calc: (n: number) => (n > 26 ? Infinity : Math.pow(2, n)) },
];

export const ComplexityView: React.FC<ComplexityViewProps> = ({ onSelectTopic }) => {
  const [nVal, setNVal] = React.useState(16);
  const [catFilter, setCatFilter] = React.useState<'all' | CategoryId>('all');
  const [search, setSearch] = React.useState('');

  const chartW = 640;
  const chartH = 290;
  const padL = 48;
  const padR = 24;
  const padT = 20;
  const padB = 38;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const maxX = 32;
  const maxY = 1024; // capped y-scale for clear visual separation

  const filteredTopics = ALL_TOPICS.filter((t) => {
    const okCat = catFilter === 'all' || t.category === catFilter;
    const q = search.trim().toLowerCase();
    const okQ =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.complexity.timeAverage.toLowerCase().includes(q) ||
      t.complexity.space.toLowerCase().includes(q);
    return okCat && okQ;
  });

  const catTitle = (id: string) => CATEGORIES.find((c) => c.id === id)?.shortTitle ?? id;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
      <header className="space-y-2 pb-5 border-b border-[#E2E8F0] dark:border-[#1F2A40]">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
          Complexity Growth &amp; Cheat Sheet
        </h1>
        <p className="text-base text-[#475569] dark:text-[#94A3B8] max-w-2xl">
          Compare how elementary operation counts explode as input size n increases, and inspect time and space bounds across all 40 DSA topics.
        </p>
      </header>

      {/* Interactive Big-O Simulator */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1F2A40] bg-white dark:bg-[#111827] p-5 sm:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A] dark:text-white">
              Interactive Big-O Growth Simulator
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Drag the slider to evaluate exact operation counts at input size n
            </p>
          </div>
          <div className="flex items-center gap-3 min-w-[240px]">
            <label
              htmlFor="n-slider"
              className="text-xs font-mono font-semibold text-[#0F172A] dark:text-white whitespace-nowrap tabular-nums"
            >
              Input size n = {nVal}
            </label>
            <input
              id="n-slider"
              type="range"
              min={2}
              max={32}
              step={1}
              value={nVal}
              onChange={(e) => setNVal(Number(e.target.value))}
              className="flex-1 accent-[#0284C7] dark:accent-[#38BDF8] cursor-pointer"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto block" role="img" aria-label="Big-O growth curve chart">
              {/* Horizontal grid lines */}
              {[0, 256, 512, 768, 1024].map((tick) => {
                const y = padT + plotH - (tick / maxY) * plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      className="stroke-[#E2E8F0] dark:stroke-[#1F2A40]"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y}
                      textAnchor="end"
                      dominantBaseline="central"
                      fontSize="10"
                      className="fill-[#64748B] dark:fill-[#94A3B8]"
                      fontFamily="var(--font-mono)"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Axes */}
              <line
                x1={padL}
                y1={padT + plotH}
                x2={chartW - padR}
                y2={padT + plotH}
                className="stroke-[#94A3B8] dark:stroke-[#475569]"
                strokeWidth="1.2"
              />
              <line
                x1={padL}
                y1={padT}
                x2={padL}
                y2={padT + plotH}
                className="stroke-[#94A3B8] dark:stroke-[#475569]"
                strokeWidth="1.2"
              />

              {/* Current n marker line */}
              <line
                x1={padL + (nVal / maxX) * plotW}
                y1={padT}
                x2={padL + (nVal / maxX) * plotW}
                y2={padT + plotH}
                className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
                strokeDasharray="4 4"
                strokeWidth="1.4"
              />

              {/* Curves */}
              {CURVES.map((c) => {
                const pts: string[] = [];
                for (let x = 1; x <= maxX; x += 0.5) {
                  const raw = c.calc(x);
                  const capped = Math.min(raw, maxY);
                  const px = padL + (x / maxX) * plotW;
                  const py = padT + plotH - (capped / maxY) * plotH;
                  pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
                }
                const dotVal = c.calc(nVal);
                const dotY = padT + plotH - (Math.min(dotVal, maxY) / maxY) * plotH;
                return (
                  <g key={c.id}>
                    <polyline points={pts.join(' ')} fill="none" stroke={c.color} strokeWidth="2.2" />
                    <circle
                      cx={padL + (nVal / maxX) * plotW}
                      cy={dotY}
                      r="4"
                      fill={c.color}
                      className="stroke-white dark:stroke-[#111827]"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

              <text
                x={padL + plotW / 2}
                y={chartH - 10}
                textAnchor="middle"
                fontSize="11"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                fontFamily="var(--font-sans)"
              >
                Input Size (n)
              </text>
              <text
                x={14}
                y={padT + plotH / 2}
                textAnchor="middle"
                fontSize="11"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                transform={`rotate(-90 14 ${padT + plotH / 2})`}
              >
                Operations (capped at 1,024)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <div className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8] pb-2 border-b border-[#E2E8F0] dark:border-[#1F2A40] flex justify-between">
              <span>Growth Class</span>
              <span className="font-mono tabular-nums">Ops at n = {nVal}</span>
            </div>
            {CURVES.map((c) => {
              const ops = c.calc(nVal);
              const formatted = ops === Infinity ? '> 67M' : ops.toLocaleString();
              return (
                <div
                  key={c.id}
                  className="flex items-center justify-between text-xs py-1.5 border-b border-[#F1F5F9] dark:border-[#1F2A40] last:border-b-0"
                >
                  <span className="flex items-center gap-2 font-medium text-[#0F172A] dark:text-[#E2E8F0]">
                    <span className="w-3 h-0.5 rounded inline-block" style={{ backgroundColor: c.color }} />
                    {c.label}
                  </span>
                  <span className="font-mono tabular-nums font-semibold" style={{ color: c.color }}>
                    {formatted}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete 40-topic Complexity Matrix */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-[#0F172A] dark:text-white">
            Complete Complexity Matrix
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search table…"
              className="px-3 py-1.5 text-xs rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 dark:focus:border-[#38BDF8]"
            />
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value as 'all' | CategoryId)}
              className="px-3 py-1.5 text-xs rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#0F172A] dark:text-[#F1F5F9] focus:outline-none"
              aria-label="Filter complexity table by category"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-[#0D1424] border-b border-[#E2E8F0] dark:border-[#1F2A40] text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                <th className="py-3 px-4">Topic</th>
                <th className="py-3 px-4">Track</th>
                <th className="py-3 px-4">Best</th>
                <th className="py-3 px-4">Average</th>
                <th className="py-3 px-4">Worst</th>
                <th className="py-3 px-4">Space</th>
                <th className="py-3 px-4 text-right">Guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#1F2A40]">
              {filteredTopics.map((t) => (
                <tr key={t.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#162033] transition-colors">
                  <td className="py-3 px-4 font-medium text-[#0F172A] dark:text-[#F1F5F9]">{t.title}</td>
                  <td className="py-3 px-4 text-xs text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap">
                    {catTitle(t.category)}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#059669] dark:text-[#34D399] whitespace-nowrap">
                    {t.complexity.timeBest}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#0F172A] dark:text-white whitespace-nowrap">
                    {t.complexity.timeAverage}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#BE123C] dark:text-[#FB7185] whitespace-nowrap">
                    {t.complexity.timeWorst}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#0369A1] dark:text-[#38BDF8] whitespace-nowrap">
                    {t.complexity.space}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onSelectTopic(t.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0284C7] dark:text-[#38BDF8] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
