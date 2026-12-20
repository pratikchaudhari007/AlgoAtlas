import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { CodeLanguage, DSATopic } from '../types/dsa';
import { FlowchartCanvas } from './FlowchartCanvas';
import { DataVisualizer } from './DataVisualizer';
import { CodeViewer } from './CodeViewer';

interface StepTracerProps {
  topic: DSATopic;
  language: CodeLanguage;
  onLanguageChange: (lang: CodeLanguage) => void;
}

export const StepTracer: React.FC<StepTracerProps> = ({
  topic,
  language,
  onLanguageChange,
}) => {
  const [stepIdx, setStepIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);

  React.useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [topic.id]);

  React.useEffect(() => {
    if (!playing) return;
    if (stepIdx >= topic.trace.length - 1) {
      setPlaying(false);
      return;
    }
    const ms = Math.round(1700 / speed);
    const id = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, topic.trace.length - 1));
    }, ms);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx, speed, topic.trace.length]);

  // Keyboard shortcuts: ← previous, → next, Space play/pause
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((p) => Math.max(0, p - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((p) => Math.min(topic.trace.length - 1, p + 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        setStepIdx((cur) => {
          if (cur >= topic.trace.length - 1 && !playing) return 0;
          return cur;
        });
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic.trace.length, playing]);

  const step = topic.trace[stepIdx] ?? topic.trace[0];
  if (!step) return null;

  const handleNodeClick = (nodeId: string) => {
    const foundIdx = topic.trace.findIndex((s) => s.nodeId === nodeId);
    if (foundIdx !== -1) {
      setPlaying(false);
      setStepIdx(foundIdx);
    }
  };

  return (
    <div className="space-y-6">
      {/* Unified Interactive Stage: Flowchart + Live Data Structure State */}
      <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-hidden">
        {/* Playback Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E2E8F0] dark:border-[#1F2A40] bg-[#F8FAFC] dark:bg-[#0D1424]">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              className="p-2 rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
              title="Reset to first step"
              aria-label="Reset trace"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => Math.max(0, p - 1));
              }}
              disabled={stepIdx === 0}
              className="p-2 rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Previous step"
              title="Previous step (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                if (stepIdx >= topic.trace.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0284C7] dark:bg-[#38BDF8] text-white dark:text-[#090E1A] text-xs font-semibold hover:bg-[#0369A1] dark:hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Play / Pause (Space)"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : stepIdx >= topic.trace.length - 1 ? 'Replay' : 'Play'}</span>
            </button>
            <button
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => Math.min(topic.trace.length - 1, p + 1));
              }}
              disabled={stepIdx >= topic.trace.length - 1}
              className="p-2 rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Next step"
              title="Next step (→)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-xs">
            <span className="hidden md:inline text-[11px] text-[#64748B] dark:text-[#94A3B8] font-mono">
              ← → step · Space play
            </span>
            <span className="font-mono tabular-nums text-[#475569] dark:text-[#CBD5E1]">
              Step {stepIdx + 1} of {topic.trace.length}
            </span>
            <div className="flex items-center gap-1 p-0.5 rounded-md bg-[#E2E8F0]/70 dark:bg-[#1E293B]">
              {[0.5, 1, 2].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-1 rounded text-[11px] font-mono tabular-nums transition-colors cursor-pointer ${
                    speed === s
                      ? 'bg-white dark:bg-[#0D1424] text-[#0F172A] dark:text-white font-semibold shadow-xs'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  {s}×
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Two-zone visual stage */}
        <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0] dark:divide-[#1F2A40]">
          {/* Flowchart zone */}
          <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col justify-between bg-[#FAFCFE] dark:bg-[#0B1220]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h4 className="text-xs font-semibold text-[#334155] dark:text-[#CBD5E1]">
                Visual Code Flow Diagram
              </h4>
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                Click any node to jump
              </span>
            </div>
            <FlowchartCanvas
              flowchart={topic.flowchart}
              activeNodeId={step.nodeId}
              activeEdgeId={step.edgeId}
              activeBranch={step.branch}
              onSelectNode={handleNodeClick}
            />
          </div>

          {/* Live Data Structure & Variable State zone */}
          <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between gap-5">
            <div>
              <h4 className="text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-3">
                Live Data Structure State
              </h4>
              <div className="py-3 min-h-[175px] flex items-center justify-center">
                <div className="w-full">
                  <DataVisualizer visual={step.visual} />
                </div>
              </div>
            </div>

            {/* Active step commentary & variables */}
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1F2A40] space-y-3">
              <div>
                <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  {step.title}
                </div>
                <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] mt-1 leading-relaxed">
                  {step.explanation}
                </p>
              </div>
              {Object.keys(step.variables).length > 0 && (
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-mono tabular-nums pt-2 border-t border-[#F1F5F9] dark:border-[#1F2A40]">
                  {Object.entries(step.variables).map(([k, v]) => (
                    <div key={k}>
                      <span className="text-[#64748B] dark:text-[#94A3B8]">{k}:</span>{' '}
                      <span className="text-[#0369A1] dark:text-[#38BDF8] font-semibold">
                        {String(v)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Step timeline scrub buttons */}
        <div className="px-4 py-2.5 border-t border-[#E2E8F0] dark:border-[#1F2A40] bg-[#F8FAFC] dark:bg-[#0D1424] flex items-center gap-1.5 overflow-x-auto">
          {topic.trace.map((t, i) => (
            <button
              key={i}
              onClick={() => {
                setPlaying(false);
                setStepIdx(i);
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                i === stepIdx
                  ? 'bg-[#0F172A] dark:bg-[#38BDF8] text-white dark:text-[#090E1A]'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]/70 dark:hover:bg-[#1E293B] hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {i + 1}. {t.title.length > 26 ? `${t.title.slice(0, 24)}…` : t.title}
            </button>
          ))}
        </div>
      </div>

      {/* Synchronized Multi-Language Code Viewer */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
            Line-by-Line Code Visualization
          </h3>
          <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Click any line or use Walk to read plain-English explanations synced with the diagram
          </span>
        </div>
        <CodeViewer
          codeByLang={topic.code}
          language={language}
          onLanguageChange={onLanguageChange}
          activeLines={step.codeLines[language]}
          trace={topic.trace}
          onSelectTraceStep={(idx) => {
            setPlaying(false);
            setStepIdx(idx);
          }}
        />
      </div>
    </div>
  );
};
