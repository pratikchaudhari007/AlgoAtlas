import React from 'react';
import { Menu, Search } from 'lucide-react';
import { ALL_TOPICS, getTopicById } from './data/topics';
import { CodeLanguage } from './types/dsa';
import { Sidebar } from './components/Sidebar';
import { OverviewView } from './components/OverviewView';
import { TopicDetailView } from './components/TopicDetailView';
import { FlowGalleryView } from './components/FlowGalleryView';
import { ComplexityView } from './components/ComplexityView';
import { ReferenceView } from './components/ReferenceView';
import { TopicSearchModal } from './components/TopicSearchModal';

type AppView = 'overview' | 'topic' | 'flows' | 'complexity' | 'reference';
type ThemeMode = 'light' | 'dark';

const STORAGE_KEY_COMPLETED = 'algoatlas_completed_v1';
const STORAGE_KEY_LANG = 'algoatlas_language_v1';
const STORAGE_KEY_THEME = 'algoatlas_theme_v1';

export default function App() {
  const [view, setView] = React.useState<AppView>('overview');
  const [selectedTopicId, setSelectedTopicId] = React.useState<string>('binary-search');
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  const [theme, setTheme] = React.useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_THEME);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [language, setLanguage] = React.useState<CodeLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved === 'python' || saved === 'typescript' || saved === 'java' || saved === 'cpp') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'python';
  });

  const [completedIds, setCompletedIds] = React.useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_COMPLETED);
      if (raw) return new Set(JSON.parse(raw) as string[]);
    } catch {
      // ignore storage errors
    }
    return new Set<string>();
  });

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, language);
    } catch {
      // ignore
    }
  }, [language]);

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(Array.from(completedIds)));
    } catch {
      // ignore
    }
  }, [completedIds]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectTopic = (id: string) => {
    setSelectedTopicId(id);
    setView('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRandomTopic = () => {
    const pool = ALL_TOPICS.filter((t) => !(view === 'topic' && t.id === selectedTopicId));
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? ALL_TOPICS[0];
    handleSelectTopic(pick.id);
    setMobileMenuOpen(false);
  };

  const handleNavigateView = (next: 'overview' | 'flows' | 'complexity' | 'reference') => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const activeTopic = getTopicById(selectedTopicId) ?? ALL_TOPICS[0];
  const progressPct = Math.round((completedIds.size / ALL_TOPICS.length) * 100);

  const navItems: { id: 'overview' | 'flows' | 'complexity' | 'reference'; label: string }[] = [
    { id: 'overview', label: 'Curriculum' },
    { id: 'flows', label: 'Flow Diagrams' },
    { id: 'complexity', label: 'Complexity' },
    { id: 'reference', label: 'Reference' },
  ];

  return (
    <div className="min-h-screen flex flex-col text-[#0F172A] dark:text-[#F1F5F9]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-[61px] bg-white/90 dark:bg-[#0D1424]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#1F2A40] px-4 sm:px-6 flex items-center justify-between gap-8 relative">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-1.5 -ml-1.5 rounded-md text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
            aria-label="Open curriculum menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleNavigateView('overview')}
            className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            AlgoAtlas
          </button>
        </div>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => {
            const active =
              view === item.id || (item.id === 'overview' && view === 'topic');
            return (
              <button
                key={item.id}
                onClick={() => handleNavigateView(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0284C7] dark:border-[#38BDF8] text-[#0F172A] dark:text-white'
                    : 'border-transparent text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0F172A] dark:bg-[#38BDF8] text-white dark:text-[#090E1A] text-xs font-semibold hover:bg-[#1E293B] dark:hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Topics</span>
          </button>
        </div>

        {/* Subtle 2px study progress hairline along bottom of header */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-[#0284C7] dark:bg-[#38BDF8] transition-all duration-500 pointer-events-none"
          style={{ width: `${progressPct}%` }}
          aria-hidden="true"
        />
      </header>

      {/* Main Two-Zone Workspace */}
      <div className="flex-1 flex min-w-0">
        <Sidebar
          selectedTopicId={view === 'topic' ? selectedTopicId : null}
          onSelectTopic={handleSelectTopic}
          completedIds={completedIds}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onRandomTopic={handleRandomTopic}
        />

        <main className="flex-1 min-w-0">
          {/* Mobile section switcher strip */}
          <div className="md:hidden flex items-center gap-1 px-4 py-2 bg-white dark:bg-[#0D1424] border-b border-[#E2E8F0] dark:border-[#1F2A40] overflow-x-auto">
            {navItems.map((item) => {
              const active = view === item.id || (item.id === 'overview' && view === 'topic');
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigateView(item.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E0F2FE] dark:bg-[#0C2C47] text-[#0C4A6E] dark:text-[#7DD3FC]'
                      : 'text-[#475569] dark:text-[#94A3B8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div key={view === 'topic' ? `topic-${activeTopic.id}` : view} className="animate-view-rise">
            {view === 'overview' && (
              <OverviewView
                completedIds={completedIds}
                onSelectTopic={handleSelectTopic}
                onNavigateView={handleNavigateView}
                onRandomTopic={handleRandomTopic}
              />
            )}

            {view === 'topic' && (
              <TopicDetailView
                topic={activeTopic}
                language={language}
                onLanguageChange={setLanguage}
                completed={completedIds.has(activeTopic.id)}
                onToggleComplete={handleToggleComplete}
                onSelectTopic={handleSelectTopic}
                onBackToCurriculum={() => handleNavigateView('overview')}
              />
            )}

            {view === 'flows' && <FlowGalleryView onSelectTopic={handleSelectTopic} />}

            {view === 'complexity' && <ComplexityView onSelectTopic={handleSelectTopic} />}

            {view === 'reference' && <ReferenceView onSelectTopic={handleSelectTopic} />}
          </div>

          <footer className="mt-16 border-t border-[#E2E8F0] dark:border-[#1F2A40] bg-white/80 dark:bg-[#0D1424]/80 px-4 sm:px-8 py-6">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span>AlgoAtlas — Data Structures &amp; Algorithms Visual Guide</span>
              <div className="flex items-center gap-5">
                <button
                  onClick={() => handleNavigateView('overview')}
                  className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  Curriculum
                </button>
                <button
                  onClick={() => handleNavigateView('flows')}
                  className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  Flow Diagrams
                </button>
                <button
                  onClick={() => handleNavigateView('complexity')}
                  className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  Complexity
                </button>
                <button
                  onClick={() => handleNavigateView('reference')}
                  className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  Reference
                </button>
              </div>
            </div>
          </footer>
        </main>
      </div>

      <TopicSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTopic={handleSelectTopic}
      />
    </div>
  );
}
