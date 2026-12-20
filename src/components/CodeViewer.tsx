import React from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  List,
  Pause,
  Play,
} from 'lucide-react';
import { CodeLanguage, TraceStep } from '../types/dsa';
import { explainCodeLine } from '../utils/lineExplainer';

interface CodeViewerProps {
  codeByLang: Record<CodeLanguage, string>;
  language: CodeLanguage;
  onLanguageChange: (lang: CodeLanguage) => void;
  activeLines?: number[];
  trace?: TraceStep[];
  onSelectTraceStep?: (stepIndex: number) => void;
}

const LANG_LABELS: Record<CodeLanguage, string> = {
  python: 'Python',
  typescript: 'TypeScript',
  java: 'Java',
  cpp: 'C++',
};

const KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or', 'class', 'from', 'import',
  'function', 'const', 'let', 'var', 'new', 'of', 'true', 'false', 'null', 'True', 'False', 'None', 'void',
  'int', 'boolean', 'static', 'private', 'public', 'final', 'protected', 'extends', 'continue', 'break',
  'struct', 'auto', 'bool', 'size_t', 'vector', 'string', 'unordered_map', 'queue', 'deque', 'priority_queue',
  'nullptr', 'optional', 'nullopt', 'tuple', 'double', 'long', 'char', 'this', 'self', 'constructor',
]);

function highlightLine(line: string): React.ReactNode {
  const pyComment = line.trimStart().startsWith('#');
  const slashIdx = line.indexOf('//');
  const hashIdx = !pyComment ? line.indexOf(' #') : 0;

  if (pyComment) {
    return <span className="text-[#64748B] italic">{line}</span>;
  }

  let codePart = line;
  let commentPart = '';
  if (slashIdx !== -1 && !line.slice(0, slashIdx).includes('http')) {
    codePart = line.slice(0, slashIdx);
    commentPart = line.slice(slashIdx);
  } else if (hashIdx > 0) {
    codePart = line.slice(0, hashIdx);
    commentPart = line.slice(hashIdx);
  }

  const tokens = codePart.split(/(\b[A-Za-z_][A-Za-z0-9_]*\b|'[^']*'|"[^"]*"|\b\d+\b)/g);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if ((tok.startsWith("'") && tok.endsWith("'")) || (tok.startsWith('"') && tok.endsWith('"'))) {
          return (
            <span key={i} className="text-[#A7F3D0]">
              {tok}
            </span>
          );
        }
        if (/^\d+$/.test(tok)) {
          return (
            <span key={i} className="text-[#FDE68A]">
              {tok}
            </span>
          );
        }
        if (KEYWORDS.has(tok)) {
          return (
            <span key={i} className="text-[#7DD3FC] font-medium">
              {tok}
            </span>
          );
        }
        return <span key={i}>{tok}</span>;
      })}
      {commentPart && <span className="text-[#64748B] italic">{commentPart}</span>}
    </>
  );
}

const CATEGORY_TEXT_COLORS: Record<string, string> = {
  Setup: 'text-[#0369A1] dark:text-[#38BDF8]',
  Loop: 'text-[#7C3AED] dark:text-[#A78BFA]',
  Condition: 'text-[#B45309] dark:text-[#FBBF24]',
  Update: 'text-[#0F766E] dark:text-[#2DD4BF]',
  Call: 'text-[#1D4ED8] dark:text-[#60A5FA]',
  Return: 'text-[#15803D] dark:text-[#4ADE80]',
  Comment: 'text-[#64748B] dark:text-[#94A3B8]',
  Structure: 'text-[#64748B] dark:text-[#94A3B8]',
};

export const CodeViewer: React.FC<CodeViewerProps> = ({
  codeByLang,
  language,
  onLanguageChange,
  activeLines = [],
  trace = [],
  onSelectTraceStep,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [selectedLine, setSelectedLine] = React.useState<number>(1);
  const [autoPlayLines, setAutoPlayLines] = React.useState(false);
  const [showAllLines, setShowAllLines] = React.useState(false);

  const code = codeByLang[language] ?? codeByLang.python;
  const lines = React.useMemo(() => code.split('\n'), [code]);

  const skipNextActiveSyncRef = React.useRef(false);

  // Keep selected line synced when the active flow-diagram step changes
  const activeLinesKey = activeLines.join(',');
  React.useEffect(() => {
    if (skipNextActiveSyncRef.current) {
      skipNextActiveSyncRef.current = false;
      return;
    }
    if (!autoPlayLines && activeLines.length > 0 && activeLines[0] <= lines.length) {
      setSelectedLine(activeLines[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLinesKey, autoPlayLines, lines.length]);

  // Clamp selected line on language switch
  React.useEffect(() => {
    setSelectedLine((prev) => Math.min(Math.max(1, prev), lines.length));
    setAutoPlayLines(false);
  }, [language, code, lines.length]);

  // Find trace step matching a given line number
  const getMatchingTraceIndex = React.useCallback(
    (lineNum: number): number => {
      return trace.findIndex((step) => step.codeLines[language]?.includes(lineNum));
    },
    [trace, language]
  );

  // Auto-advance line-by-line walkthrough
  React.useEffect(() => {
    if (!autoPlayLines) return;
    const id = window.setTimeout(() => {
      let next = selectedLine + 1;
      while (next <= lines.length && lines[next - 1].trim() === '') next++;
      if (next > lines.length) {
        setAutoPlayLines(false);
        return;
      }
      setSelectedLine(next);
      const matchIdx = getMatchingTraceIndex(next);
      if (matchIdx !== -1) {
        skipNextActiveSyncRef.current = true;
        onSelectTraceStep?.(matchIdx);
      }
    }, 1500);
    return () => window.clearTimeout(id);
  }, [autoPlayLines, selectedLine, lines, getMatchingTraceIndex, onSelectTraceStep]);

  const handleSelectLine = (lineNum: number) => {
    setAutoPlayLines(false);
    setSelectedLine(lineNum);
    const matchIdx = getMatchingTraceIndex(lineNum);
    if (matchIdx !== -1) {
      skipNextActiveSyncRef.current = true;
      onSelectTraceStep?.(matchIdx);
    }
  };

  const handleStepLine = (delta: -1 | 1) => {
    setAutoPlayLines(false);
    let target = selectedLine + delta;
    while (target >= 1 && target <= lines.length && lines[target - 1].trim() === '') {
      target += delta;
    }
    if (target >= 1 && target <= lines.length) {
      handleSelectLine(target);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const safeSelected = Math.min(Math.max(1, selectedLine), lines.length);
  const currentExplanation = explainCodeLine(lines[safeSelected - 1] ?? '', safeSelected);
  const matchingTraceIdx = getMatchingTraceIndex(safeSelected);
  const matchingTraceStep = matchingTraceIdx !== -1 ? trace[matchingTraceIdx] : undefined;

  return (
    <div className="space-y-4">
      <div className="rounded-xl overflow-hidden border border-[#CBD5E1] dark:border-[#1F2A40] bg-white dark:bg-[#111827]">
        {/* Top language & mode bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#1E293B] bg-[#0B1220] text-[#E2E8F0]">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(Object.keys(LANG_LABELS) as CodeLanguage[]).map((lang) => {
              const active = language === lang;
              return (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E293B] text-white'
                      : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#1E293B]/50'
                  }`}
                >
                  {LANG_LABELS[lang]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowAllLines((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showAllLines
                  ? 'bg-[#0284C7] text-white'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#1E293B]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>{showAllLines ? 'Split view' : 'All lines explained'}</span>
            </button>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#CBD5E1] hover:text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Copy code"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {showAllLines ? (
          /* Full line-by-line annotated table view */
          <div className="overflow-x-auto bg-white dark:bg-[#111827]">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-[#0D1424] border-b border-[#E2E8F0] dark:border-[#1F2A40] text-[#475569] dark:text-[#CBD5E1] font-semibold">
                  <th className="py-2.5 px-3 w-12 text-right">Line</th>
                  <th className="py-2.5 px-4 w-[44%]">Code ({LANG_LABELS[language]})</th>
                  <th className="py-2.5 px-4">Plain-English Explanation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#1F2A40]">
                {lines.map((line, i) => {
                  const lineNum = i + 1;
                  const isBlank = line.trim() === '';
                  const info = explainCodeLine(line, lineNum);
                  const isHighlighted = lineNum === safeSelected || activeLines.includes(lineNum);
                  if (isBlank) return null;
                  return (
                    <tr
                      key={lineNum}
                      onClick={() => handleSelectLine(lineNum)}
                      className={`cursor-pointer transition-colors ${
                        isHighlighted
                          ? 'bg-[#E0F2FE]/60 dark:bg-[#0C2C47]/60'
                          : 'hover:bg-[#F8FAFC] dark:hover:bg-[#162033]'
                      }`}
                    >
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#64748B] dark:text-[#94A3B8] align-top">
                        {lineNum}
                      </td>
                      <td className="py-2.5 px-4 bg-[#0F172A] text-[#E2E8F0] font-mono text-xs align-top whitespace-pre overflow-x-auto">
                        {highlightLine(line)}
                      </td>
                      <td className="py-2.5 px-4 align-top space-y-0.5">
                        <div className="text-[#0F172A] dark:text-[#F1F5F9] font-medium leading-relaxed">
                          <span className={`font-mono text-[11px] font-semibold mr-2 ${CATEGORY_TEXT_COLORS[info.category] ?? 'text-[#475569] dark:text-[#94A3B8]'}`}>
                            {info.category}
                          </span>
                          {info.plain}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                          {info.why}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* Interactive split view: Clickable Code + Live Line-by-Line Explainer */
          <div className="grid lg:grid-cols-12">
            {/* Code pane */}
            <div className="lg:col-span-7 bg-[#0F172A] text-[#E2E8F0] overflow-x-auto clean-scroll py-3 text-[13px] leading-[1.7] font-mono">
              {lines.map((line, i) => {
                const lineNum = i + 1;
                const isSelected = lineNum === safeSelected;
                const isFlowSynced = activeLines.includes(lineNum);
                const isBlank = line.trim() === '';
                return (
                  <button
                    key={lineNum}
                    type="button"
                    onClick={() => !isBlank && handleSelectLine(lineNum)}
                    className={`w-full flex text-left px-4 transition-colors duration-150 ${
                      isBlank ? 'cursor-default' : 'cursor-pointer'
                    } ${
                      isSelected
                        ? 'bg-[#0284C7]/35'
                        : isFlowSynced
                        ? 'bg-[#0284C7]/15 hover:bg-[#0284C7]/25'
                        : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    <span
                      className={`w-8 shrink-0 select-none text-right pr-4 tabular-nums ${
                        isSelected
                          ? 'text-[#38BDF8] font-bold'
                          : isFlowSynced
                          ? 'text-[#7DD3FC]'
                          : 'text-[#475569]'
                      }`}
                    >
                      {lineNum}
                    </span>
                    <pre className="m-0 whitespace-pre flex-1">{highlightLine(line)}</pre>
                  </button>
                );
              })}
            </div>

            {/* Live Plain-English Line Explainer pane */}
            <div className="lg:col-span-5 p-5 bg-[#FAFCFE] dark:bg-[#0D1424] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-[#1F2A40] flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span className="font-mono font-bold text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
                      Line {safeSelected} of {lines.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${CATEGORY_TEXT_COLORS[currentExplanation.category] ?? 'text-[#475569] dark:text-[#94A3B8]'}`}>
                      {currentExplanation.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleStepLine(-1)}
                      disabled={safeSelected <= 1}
                      className="p-1.5 rounded border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] disabled:opacity-40 cursor-pointer"
                      aria-label="Previous line"
                      title="Previous line"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (safeSelected >= lines.length) setSelectedLine(1);
                        setAutoPlayLines((p) => !p);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#0284C7] dark:bg-[#38BDF8] text-white dark:text-[#090E1A] text-[11px] font-semibold hover:bg-[#0369A1] dark:hover:bg-[#7DD3FC] cursor-pointer"
                    >
                      {autoPlayLines ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      <span>{autoPlayLines ? 'Stop' : 'Walk'}</span>
                    </button>
                    <button
                      onClick={() => handleStepLine(1)}
                      disabled={safeSelected >= lines.length}
                      className="p-1.5 rounded border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] disabled:opacity-40 cursor-pointer"
                      aria-label="Next line"
                      title="Next line"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Exact line preview */}
                <div className="px-3 py-2 rounded-md bg-[#0F172A] dark:bg-[#060A14] border border-transparent dark:border-[#1F2A40] text-[#E2E8F0] font-mono text-xs overflow-x-auto whitespace-pre">
                  {highlightLine(lines[safeSelected - 1]?.trim() ?? '')}
                </div>

                {/* Plain English breakdown */}
                <div className="space-y-2.5">
                  <div>
                    <div className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8] mb-0.5">
                      What this line does
                    </div>
                    <p className="text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] leading-relaxed">
                      {currentExplanation.plain}
                    </p>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8] mb-0.5">
                      Why we need it
                    </div>
                    <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                      {currentExplanation.why}
                    </p>
                  </div>
                </div>

                {/* Live link to example trace state if this line appears in the trace */}
                {matchingTraceStep && (
                  <div className="p-3 rounded-lg bg-[#E0F2FE]/60 dark:bg-[#0C2438] border border-[#BAE6FD] dark:border-[#1E4968] space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0369A1] dark:text-[#7DD3FC]">
                      <Play className="w-3 h-3 shrink-0" />
                      <span>During the example: {matchingTraceStep.title}</span>
                    </div>
                    <p className="text-xs text-[#0C4A6E] dark:text-[#E0F2FE] leading-relaxed">
                      {matchingTraceStep.explanation}
                    </p>
                    {Object.keys(matchingTraceStep.variables).length > 0 && (
                      <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[11px] font-mono tabular-nums text-[#0C4A6E] dark:text-[#BAE6FD]">
                        {Object.entries(matchingTraceStep.variables).map(([k, v]) => (
                          <span key={k}>
                            <span className="opacity-70">{k}=</span>
                            <strong>{String(v)}</strong>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] pt-3 border-t border-[#E2E8F0] dark:border-[#1F2A40]">
                Click any line on the left (or press Walk) to inspect the code one line at a time and sync the flowchart above.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
