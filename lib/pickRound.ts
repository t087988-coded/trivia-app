import type { Question } from "@/data/questions";

export const ROUND_SIZE = 5;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Spots (0–3) for the right answer, one per question. Every spot is used once
 * before any repeats, and two questions in a row never share a spot.
 */
function answerSpots(count: number): number[] {
  const spots: number[] = [];
  while (spots.length < count) {
    const block = shuffle([0, 1, 2, 3]);
    if (spots.length > 0 && block[0] === spots[spots.length - 1]) {
      block.push(block.shift()!);
    }
    spots.push(...block);
  }
  return spots.slice(0, count);
}

/** Moves the right answer to `spot` and shuffles the wrong ones around it. */
function placeCorrectAnswer(question: Question, spot: number): Question {
  const correct = question.answers[question.correctIndex];
  const answers = shuffle(question.answers.filter((_, i) => i !== question.correctIndex));
  answers.splice(spot, 0, correct);
  return { ...question, answers: answers as Question["answers"], correctIndex: spot };
}

/**
 * Returns `size` random questions from the pool, in random order, with the
 * right answer in a different spot on each question.
 */
export function pickRound(pool: Question[], size = ROUND_SIZE): Question[] {
  const round = shuffle(pool).slice(0, size);
  const spots = answerSpots(round.length);
  return round.map((question, i) => placeCorrectAnswer(question, spots[i]));
}
