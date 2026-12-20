import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_TOPICS } from '../data/topics';
import { CategoryId } from '../types/dsa';
import { FlowchartCanvas } from './FlowchartCanvas';
import { CATEGORY_ACCENTS } from './TopicMotif';

interface FlowGalleryViewProps {
  onSelectTopic: (id: string) => void;
}

export const FlowGalleryView: React.FC<FlowGalleryViewProps> = ({ onSelectTopic }) => {
  const [catFilter, setCatFilter] = React.useState<'all' | CategoryId>('all');
  const filtered = ALL_TOPICS.filter((t) => catFilter === 'all' || t.category === catFilter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8">
      <header className="space-y-2 pb-5 border-b border-[#E2E8F0] dark:border-[#1F2A40]">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white">
          Visual Code Flow Diagrams
        </h1>
        <p className="text-base text-[#475569] dark:text-[#94A3B8] max-w-2xl">
          Inspect the exact control-flow graph for every algorithm—start terminators, decision branches, loop-back paths, and return exits. Select any diagram to launch its step-by-step code tracer.
        </p>
      </header>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setCatFilter('all')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            catFilter === 'all'
              ? 'bg-[#0F172A] dark:bg-white text-white dark:text-[#090E1A] border-[#0F172A] dark:border-white'
              : 'bg-white dark:bg-[#111827] text-[#475569] dark:text-[#94A3B8] border-[#CBD5E1] dark:border-[#26324A] hover:text-[#0F172A] dark:hover:text-white'
          }`}
        >
          All ({ALL_TOPICS.length})
        </button>
        {CATEGORIES.map((c) => {
          const count = ALL_TOPICS.filter((t) => t.category === c.id).length;
          const accent = CATEGORY_ACCENTS[c.id];
          const active = catFilter === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setCatFilter(c.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'text-white border-transparent'
                  : 'bg-white dark:bg-[#111827] text-[#475569] dark:text-[#94A3B8] border-[#CBD5E1] dark:border-[#26324A] hover:text-[#0F172A] dark:hover:text-white'
              }`}
              style={active ? { backgroundColor: accent.color } : undefined}
            >
              {c.shortTitle} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((topic) => {
          const accent = CATEGORY_ACCENTS[topic.category];
          return (
            <div
              key={topic.id}
              className="studio-card rounded-xl border border-[#E2E8F0] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-hidden flex flex-col justify-between hover:border-[#0284C7] dark:hover:border-[#38BDF8]"
            >
              <div className="px-5 py-4 border-b border-[#F1F5F9] dark:border-[#1F2A40] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-[#0F172A] dark:text-white truncate">
                    {topic.title}
                  </h2>
                  <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5 font-mono tabular-nums">
                    {topic.complexity.timeAverage} · {topic.flowchart.nodes.length} nodes · {topic.trace.length} trace steps
                  </div>
                </div>
                <button
                  onClick={() => onSelectTopic(topic.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ color: accent.color }}
                >
                  <span>Trace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-4 bg-[#FAFCFE] dark:bg-[#0B1220]">
                <FlowchartCanvas
                  flowchart={topic.flowchart}
                  activeNodeId={topic.trace[0]?.nodeId}
                  compact
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
