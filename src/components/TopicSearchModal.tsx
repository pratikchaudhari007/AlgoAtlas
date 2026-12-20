import React from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_TOPICS } from '../data/topics';
import { CATEGORIES } from '../data/categories';

interface TopicSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTopic: (id: string) => void;
}

export const TopicSearchModal: React.FC<TopicSearchModalProps> = ({
  open,
  onClose,
  onSelectTopic,
}) => {
  const [query, setQuery] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = ALL_TOPICS.filter(
    (t) =>
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.type.toLowerCase().includes(q) ||
      t.complexity.timeAverage.toLowerCase().includes(q)
  );

  const catName = (id: string) => CATEGORIES.find((c) => c.id === id)?.shortTitle ?? id;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      <div
        className="fixed inset-0 bg-[#0F172A]/50 dark:bg-[#020617]/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-xl bg-white dark:bg-[#111827] rounded-xl border border-[#CBD5E1] dark:border-[#26324A] shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Search DSA topics"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E2E8F0] dark:border-[#1F2A40]">
          <Search className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any topic, pattern, or complexity (e.g. Dijkstra, O(log n))…"
            className="flex-1 text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none bg-transparent"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-[#64748B] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto clean-scroll divide-y divide-[#F1F5F9] dark:divide-[#1F2A40]">
          {matches.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
              No topics match “{query}”. Try searching for BFS, Trees, Sorting, or Dynamic Programming.
            </div>
          ) : (
            matches.map((topic) => (
              <button
                key={topic.id}
                onClick={() => {
                  onSelectTopic(topic.id);
                  onClose();
                }}
                className="w-full px-4 py-3 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] dark:hover:bg-[#162033] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] truncate">
                    {topic.title}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1.5 mt-0.5">
                    <span>{catName(topic.category)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{topic.complexity.timeAverage}</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
