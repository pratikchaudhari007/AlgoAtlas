import React from 'react';
import { Check, ChevronDown, ChevronRight, Moon, Search, Shuffle, Sun, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_TOPICS } from '../data/topics';
import { CategoryId } from '../types/dsa';
import { CATEGORY_ACCENTS } from './TopicMotif';

interface SidebarProps {
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string) => void;
  completedIds: Set<string>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onRandomTopic: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  selectedTopicId,
  onSelectTopic,
  completedIds,
  mobileOpen,
  onCloseMobile,
  theme,
  onToggleTheme,
  onRandomTopic,
}) => {
  const [query, setQuery] = React.useState('');
  const [expanded, setExpanded] = React.useState<Set<CategoryId>>(
    () => new Set(CATEGORIES.map((c) => c.id))
  );

  const toggleCategory = (id: CategoryId) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const normalized = query.trim().toLowerCase();
  const completedPct = Math.round((completedIds.size / ALL_TOPICS.length) * 100);

  const content = (
    <div className="h-full flex flex-col bg-white dark:bg-[#0D1424] border-r border-[#E2E8F0] dark:border-[#1F2A40]">
      <div className="p-4 border-b border-[#E2E8F0] dark:border-[#1F2A40] space-y-3">
        <div className="flex items-center justify-between lg:hidden">
          <span className="font-semibold text-sm text-[#0F172A] dark:text-white">
            DSA Curriculum
          </span>
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-md text-[#64748B] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Studio controls: Theme toggle & Random topic */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-[#F8FAFC] dark:bg-[#111827] text-xs font-medium text-[#334155] dark:text-[#E2E8F0] hover:border-[#0284C7] dark:hover:border-[#38BDF8] transition-colors whitespace-nowrap cursor-pointer"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>Dark Lab</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>Light Studio</span>
              </>
            )}
          </button>
          <button
            onClick={onRandomTopic}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-[#F8FAFC] dark:bg-[#111827] text-xs font-medium text-[#334155] dark:text-[#E2E8F0] hover:border-[#0284C7] dark:hover:border-[#38BDF8] transition-colors whitespace-nowrap cursor-pointer"
            title="Open a random DSA topic"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Surprise Me</span>
          </button>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics…"
            className="w-full pl-8 pr-3 py-2 text-xs rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-[#F8FAFC] dark:bg-[#111827] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 focus:border-[#0284C7] dark:focus:border-[#38BDF8]"
            aria-label="Filter DSA topics"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            <span>Study progress</span>
            <span className="font-mono font-medium text-[#334155] dark:text-[#E2E8F0]">
              {completedIds.size} / {ALL_TOPICS.length} ({completedPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full bg-[#E2E8F0] dark:bg-[#1E293B] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0284C7] dark:bg-[#38BDF8] transition-all duration-300"
              style={{ width: `${completedPct}%` }}
            />
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto clean-scroll py-3 px-2 space-y-1" aria-label="DSA topic navigation">
        {CATEGORIES.map((cat) => {
          const topics = ALL_TOPICS.filter(
            (t) =>
              t.category === cat.id &&
              (!normalized ||
                t.title.toLowerCase().includes(normalized) ||
                t.summary.toLowerCase().includes(normalized) ||
                t.type.toLowerCase().includes(normalized))
          );

          if (topics.length === 0) return null;
          const isOpen = Boolean(normalized) || expanded.has(cat.id);
          const accent = CATEGORY_ACCENTS[cat.id];
          const accentColor = theme === 'dark' ? accent.darkColor : accent.color;

          return (
            <div key={cat.id} className="mb-1">
              <button
                onClick={() => toggleCategory(cat.id)}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-md text-left hover:bg-[#F1F5F9] dark:hover:bg-[#162033] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] truncate">
                  <span
                    className="font-mono text-[11px] tabular-nums shrink-0"
                    style={{ color: accentColor }}
                  >
                    {String(cat.order).padStart(2, '0')}
                  </span>
                  <span className="truncate">{cat.shortTitle}</span>
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-[#64748B] dark:text-[#94A3B8] shrink-0">
                  {topics.length}
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {isOpen && (
                <ul className="mt-0.5 space-y-0.5 pl-3">
                  {topics.map((topic) => {
                    const active = selectedTopicId === topic.id;
                    const done = completedIds.has(topic.id);
                    return (
                      <li key={topic.id}>
                        <button
                          onClick={() => {
                            onSelectTopic(topic.id);
                            onCloseMobile();
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-left text-[13px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] text-[#0C4A6E] dark:text-[#E0F2FE] font-semibold'
                              : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#162033]'
                          }`}
                        >
                          <span className="truncate">{topic.title}</span>
                          {done && (
                            <Check
                              className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] shrink-0"
                              aria-label="Completed"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop sticky rail */}
      <aside className="hidden lg:block w-72 shrink-0 h-[calc(100vh-61px)] sticky top-[61px]">
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-80 max-w-[85vw] h-full z-10">{content}</div>
        </div>
      )}
    </>
  );
};
