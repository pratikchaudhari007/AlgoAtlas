import React from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight } from 'lucide-react';
import { CodeLanguage, DSATopic } from '../types/dsa';
import { CATEGORIES } from '../data/categories';
import { getAdjacentTopics, getTopicById } from '../data/topics';
import { getSolvedExample } from '../data/solvedExamples';
import { StepTracer } from './StepTracer';
import { SolvedExampleCard } from './SolvedExampleCard';
import { InteractivePlayground } from './InteractivePlayground';
import { CATEGORY_ACCENTS } from './TopicMotif';

interface TopicDetailViewProps {
  topic: DSATopic;
  language: CodeLanguage;
  onLanguageChange: (lang: CodeLanguage) => void;
  completed: boolean;
  onToggleComplete: (id: string) => void;
  onSelectTopic: (id: string) => void;
  onBackToCurriculum: () => void;
}

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  language,
  onLanguageChange,
  completed,
  onToggleComplete,
  onSelectTopic,
  onBackToCurriculum,
}) => {
  const category = CATEGORIES.find((c) => c.id === topic.category);
  const accent = CATEGORY_ACCENTS[topic.category];
  const { prev, next } = getAdjacentTopics(topic.id);
  const related = topic.relatedIds.map(getTopicById).filter((t): t is DSATopic => Boolean(t));
  const solvedExample = getSolvedExample(topic.id);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-12">
      {/* Breadcrumb + Header */}
      <header className="space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <button
              onClick={onBackToCurriculum}
              className="hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
            >
              Curriculum
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span style={{ color: accent.color }} className="font-medium">
              {category?.shortTitle}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#334155] dark:text-[#E2E8F0] font-medium">{topic.title}</span>
          </div>

          <button
            onClick={() => onToggleComplete(topic.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              completed
                ? 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#86EFAC] dark:border-[#059669] text-[#166534] dark:text-[#D1FAE5]'
                : 'bg-white dark:bg-[#111827] border-[#CBD5E1] dark:border-[#26324A] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{completed ? 'Completed' : 'Mark complete'}</span>
          </button>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <span>{topic.type}</span>
            <span aria-hidden="true">·</span>
            <span>{topic.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{topic.trace.length} interactive steps</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            {topic.title}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-3xl">
            {topic.summary}
          </p>
        </div>

        {/* Clean tabular complexity summary strip */}
        <div className="pt-5 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#E2E8F0] dark:border-[#1F2A40]">
          <div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Best Time</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-[#059669] dark:text-[#34D399] mt-1">
              {topic.complexity.timeBest}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Average Time</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-white mt-1">
              {topic.complexity.timeAverage}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Worst Time</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-[#BE123C] dark:text-[#FB7185] mt-1">
              {topic.complexity.timeWorst}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Auxiliary Space</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-[#0369A1] dark:text-[#38BDF8] mt-1">
              {topic.complexity.space}
            </div>
          </div>
        </div>
        {topic.complexity.note && (
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{topic.complexity.note}</p>
        )}

        {/* Simple plain-English takeaway upfront */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#F0F9FF] dark:bg-[#0C2438] border border-[#BAE6FD] dark:border-[#1E4968]">
          <div className="text-xs font-semibold text-[#0369A1] dark:text-[#7DD3FC] mb-1">
            In Simple Terms (Mental Model)
          </div>
          <p className="text-[15px] text-[#0C4A6E] dark:text-[#E0F2FE] leading-relaxed">
            {topic.mentalModel}
          </p>
        </div>
      </header>

      {/* Interactive Flow Diagram + Live Visualizer + Line-by-Line Code */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <h2 className="text-xl font-semibold text-[#0F172A] dark:text-white">
            Interactive Flow Diagram &amp; Line-by-Line Code
          </h2>
          <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Step through to watch the flowchart, data structure, and every line of code move together
          </span>
        </div>
        <StepTracer
          topic={topic}
          language={language}
          onLanguageChange={onLanguageChange}
        />
        <InteractivePlayground topicId={topic.id} />
      </section>

      {/* Dedicated Solved Practice Problem for this topic */}
      {solvedExample && (
        <SolvedExampleCard example={solvedExample} topicTitle={topic.title} />
      )}

      {/* Detailed Explanation */}
      <section className="grid md:grid-cols-12 gap-8 pt-6 border-t border-[#E2E8F0] dark:border-[#1F2A40]">
        <div className="md:col-span-7 space-y-5">
          <h2 className="text-xl font-semibold text-[#0F172A] dark:text-white">
            Detailed Explanation
          </h2>
          <div className="space-y-4 text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
            {topic.detailedExplanation.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="pt-4 space-y-3">
            <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
              Step-by-Step Mechanics
            </h3>
            <ol className="space-y-2.5 text-[15px] text-[#334155] dark:text-[#CBD5E1]">
              {topic.howItWorks.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8] mt-1 shrink-0 w-5">
                    0{i + 1}.
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="md:col-span-5 space-y-6">
          <div className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2A40] space-y-2">
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">Mental Model</h3>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {topic.mentalModel}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">Key Invariants</h3>
            <ul className="space-y-2 text-sm text-[#475569] dark:text-[#94A3B8]">
              {topic.invariants.map((inv, i) => (
                <li
                  key={i}
                  className="pb-2 border-b border-[#E2E8F0] dark:border-[#1F2A40] last:border-b-0 leading-relaxed"
                >
                  {inv}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">
              Real-World Use Cases
            </h3>
            <ul className="space-y-1.5 text-sm text-[#475569] dark:text-[#94A3B8] list-disc pl-4 leading-relaxed">
              {topic.useCases.map((u, i) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#9F1239] dark:text-[#FB7185]">
              Common Pitfalls
            </h3>
            <ul className="space-y-1.5 text-sm text-[#475569] dark:text-[#94A3B8] list-disc pl-4 leading-relaxed">
              {topic.pitfalls.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Practice Examples */}
      {topic.examples.length > 0 && (
        <section className="pt-8 border-t border-[#E2E8F0] dark:border-[#1F2A40] space-y-4">
          <h2 className="text-xl font-semibold text-[#0F172A] dark:text-white">Worked Examples</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {topic.examples.map((ex, i) => (
              <div
                key={i}
                className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2A40] space-y-2.5"
              >
                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  {ex.title}
                </h3>
                <div className="text-xs font-mono text-[#334155] dark:text-[#CBD5E1] space-y-1">
                  <div>
                    <span className="text-[#64748B] dark:text-[#94A3B8]">Input:</span> {ex.input}
                  </div>
                  <div>
                    <span className="text-[#64748B] dark:text-[#94A3B8]">Output:</span>{' '}
                    <span className="text-[#059669] dark:text-[#34D399] font-semibold">
                      {ex.output}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {ex.walkthrough}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related topics */}
      {related.length > 0 && (
        <section className="pt-8 border-t border-[#E2E8F0] dark:border-[#1F2A40] space-y-4">
          <h2 className="text-lg font-semibold text-[#0F172A] dark:text-white">Related Topics</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {related.map((r) => (
              <button
                key={r.id}
                onClick={() => onSelectTopic(r.id)}
                className="studio-card p-4 rounded-lg bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2A40] hover:border-[#0284C7] dark:hover:border-[#38BDF8] text-left cursor-pointer"
              >
                <div className="text-xs text-[#64748B] dark:text-[#94A3B8] font-mono">
                  {r.complexity.timeAverage}
                </div>
                <div className="text-sm font-semibold text-[#0F172A] dark:text-white mt-1">
                  {r.title}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <footer className="pt-8 border-t border-[#E2E8F0] dark:border-[#1F2A40] flex items-center justify-between gap-4">
        {prev ? (
          <button
            onClick={() => onSelectTopic(prev.id)}
            className="flex items-center gap-2 text-left group cursor-pointer min-w-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Previous</div>
              <div className="text-sm font-semibold text-[#0F172A] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] truncate">
                {prev.title}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {next ? (
          <button
            onClick={() => onSelectTopic(next.id)}
            className="flex items-center gap-2 text-right group cursor-pointer min-w-0"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Next</div>
              <div className="text-sm font-semibold text-[#0F172A] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] truncate">
                {next.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] group-hover:text-[#0284C7] dark:group-hover:text-[#38BDF8] shrink-0" />
          </button>
        ) : (
          <div />
        )}
      </footer>
    </article>
  );
};
