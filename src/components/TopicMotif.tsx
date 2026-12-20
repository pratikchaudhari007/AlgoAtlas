import React from 'react';
import { CategoryId } from '../types/dsa';

export const CATEGORY_ACCENTS: Record<
  CategoryId,
  { color: string; darkColor: string; softBg: string; softDarkBg: string; label: string }
> = {
  foundations: {
    color: '#0284C7',
    darkColor: '#38BDF8',
    softBg: '#E0F2FE',
    softDarkBg: 'rgba(56,189,248,0.14)',
    label: 'Foundations',
  },
  linear: {
    color: '#0D9488',
    darkColor: '#2DD4BF',
    softBg: '#CCFBF1',
    softDarkBg: 'rgba(45,212,191,0.14)',
    label: 'Linear',
  },
  'hashing-patterns': {
    color: '#D97706',
    darkColor: '#FBBF24',
    softBg: '#FEF3C7',
    softDarkBg: 'rgba(251,191,36,0.14)',
    label: 'Patterns',
  },
  'trees-heaps': {
    color: '#059669',
    darkColor: '#34D399',
    softBg: '#D1FAE5',
    softDarkBg: 'rgba(52,211,153,0.14)',
    label: 'Trees',
  },
  graphs: {
    color: '#4F46E5',
    darkColor: '#818CF8',
    softBg: '#E0E7FF',
    softDarkBg: 'rgba(129,140,248,0.16)',
    label: 'Graphs',
  },
  'search-sort': {
    color: '#E11D48',
    darkColor: '#FB7185',
    softBg: '#FFE4E6',
    softDarkBg: 'rgba(251,113,133,0.14)',
    label: 'Search & Sort',
  },
  paradigms: {
    color: '#7C3AED',
    darkColor: '#A78BFA',
    softBg: '#EDE9FE',
    softDarkBg: 'rgba(167,139,250,0.16)',
    label: 'Paradigms',
  },
  advanced: {
    color: '#0F766E',
    darkColor: '#5EEAD4',
    softBg: '#CCFBF1',
    softDarkBg: 'rgba(94,234,212,0.14)',
    label: 'Advanced',
  },
};

interface TopicMotifProps {
  topicId: string;
  category: CategoryId;
}

/** Crisp miniature geometric preview reflecting each topic's real structure */
export const TopicMotif: React.FC<TopicMotifProps> = ({ topicId, category }) => {
  const stroke = CATEGORY_ACCENTS[category]?.color ?? '#0284C7';

  if (category === 'trees-heaps' || topicId === 'backtracking') {
    return (
      <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
        <line x1="32" y1="7" x2="17" y2="20" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.45" />
        <line x1="32" y1="7" x2="47" y2="20" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.45" />
        <line x1="17" y1="20" x2="9" y2="30" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.35" />
        <line x1="17" y1="20" x2="25" y2="30" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.35" />
        <line x1="47" y1="20" x2="55" y2="30" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.35" />
        <circle cx="32" cy="7" r="4" fill={stroke} />
        <circle cx="17" cy="20" r="3.4" fill="none" stroke={stroke} strokeWidth="1.8" />
        <circle cx="47" cy="20" r="3.4" fill={stroke} fillOpacity="0.25" stroke={stroke} strokeWidth="1.8" />
        <circle cx="9" cy="30" r="2.6" fill={stroke} fillOpacity="0.4" />
        <circle cx="25" cy="30" r="2.6" fill={stroke} fillOpacity="0.4" />
        <circle cx="55" cy="30" r="2.6" fill={stroke} fillOpacity="0.85" />
      </svg>
    );
  }

  if (category === 'graphs' || topicId === 'a-star') {
    return (
      <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
        <line x1="10" y1="18" x2="26" y2="8" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.5" />
        <line x1="10" y1="18" x2="26" y2="28" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.5" />
        <line x1="26" y1="8" x2="46" y2="12" stroke={stroke} strokeWidth="1.8" />
        <line x1="26" y1="28" x2="46" y2="12" stroke={stroke} strokeWidth="1.3" strokeOpacity="0.35" strokeDasharray="3 2" />
        <line x1="46" y1="12" x2="56" y2="26" stroke={stroke} strokeWidth="1.8" />
        <circle cx="10" cy="18" r="3.5" fill={stroke} />
        <circle cx="26" cy="8" r="3.2" fill={stroke} fillOpacity="0.3" stroke={stroke} strokeWidth="1.7" />
        <circle cx="26" cy="28" r="3.2" fill="none" stroke={stroke} strokeWidth="1.7" />
        <circle cx="46" cy="12" r="3.2" fill={stroke} fillOpacity="0.3" stroke={stroke} strokeWidth="1.7" />
        <circle cx="56" cy="26" r="3.5" fill={stroke} />
      </svg>
    );
  }

  if (topicId === 'stacks' || topicId === 'monotonic-stack' || topicId === 'recursion-call-stack') {
    return (
      <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
        <path d="M19 6 V31 H45 V6" fill="none" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.4" />
        <rect x="22" y="23" width="20" height="5" rx="1.5" fill={stroke} fillOpacity="0.28" />
        <rect x="22" y="16" width="20" height="5" rx="1.5" fill={stroke} fillOpacity="0.52" />
        <rect x="22" y="9" width="20" height="5" rx="1.5" fill={stroke} />
      </svg>
    );
  }

  if (topicId === 'linked-lists' || topicId === 'lru-cache' || topicId === 'queues-deques') {
    return (
      <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
        <rect x="4" y="13" width="12" height="10" rx="2.5" fill={stroke} fillOpacity="0.2" stroke={stroke} strokeWidth="1.5" />
        <line x1="16" y1="18" x2="24" y2="18" stroke={stroke} strokeWidth="1.6" />
        <rect x="24" y="13" width="12" height="10" rx="2.5" fill={stroke} fillOpacity="0.5" stroke={stroke} strokeWidth="1.5" />
        <line x1="36" y1="18" x2="44" y2="18" stroke={stroke} strokeWidth="1.6" />
        <rect x="44" y="13" width="12" height="10" rx="2.5" fill={stroke} />
        <path d="M56 18 h4" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.4" />
      </svg>
    );
  }

  if (topicId === 'dynamic-programming' || topicId === 'prefix-sum' || category === 'hashing-patterns') {
    return (
      <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
        {[0, 1, 2, 3].map((c) =>
          [0, 1].map((r) => {
            const hi = (r === 0 && c === 1) || (r === 1 && c === 2) || (r === 1 && c === 3);
            return (
              <rect
                key={`${r}-${c}`}
                x={8 + c * 12}
                y={8 + r * 11}
                width="9.5"
                height="8.5"
                rx="1.8"
                fill={stroke}
                fillOpacity={hi ? (r === 1 && c === 3 ? 0.95 : 0.45) : 0.14}
              />
            );
          })
        )}
      </svg>
    );
  }

  if (topicId === 'bit-manipulation') {
    return (
      <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
        {[1, 0, 1, 1, 0].map((bit, i) => (
          <g key={i}>
            <rect
              x={5 + i * 11}
              y="11"
              width="9"
              height="14"
              rx="2"
              fill={bit ? stroke : 'none'}
              fillOpacity={bit ? 0.85 : 1}
              stroke={stroke}
              strokeWidth="1.3"
              strokeOpacity={bit ? 1 : 0.35}
            />
          </g>
        ))}
      </svg>
    );
  }

  if (category === 'foundations') {
    return (
      <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
        <path d="M6 30 H58" stroke={stroke} strokeOpacity="0.28" strokeWidth="1.3" />
        <path d="M6 30 Q 22 28, 36 18 T 56 6" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M6 27 Q 28 24, 56 20" fill="none" stroke={stroke} strokeOpacity="0.38" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    );
  }

  // Default: crisp sorting/array bars
  return (
    <svg viewBox="0 0 64 36" className="w-16 h-9 shrink-0 opacity-85" aria-hidden="true">
      {[12, 22, 16, 28, 20, 30].map((h, i) => (
        <rect
          key={i}
          x={6 + i * 9}
          y={32 - h}
          width="6"
          height={h}
          rx="1.5"
          fill={stroke}
          fillOpacity={i === 3 ? 1 : 0.25 + i * 0.1}
        />
      ))}
    </svg>
  );
};
