import React from 'react';
import { ArrowRight, Check, Play, Shuffle } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_TOPICS } from '../data/topics';
import { CategoryId, Difficulty, DSATopic } from '../types/dsa';
import { HeroSandbox } from './HeroSandbox';
import { CATEGORY_ACCENTS, TopicMotif } from './TopicMotif';

interface OverviewViewProps {
  completedIds: Set<string>;
  onSelectTopic: (id: string) => void;
  onNavigateView: (view: 'overview' | 'flows' | 'complexity' | 'reference') => void;
  onRandomTopic: () => void;
}

const TYPE_FILTERS: ('All' | DSATopic['type'])[] = [
  'All',
  'Data Structure',
  'Algorithm',
  'Technique',
  'Concept',
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  completedIds,
  onSelectTopic,
  onNavigateView,
  onRandomTopic,
}) => {
  const [difficultyFilter, setDifficultyFilter] = React.useState<'All' | Difficulty>('All');
  const [typeFilter, setTypeFilter] = React.useState<'All' | DSATopic['type']>('All');
  const [categoryFilter, setCategoryFilter] = React.useState<'all' | CategoryId>('all');

  const visibleCount = React.useMemo(
    () =>
      ALL_TOPICS.filter(
        (t) =>
          (categoryFilter === 'all' || t.category === categoryFilter) &&
          (difficultyFilter === 'All' || t.difficulty === difficultyFilter) &&
          (typeFilter === 'All' || t.type === typeFilter)
      ).length,
    [categoryFilter, difficultyFilter, typeFilter]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-16">
      {/* Hero Split — Editorial Headline + Playable Interactive Sandbox */}
      <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-[46px] font-bold tracking-tight text-[#0F172A] dark:text-white leading-[1.06]">
              Explore algorithms by playing with them.
            </h1>
            <p className="text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-lg">
              All 40 core DSA topics explained simply, paired with solved examples, live line-by-line code traces, and interactive flowcharts in Python, TypeScript, Java, and C++.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              onClick={() => onSelectTopic('binary-search')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F172A] dark:bg-[#38BDF8] text-white dark:text-[#090E1A] text-sm font-semibold hover:bg-[#1E293B] dark:hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Start Learning</span>
            </button>
            <button
              onClick={onRandomTopic}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#0F172A] dark:text-[#E2E8F0] text-sm font-medium hover:border-[#0284C7] dark:hover:border-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>Random Topic</span>
            </button>
            <button
              onClick={() => onNavigateView('flows')}
              className="inline-flex items-center gap-1 px-2.5 py-2.5 text-sm font-medium text-[#0284C7] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Flow Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quiet factual summary row */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E2E8F0] dark:border-[#1F2A40] max-w-md">
            <div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                40
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                Solved Topics
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                8
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                Color Tracks
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#0F172A] dark:text-white">
                {completedIds.size}
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                Completed
              </div>
            </div>
          </div>
        </div>

        {/* Playable 3-Mode Hero Lab */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <HeroSandbox onOpenTopic={onSelectTopic} />
        </div>
      </section>

      {/* Complete 8-Category DSA Curriculum Index */}
      <section id="curriculum-index" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0] dark:border-[#1F2A40]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Complete DSA Curriculum
            </h2>
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mt-1 tabular-nums">
              Showing {visibleCount} of {ALL_TOPICS.length} interactive topics across 8 tracks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Difficulty filter */}
            <div className="flex items-center gap-1 p-1 bg-[#E2E8F0]/75 dark:bg-[#1E293B] rounded-lg">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficultyFilter(level)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    difficultyFilter === level
                      ? 'bg-white dark:bg-[#0D1424] text-[#0F172A] dark:text-white shadow-xs'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Type filter strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {TYPE_FILTERS.map((kind) => (
              <button
                key={kind}
                onClick={() => setTypeFilter(kind)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  typeFilter === kind
                    ? 'bg-[#0284C7] dark:bg-[#38BDF8] text-white dark:text-[#090E1A] border-[#0284C7] dark:border-[#38BDF8]'
                    : 'bg-white dark:bg-[#111827] text-[#475569] dark:text-[#CBD5E1] border-[#CBD5E1] dark:border-[#26324A] hover:border-[#0284C7] dark:hover:border-[#38BDF8]'
                }`}
              >
                {kind === 'All' ? 'All Types' : kind}
              </button>
            ))}
          </div>

          {(difficultyFilter !== 'All' || typeFilter !== 'All' || categoryFilter !== 'all') && (
            <button
              onClick={() => {
                setDifficultyFilter('All');
                setTypeFilter('All');
                setCategoryFilter('all');
              }}
              className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8] hover:underline whitespace-nowrap cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Category track switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-[#0F172A] dark:bg-white text-white dark:text-[#090E1A] border-[#0F172A] dark:border-white'
                : 'bg-white dark:bg-[#111827] text-[#475569] dark:text-[#94A3B8] border-[#CBD5E1] dark:border-[#26324A] hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            All Tracks
          </button>
          {CATEGORIES.map((c) => {
            const accent = CATEGORY_ACCENTS[c.id];
            const active = categoryFilter === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCategoryFilter(c.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'text-white border-transparent'
                    : 'bg-white dark:bg-[#111827] text-[#475569] dark:text-[#94A3B8] border-[#CBD5E1] dark:border-[#26324A] hover:text-[#0F172A] dark:hover:text-white'
                }`}
                style={active ? { backgroundColor: accent.color } : undefined}
              >
                {String(c.order).padStart(2, '0')} {c.shortTitle}
              </button>
            );
          })}
        </div>

        {visibleCount === 0 ? (
          <div className="rounded-xl border border-dashed border-[#CBD5E1] dark:border-[#26324A] bg-white/60 dark:bg-[#111827]/60 p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
              No topics match those filters.
            </p>
            <button
              onClick={() => {
                setDifficultyFilter('All');
                setTypeFilter('All');
                setCategoryFilter('all');
              }}
              className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline cursor-pointer"
            >
              Show all 40 topics
            </button>
          </div>
        ) : (
          <div className="space-y-12 pt-2">
            {CATEGORIES.filter((c) => categoryFilter === 'all' || c.id === categoryFilter).map((cat) => {
              const topics = ALL_TOPICS.filter(
                (t) =>
                  t.category === cat.id &&
                  (difficultyFilter === 'All' || t.difficulty === difficultyFilter) &&
                  (typeFilter === 'All' || t.type === typeFilter)
              );
              if (topics.length === 0) return null;
              const accent = CATEGORY_ACCENTS[cat.id];

              return (
                <div key={cat.id} className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#E2E8F0] dark:border-[#1F2A40] pb-2">
                    <h3 className="text-lg font-bold text-[#0F172A] dark:text-white flex items-center gap-2">
                      <span
                        className="font-mono text-sm font-semibold tabular-nums"
                        style={{ color: accent.color }}
                      >
                        {String(cat.order).padStart(2, '0')}
                      </span>
                      <span>{cat.title}</span>
                    </h3>
                    <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {cat.description}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {topics.map((topic) => {
                      const done = completedIds.has(topic.id);
                      return (
                        <button
                          key={topic.id}
                          onClick={() => onSelectTopic(topic.id)}
                          className="studio-card group p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2A40] hover:border-[#0284C7] dark:hover:border-[#38BDF8] text-left flex flex-col justify-between gap-4 cursor-pointer"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] pt-0.5">
                                {topic.type} · {topic.difficulty}
                              </div>
                              <TopicMotif topicId={topic.id} category={topic.category} />
                            </div>
                            <div className="space-y-1.5">
                              <h4 className="text-[15px] font-bold text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] transition-colors flex items-center justify-between gap-2">
                                <span>{topic.title}</span>
                                {done && (
                                  <Check
                                    className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0"
                                    aria-label="Completed"
                                  />
                                )}
                              </h4>
                              <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
                                {topic.summary}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-[#F1F5F9] dark:border-[#1F2A40] text-xs">
                            <span className="font-mono tabular-nums text-[#334155] dark:text-[#CBD5E1]">
                              {topic.complexity.timeAverage}
                            </span>
                            <span
                              className="inline-flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-transform"
                              style={{ color: accent.color }}
                            >
                              <span>Open Lab</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
