import { CategoryId, DSATopic } from '../../types/dsa';
import { FOUNDATIONS_TOPICS } from './foundations';
import { LINEAR_TOPICS } from './linear';
import { HASHING_PATTERNS_TOPICS } from './hashingPatterns';
import { TREES_HEAPS_TOPICS } from './treesHeaps';
import { GRAPHS_TOPICS } from './graphs';
import { SEARCH_SORT_TOPICS } from './searchSort';
import { PARADIGMS_TOPICS } from './paradigms';
import { ADVANCED_TOPICS } from './advanced';

export const ALL_TOPICS: DSATopic[] = [
  ...FOUNDATIONS_TOPICS,
  ...LINEAR_TOPICS,
  ...HASHING_PATTERNS_TOPICS,
  ...TREES_HEAPS_TOPICS,
  ...GRAPHS_TOPICS,
  ...SEARCH_SORT_TOPICS,
  ...PARADIGMS_TOPICS,
  ...ADVANCED_TOPICS,
];

export function getTopicById(id: string): DSATopic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}

export function getTopicsByCategory(categoryId: CategoryId): DSATopic[] {
  return ALL_TOPICS.filter((t) => t.category === categoryId);
}

export function getAdjacentTopics(id: string): { prev?: DSATopic; next?: DSATopic } {
  const idx = ALL_TOPICS.findIndex((t) => t.id === id);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? ALL_TOPICS[idx - 1] : undefined,
    next: idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : undefined,
  };
}
