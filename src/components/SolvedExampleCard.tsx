import React from 'react';
import { CheckCircle2, Eye, EyeOff, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { SolvedExample } from '../types/dsa';

interface SolvedExampleCardProps {
  example: SolvedExample;
  topicTitle: string;
}

export const SolvedExampleCard: React.FC<SolvedExampleCardProps> = ({
  example,
  topicTitle,
}) => {
  const [showHint, setShowHint] = React.useState(false);
  const [showWalkthrough, setShowWalkthrough] = React.useState(true);
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);

  React.useEffect(() => {
    setShowHint(false);
    setShowWalkthrough(true);
    setSelectedOption(null);
  }, [example.topicId]);

  const isCorrect =
    selectedOption !== null && selectedOption === example.quickCheck.correctIndex;

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1F2A40] bg-white dark:bg-[#111827] overflow-hidden">
      {/* Header */}
      <div className="px-5 sm:px-6 py-5 border-b border-[#E2E8F0] dark:border-[#1F2A40] bg-[#FAFCFE] dark:bg-[#0D1424] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-medium text-[#0369A1] dark:text-[#38BDF8]">
            Practice Problem Solved with {topicTitle}
          </div>
          <h2 className="text-xl font-semibold text-[#0F172A] dark:text-white">
            {example.problemTitle}
          </h2>
        </div>

        <button
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#CBD5E1] dark:border-[#26324A] bg-white dark:bg-[#111827] text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] transition-colors self-start whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Lightbulb className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" />
          <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Everyday story */}
        <p className="text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
          {example.story}
        </p>

        {/* Input / Output summary */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#0D1424] border border-[#E2E8F0] dark:border-[#1F2A40]">
            <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] mb-1">
              Example Input
            </div>
            <div className="font-mono text-xs sm:text-[13px] text-[#0F172A] dark:text-[#F1F5F9] break-words">
              {example.input}
            </div>
          </div>
          <div className="p-4 rounded-lg bg-[#F0FDF4] dark:bg-[#06291F] border border-[#BBF7D0] dark:border-[#115E41]">
            <div className="text-xs font-medium text-[#166534] dark:text-[#6EE7B7] mb-1">
              Expected Output
            </div>
            <div className="font-mono text-xs sm:text-[13px] font-semibold text-[#14532D] dark:text-[#D1FAE5] break-words">
              {example.expectedOutput}
            </div>
          </div>
        </div>

        {/* Collapsible hint */}
        {showHint && (
          <div className="p-4 rounded-lg bg-[#FFFBEB] dark:bg-[#2E1A04] border border-[#FDE68A] dark:border-[#78350F] text-sm text-[#78350F] dark:text-[#FEF3C7] leading-relaxed flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Hint: </span>
              {example.hint}
            </div>
          </div>
        )}

        {/* Why this topic */}
        <div className="pt-2 border-t border-[#F1F5F9] dark:border-[#1F2A40]">
          <div className="text-xs font-semibold text-[#0F172A] dark:text-white mb-1">
            Why {topicTitle} makes this simple
          </div>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            {example.whyThisTopic}
          </p>
        </div>

        {/* Step-by-step dry run table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">
              Step-by-Step Dry Run
            </h3>
            <button
              onClick={() => setShowWalkthrough((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0284C7] dark:text-[#38BDF8] hover:underline cursor-pointer"
            >
              {showWalkthrough ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hide steps</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Show steps</span>
                </>
              )}
            </button>
          </div>

          {showWalkthrough && (
            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1F2A40] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                <thead>
                  <tr className="bg-[#F8FAFC] dark:bg-[#0D1424] border-b border-[#E2E8F0] dark:border-[#1F2A40] text-[#475569] dark:text-[#CBD5E1] font-semibold">
                    <th className="py-2.5 px-3.5 w-20">Step</th>
                    <th className="py-2.5 px-3.5">Current State</th>
                    <th className="py-2.5 px-3.5">What Happens (in plain words)</th>
                    <th className="py-2.5 px-3.5">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#1F2A40]">
                  {example.steps.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FAFCFE] dark:hover:bg-[#162033]">
                      <td className="py-2.5 px-3.5 font-mono font-semibold text-[#0369A1] dark:text-[#38BDF8] tabular-nums whitespace-nowrap">
                        {row.step}
                      </td>
                      <td className="py-2.5 px-3.5 font-mono text-[#334155] dark:text-[#CBD5E1]">
                        {row.state}
                      </td>
                      <td className="py-2.5 px-3.5 text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                        {row.action}
                      </td>
                      <td className="py-2.5 px-3.5 font-mono font-medium text-[#0F172A] dark:text-white">
                        {row.result}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Interactive quick self-check */}
        <div className="pt-5 border-t border-[#E2E8F0] dark:border-[#1F2A40] space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] dark:text-white">
            <HelpCircle className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
            <span>Quick Check: {example.quickCheck.question}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5">
            {example.quickCheck.options.map((opt, idx) => {
              const chosen = selectedOption === idx;
              const correct = idx === example.quickCheck.correctIndex;
              let style =
                'bg-white dark:bg-[#0D1424] border-[#CBD5E1] dark:border-[#26324A] text-[#334155] dark:text-[#CBD5E1] hover:border-[#0284C7] dark:hover:border-[#38BDF8] hover:bg-[#F8FAFC] dark:hover:bg-[#162033]';
              if (selectedOption !== null) {
                if (correct) {
                  style =
                    'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#16A34A] dark:border-[#34D399] text-[#14532D] dark:text-[#D1FAE5] font-semibold';
                } else if (chosen && !correct) {
                  style =
                    'bg-[#FFE4E6] dark:bg-[#4C0519] border-[#E11D48] dark:border-[#FB7185] text-[#881337] dark:text-[#FFE4E6]';
                } else {
                  style =
                    'bg-[#F8FAFC] dark:bg-[#0D1424]/60 border-[#E2E8F0] dark:border-[#1F2A40] text-[#94A3B8] dark:text-[#64748B]';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedOption(idx)}
                  className={`px-3.5 py-2.5 rounded-lg border text-left text-xs sm:text-[13px] transition-colors flex items-center justify-between gap-2 cursor-pointer ${style}`}
                >
                  <span>{opt}</span>
                  {selectedOption !== null && correct && (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#34D399] shrink-0" />
                  )}
                  {selectedOption !== null && chosen && !correct && (
                    <XCircle className="w-4 h-4 text-[#E11D48] dark:text-[#FB7185] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div
              className={`p-3.5 rounded-lg border text-xs sm:text-[13px] leading-relaxed ${
                isCorrect
                  ? 'bg-[#F0FDF4] dark:bg-[#06291F] border-[#BBF7D0] dark:border-[#115E41] text-[#14532D] dark:text-[#D1FAE5]'
                  : 'bg-[#FFF1F2] dark:bg-[#3B0A18] border-[#FECDD3] dark:border-[#9F1239] text-[#881337] dark:text-[#FFE4E6]'
              }`}
            >
              <span className="font-semibold">
                {isCorrect ? 'Spot on! ' : 'Not quite — '}
              </span>
              {example.quickCheck.explanation}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
