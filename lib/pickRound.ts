import type { Question } from "@/data/questions";

export const ROUND_SIZE = 5;

/** Returns `size` random questions from the pool, in random order. */
export function pickRound(pool: Question[], size = ROUND_SIZE): Question[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, size);
}
