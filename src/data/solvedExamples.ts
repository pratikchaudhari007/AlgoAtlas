import { SolvedExample } from '../types/dsa';
import { SOLVED_EXAMPLES_PART1 } from './solvedExamplesPart1';
import { SOLVED_EXAMPLES_PART2 } from './solvedExamplesPart2';

export const ALL_SOLVED_EXAMPLES: Record<string, SolvedExample> = {
  ...SOLVED_EXAMPLES_PART1,
  ...SOLVED_EXAMPLES_PART2,
};

export function getSolvedExample(topicId: string): SolvedExample | undefined {
  return ALL_SOLVED_EXAMPLES[topicId];
}
