import type { QuizSessionResult } from '../types';

export const XP_PER_CORRECT_ANSWER = 10;
export const XP_COMPLETION_BONUS = 50;

/** Stessa formula del quiz singolo, riusata per le sfide 1vs1 online. */
export function computeXp(correctCount: number, bestStreak: number): number {
  let xp = correctCount * XP_PER_CORRECT_ANSWER + XP_COMPLETION_BONUS;
  if (bestStreak >= 10) xp += 80;
  else if (bestStreak >= 5) xp += 30;
  return xp;
}

export function computeSessionXp(result: QuizSessionResult): number {
  return computeXp(result.correctCount, result.bestStreak);
}
