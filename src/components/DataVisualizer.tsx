import React from 'react';
import { ArrowRight, ArrowLeftRight } from 'lucide-react';
import { VisualState } from '../types/dsa';

interface DataVisualizerProps {
  visual: VisualState;
}

const pointerColors: Record<string, string> = {
  blue: 'text-[#0369A1] dark:text-[#BAE6FD] bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#7DD3FC] dark:border-[#0284C7]',
  amber: 'text-[#92400E] dark:text-[#FEF3C7] bg-[#FEF3C7] dark:bg-[#451A03] border-[#FCD34D] dark:border-[#D97706]',
  green: 'text-[#166534] dark:text-[#D1FAE5] bg-[#DCFCE7] dark:bg-[#064E3B] border-[#86EFAC] dark:border-[#10B981]',
  rose: 'text-[#9F1239] dark:text-[#FFE4E6] bg-[#FFE4E6] dark:bg-[#4C0519] border-[#FDA4AF] dark:border-[#E11D48]',
};

export const DataVisualizer: React.FC<DataVisualizerProps> = ({ visual }) => {
  const graphMarkerId = React.useId().replace(/:/g, '');

  if (visual.kind === 'array') {
    return (
      <div className="space-y-4">
        <div className="overflow-x-auto pb-2">
          <div className="inline-flex flex-col gap-1 min-w-full items-center">
            {visual.window && (
              <div className="text-[11px] font-medium text-[#0369A1] dark:text-[#38BDF8] font-mono tabular-nums mb-0.5">
                Window [{visual.window.start}..{visual.window.end}]{visual.window.label ? ` · ${visual.window.label}` : ''}
              </div>
            )}
            <div className="flex items-stretch gap-1.5">
              {visual.values.map((val, idx) => {
                const isFound = visual.found?.includes(idx);
                const isSorted = visual.sorted?.includes(idx);
                const isCompare = visual.compare?.includes(idx);
                const isSwapped = visual.swapped?.includes(idx);
                const isHighlight = visual.highlights?.includes(idx);
                const inWindow = visual.window && idx >= visual.window.start && idx <= visual.window.end;

                let cellStyle =
                  'bg-white dark:bg-[#151F33] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9]';
                if (isFound)
                  cellStyle = 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5] font-semibold';
                else if (isSorted)
                  cellStyle = 'bg-[#F0FDF4] dark:bg-[#052E16] border-[#86EFAC] dark:border-[#10B981] text-[#166534] dark:text-[#A7F3D0]';
                else if (isSwapped)
                  cellStyle = 'bg-[#FFE4E6] dark:bg-[#4C0519] border-[#E11D48] dark:border-[#FB7185] text-[#881337] dark:text-[#FFE4E6] font-semibold';
                else if (isCompare)
                  cellStyle = 'bg-[#FEF3C7] dark:bg-[#451A03] border-[#D97706] dark:border-[#FBBF24] text-[#78350F] dark:text-[#FEF3C7] font-semibold';
                else if (isHighlight || inWindow)
                  cellStyle = 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE] font-semibold';

                const ptrs = visual.pointers?.filter((p) => p.index === idx) ?? [];

                return (
                  <div key={idx} className="flex flex-col items-center gap-1 min-w-[44px]">
                    <span className="text-[10px] font-mono tabular-nums text-[#64748B] dark:text-[#94A3B8]">{idx}</span>
                    <div
                      className={`min-w-[44px] px-2 h-11 rounded-lg border flex items-center justify-center font-mono text-[13px] tabular-nums transition-all duration-150 ${cellStyle}`}
                    >
                      {val}
                    </div>
                    <div className="min-h-[20px] flex flex-col items-center gap-0.5">
                      {ptrs.map((p) => (
                        <span
                          key={p.label}
                          className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border leading-none ${
                            pointerColors[p.color ?? 'blue']
                          }`}
                        >
                          {p.label}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {visual.secondaryArray && (
              <div className="mt-3 pt-3 border-t border-[#E2E8F0] dark:border-[#1F2A40] flex flex-col items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#475569] dark:text-[#94A3B8] font-mono">{visual.secondaryArray.label}</span>
                <div className="flex items-center gap-1.5">
                  {visual.secondaryArray.values.map((v, i) => (
                    <div
                      key={i}
                      className={`min-w-[38px] px-1.5 h-8 rounded-md border flex items-center justify-center font-mono text-xs tabular-nums ${
                        visual.secondaryArray?.highlights?.includes(i)
                          ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE] font-semibold'
                          : 'bg-[#F8FAFC] dark:bg-[#0D1424] border-[#CBD5E1] dark:border-[#334155] text-[#334155] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {v}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'linkedlist') {
    return (
      <div className="space-y-3">
        <div className="overflow-x-auto pb-2 flex items-center justify-center gap-1.5 min-h-[104px]">
          {visual.nodes.map((node, idx) => {
            let style =
              'bg-white dark:bg-[#151F33] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9]';
            if (node.status === 'found')
              style = 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5]';
            else if (node.status === 'new')
              style = 'bg-[#FEF3C7] dark:bg-[#451A03] border-[#D97706] dark:border-[#FBBF24] text-[#78350F] dark:text-[#FEF3C7]';
            else if (node.status === 'active')
              style = 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE]';
            const ptrs = visual.pointers?.filter((p) => p.nodeIndex === idx) ?? [];
            return (
              <React.Fragment key={node.id}>
                <div className="flex flex-col items-center gap-1">
                  <div className="min-h-[18px] flex gap-1">
                    {ptrs.map((p) => (
                      <span
                        key={p.label}
                        className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border leading-none ${
                          pointerColors[p.color ?? 'blue']
                        }`}
                      >
                        {p.label}
                      </span>
                    ))}
                  </div>
                  <div className={`w-12 h-11 rounded-lg border flex items-center justify-center font-mono text-sm font-semibold ${style}`}>
                    {node.value}
                  </div>
                </div>
                {idx < visual.nodes.length - 1 && (
                  <span className="text-[#64748B] dark:text-[#94A3B8] mt-5 shrink-0">
                    {visual.doubly ? <ArrowLeftRight className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </span>
                )}
              </React.Fragment>
            );
          })}
          <span className="text-[#94A3B8] mt-5 text-xs font-mono shrink-0 ml-1">→ null</span>
        </div>
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'stackqueue') {
    const isStack = visual.mode === 'stack';
    return (
      <div className="space-y-3">
        {isStack ? (
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] mb-1">Top (LIFO)</span>
            <div className="w-36 min-h-[120px] border-b-2 border-x-2 border-[#94A3B8] dark:border-[#475569] rounded-b-lg p-2 flex flex-col-reverse gap-1.5 bg-[#F8FAFC] dark:bg-[#0D1424]">
              {visual.items.length === 0 ? (
                <span className="text-xs font-mono text-[#94A3B8] text-center my-auto">empty</span>
              ) : (
                visual.items.map((item, i) => (
                  <div
                    key={i}
                    className={`h-8 rounded-md border flex items-center justify-center font-mono text-xs font-semibold ${
                      item.status === 'new'
                        ? 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5]'
                        : item.status === 'active'
                        ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE]'
                        : 'bg-white dark:bg-[#151F33] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9]'
                    }`}
                  >
                    {item.value}
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
              <span>Front (out)</span>
              <span aria-hidden="true">·</span>
              <span>Rear (in)</span>
            </div>
            <div className="flex items-center gap-1.5 min-h-[52px] px-3 py-2 border-y-2 border-[#94A3B8] dark:border-[#475569] bg-[#F8FAFC] dark:bg-[#0D1424] min-w-[200px] justify-center">
              {visual.items.length === 0 ? (
                <span className="text-xs font-mono text-[#94A3B8]">empty queue</span>
              ) : (
                visual.items.map((item, i) => (
                  <div
                    key={i}
                    className={`min-w-[40px] px-2 h-9 rounded-md border flex items-center justify-center font-mono text-xs font-semibold ${
                      item.status === 'active'
                        ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE]'
                        : 'bg-white dark:bg-[#151F33] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9]'
                    }`}
                  >
                    {item.value}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {visual.secondaryItems && (
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#334155] dark:text-[#CBD5E1]">
            <span className="text-[#64748B] dark:text-[#94A3B8]">{visual.secondaryLabel}:</span>
            <span>[{visual.secondaryItems.join(', ')}]</span>
          </div>
        )}
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'tree') {
    const map = new Map(visual.nodes.map((n) => [n.id, n]));
    return (
      <div className="space-y-2">
        <svg viewBox="0 0 400 235" className="w-full h-auto max-h-[225px] mx-auto block" role="img" aria-label="Tree visualization">
          {visual.edges.map((e, i) => {
            const a = map.get(e.from);
            const b = map.get(e.to);
            if (!a || !b) return null;
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={e.active ? 'var(--svg-edge-active)' : 'var(--svg-edge)'}
                strokeWidth={e.active ? 2.5 : 1.5}
              />
            );
          })}
          {visual.nodes.map((n) => {
            let fill = 'var(--svg-node-fill)';
            let stroke = 'var(--svg-node-stroke)';
            let fg = 'var(--svg-node-text)';
            if (n.status === 'found') {
              fill = 'var(--svg-end-fill)'; stroke = 'var(--svg-end-stroke)'; fg = 'var(--svg-end-text)';
            } else if (n.status === 'active') {
              fill = '#0284C7'; stroke = '#38BDF8'; fg = '#FFFFFF';
            } else if (n.status === 'candidate') {
              fill = 'var(--svg-decision-active-fill)'; stroke = 'var(--svg-decision-active-stroke)'; fg = 'var(--svg-decision-active-text)';
            } else if (n.status === 'visited') {
              fill = 'var(--svg-active-fill)'; stroke = 'var(--svg-active-stroke)'; fg = 'var(--svg-active-text)';
            }
            return (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r="18" fill={fill} stroke={stroke} strokeWidth="2" />
                <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fill={fg} fontSize="12" fontWeight="600" fontFamily="var(--font-mono)">
                  {n.label}
                </text>
                {n.sublabel && (
                  <text x={n.x} y={n.y + 27} textAnchor="middle" fill="var(--svg-node-sub)" fontSize="9.5" fontFamily="var(--font-mono)">
                    {n.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        {visual.auxList && (
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#334155] dark:text-[#CBD5E1]">
            <span className="text-[#64748B] dark:text-[#94A3B8]">{visual.auxList.label}:</span>
            <span>[{visual.auxList.items.join(', ')}]</span>
          </div>
        )}
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'graph') {
    const map = new Map(visual.nodes.map((n) => [n.id, n]));
    return (
      <div className="space-y-2">
        <svg viewBox="0 0 385 205" className="w-full h-auto max-h-[215px] mx-auto block" role="img" aria-label="Graph visualization">
          <defs>
            <marker id={`ga-${graphMarkerId}`} viewBox="0 0 10 10" refX="14" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-edge)" />
            </marker>
          </defs>
          {visual.edges.map((e, i) => {
            const a = map.get(e.from);
            const b = map.get(e.to);
            if (!a || !b) return null;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            const stroke =
              e.status === 'selected' ? '#10B981'
              : e.status === 'active' ? '#38BDF8'
              : e.status === 'rejected' ? '#FB7185'
              : 'var(--svg-edge)';
            return (
              <g key={i}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={stroke}
                  strokeWidth={e.status && e.status !== 'default' ? 2.6 : 1.5}
                  strokeDasharray={e.status === 'rejected' ? '4 3' : undefined}
                  markerEnd={e.directed ? `url(#ga-${graphMarkerId})` : undefined}
                />
                {e.weight !== undefined && (
                  <g transform={`translate(${mx}, ${my})`}>
                    <rect x="-11" y="-8" width="22" height="16" rx="4" fill="var(--svg-label-bg)" stroke="var(--svg-label-border)" />
                    <text textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="var(--svg-node-text)" fontFamily="var(--font-mono)">
                      {e.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          {visual.nodes.map((n) => {
            let fill = 'var(--svg-node-fill)';
            let stroke = 'var(--svg-node-stroke)';
            let fg = 'var(--svg-node-text)';
            if (n.status === 'final') { fill = 'var(--svg-end-fill)'; stroke = 'var(--svg-end-stroke)'; fg = 'var(--svg-end-text)'; }
            else if (n.status === 'active') { fill = '#0284C7'; stroke = '#38BDF8'; fg = '#FFFFFF'; }
            else if (n.status === 'frontier') { fill = 'var(--svg-decision-active-fill)'; stroke = 'var(--svg-decision-active-stroke)'; fg = 'var(--svg-decision-active-text)'; }
            else if (n.status === 'visited') { fill = 'var(--svg-active-fill)'; stroke = 'var(--svg-active-stroke)'; fg = 'var(--svg-active-text)'; }
            return (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r="19" fill={fill} stroke={stroke} strokeWidth="2" />
                <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fill={fg} fontSize="12" fontWeight="600" fontFamily="var(--font-mono)">
                  {n.label}
                </text>
                {n.sublabel && (
                  <text x={n.x} y={n.y + 28} textAnchor="middle" fill="var(--svg-node-sub)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="500">
                    {n.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        {visual.auxList && (
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#334155] dark:text-[#CBD5E1] flex-wrap">
            <span className="text-[#64748B] dark:text-[#94A3B8]">{visual.auxList.label}:</span>
            <span>[{visual.auxList.items.join(', ')}]</span>
          </div>
        )}
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'hashtable') {
    return (
      <div className="space-y-3">
        {visual.formula && (
          <div className="text-center text-xs font-mono font-medium text-[#0369A1] dark:text-[#38BDF8]">{visual.formula}</div>
        )}
        <div className="max-w-sm mx-auto space-y-1.5">
          {visual.buckets.map((b) => (
            <div key={b.index} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-[#F1F5F9] dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] flex items-center justify-center text-xs font-mono font-semibold text-[#475569] dark:text-[#CBD5E1] tabular-nums shrink-0">
                {b.index}
              </div>
              <span className="text-[#94A3B8] text-xs">→</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {b.entries.length === 0 ? (
                  <span className="text-xs font-mono text-[#94A3B8]">empty</span>
                ) : (
                  b.entries.map((entry, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-1 rounded-md border text-xs font-mono tabular-nums ${
                        entry.status === 'found'
                          ? 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5] font-semibold'
                          : entry.status === 'collision'
                          ? 'bg-[#FFE4E6] dark:bg-[#4C0519] border-[#E11D48] dark:border-[#FB7185] text-[#881337] dark:text-[#FFE4E6] font-semibold'
                          : entry.status === 'active'
                          ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE] font-semibold'
                          : 'bg-white dark:bg-[#151F33] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9]'
                      }`}
                    >
                      {entry.key}: {entry.val}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'grid') {
    return (
      <div className="space-y-3">
        <div className="overflow-x-auto flex justify-center">
          <table className="border-separate border-spacing-1">
            {visual.colHeaders && (
              <thead>
                <tr>
                  {visual.rowHeaders && <th className="w-8" />}
                  {visual.colHeaders.map((h, i) => (
                    <th key={i} className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] font-medium px-1">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {Array.from({ length: visual.rows }, (_, r) => (
                <tr key={r}>
                  {visual.rowHeaders && (
                    <td className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] pr-1 font-medium">{visual.rowHeaders[r]}</td>
                  )}
                  {Array.from({ length: visual.cols }, (_, c) => {
                    const cell = visual.cells.find((x) => x.r === r && x.c === c);
                    const status = cell?.status ?? 'default';
                    let cls =
                      'bg-white dark:bg-[#151F33] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9]';
                    if (status === 'path')
                      cls = 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5] font-semibold';
                    else if (status === 'active')
                      cls = 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE] font-semibold';
                    else if (status === 'dependency')
                      cls = 'bg-[#FEF3C7] dark:bg-[#451A03] border-[#D97706] dark:border-[#FBBF24] text-[#78350F] dark:text-[#FEF3C7] font-semibold';
                    else if (status === 'blocked')
                      cls = 'bg-[#1E293B] dark:bg-[#020617] border-[#0F172A] dark:border-[#475569] text-[#94A3B8]';
                    else if (status === 'filled')
                      cls = 'bg-[#F8FAFC] dark:bg-[#0D1424] border-[#CBD5E1] dark:border-[#334155] text-[#334155] dark:text-[#CBD5E1]';
                    return (
                      <td key={c}>
                        <div className={`w-11 h-10 rounded-md border flex items-center justify-center font-mono text-xs tabular-nums ${cls}`}>
                          {cell?.val ?? ''}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'bits') {
    return (
      <div className="space-y-3">
        <div className="max-w-md mx-auto space-y-2">
          {visual.registers.map((reg, rIdx) => (
            <div key={rIdx} className="flex items-center gap-3 justify-center">
              <span className="w-20 text-right text-xs font-mono text-[#475569] dark:text-[#94A3B8] shrink-0">
                {rIdx === 1 && visual.operator ? `${visual.operator} ` : ''}
                {reg.label}
              </span>
              <div className="flex gap-1">
                {reg.bits.map((b, bIdx) => {
                  const hi = reg.highlights?.includes(bIdx);
                  return (
                    <div
                      key={bIdx}
                      className={`w-7 h-8 rounded-md border flex items-center justify-center font-mono text-xs font-semibold tabular-nums ${
                        hi
                          ? 'bg-[#FEF3C7] dark:bg-[#451A03] border-[#D97706] dark:border-[#FBBF24] text-[#78350F] dark:text-[#FEF3C7]'
                          : b === 1
                          ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#7DD3FC] dark:border-[#0284C7] text-[#0C4A6E] dark:text-[#E0F2FE]'
                          : 'bg-[#F8FAFC] dark:bg-[#0D1424] border-[#E2E8F0] dark:border-[#1F2A40] text-[#94A3B8]'
                      }`}
                    >
                      {b}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  if (visual.kind === 'callstack') {
    return (
      <div className="space-y-3">
        <div className="max-w-xs mx-auto flex flex-col-reverse gap-1.5 min-h-[120px] justify-start">
          {visual.frames.map((frame, i) => (
            <div
              key={i}
              className={`px-3 py-2 rounded-lg border flex items-center justify-between gap-3 text-xs font-mono ${
                frame.state === 'returning'
                  ? 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5]'
                  : frame.state === 'active'
                  ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] border-[#0284C7] dark:border-[#38BDF8] text-[#0C4A6E] dark:text-[#E0F2FE]'
                  : 'bg-[#F8FAFC] dark:bg-[#0D1424] border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1]'
              }`}
            >
              <span className="font-semibold">{frame.call}</span>
              {frame.note && <span className="text-[11px] opacity-80">{frame.note}</span>}
            </div>
          ))}
        </div>
        {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
      </div>
    );
  }

  const series = [
    { name: 'O(1)', color: '#10B981', fn: () => 1 },
    { name: 'O(log n)', color: '#38BDF8', fn: (x: number) => Math.log2(x + 1) * 4 },
    { name: 'O(n)', color: '#64748B', fn: (x: number) => x },
    { name: 'O(n log n)', color: '#F59E0B', fn: (x: number) => x * Math.log2(x + 1) * 0.35 },
    { name: 'O(n²)', color: '#F43F5E', fn: (x: number) => (x * x) / 14 },
  ];

  const maxN = 34;
  return (
    <div className="space-y-2">
      <svg viewBox="0 0 360 155" className="w-full h-auto max-h-[160px] mx-auto block" role="img" aria-label="Growth rate comparison">
        <line x1="36" y1="130" x2="340" y2="130" stroke="var(--svg-edge)" strokeWidth="1.2" />
        <line x1="36" y1="15" x2="36" y2="130" stroke="var(--svg-edge)" strokeWidth="1.2" />
        {series.map((s) => {
          const isHi = visual.highlightSeries === s.name;
          const pts: string[] = [];
          for (let x = 1; x <= maxN; x += 1) {
            const px = 36 + (x / maxN) * 300;
            const val = Math.min(s.fn(x), 45);
            const py = 130 - (val / 45) * 110;
            pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          }
          return (
            <polyline
              key={s.name}
              points={pts.join(' ')}
              fill="none"
              stroke={s.color}
              strokeWidth={isHi ? 2.8 : 1.3}
              strokeOpacity={isHi ? 1 : 0.35}
            />
          );
        })}
        <text x="188" y="148" textAnchor="middle" fontSize="10" fill="var(--svg-node-sub)" fontFamily="var(--font-mono)">
          Input size n = {visual.n}
        </text>
      </svg>
      <div className="flex items-center justify-center gap-3 flex-wrap text-[11px] font-mono">
        {series.map((s) => (
          <span
            key={s.name}
            style={{ color: s.color }}
            className={visual.highlightSeries === s.name ? 'font-bold underline underline-offset-4' : 'opacity-65'}
          >
            {s.name}
          </span>
        ))}
      </div>
      {visual.caption && <p className="text-xs text-[#475569] dark:text-[#94A3B8] text-center">{visual.caption}</p>}
    </div>
  );
};
