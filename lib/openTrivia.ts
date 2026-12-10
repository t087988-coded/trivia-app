import "server-only";
import type { Question, QuestionSource } from "@/data/questions";
import { geographyQuestions } from "@/data/questions";
import { openTriviaQuestions } from "@/data/openTriviaQuestions";

type ApiResult = {
  category: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

type ApiResponse = {
  response_code: number;
  results: ApiResult[];
};

const emojiRules: [RegExp, string][] = [
  [/geography/i, "🌍"], [/video games/i, "🎮"], [/film/i, "🎬"], [/television/i, "📺"],
  [/music|musicals/i, "🎵"], [/books/i, "📚"], [/anime|manga|cartoon|comics/i, "🦸"],
  [/board games/i, "🎲"], [/mathematics/i, "🔢"], [/computers|gadgets/i, "💻"],
  [/science|nature/i, "🔬"], [/history/i, "🏛️"], [/sports/i, "⚽"], [/vehicles/i, "🚗"],
  [/animals/i, "🐾"], [/mythology/i, "⚡"], [/politics/i, "🗳️"], [/art/i, "🎨"],
  [/celebrities/i, "⭐"],
];

const geographyEmojis = ["🌍", "🗺️", "🧭", "🏔️", "🏝️", "🌋", "🏜️", "🌊", "🗽", "🏙️"];

function emojiFor(category: string, index: number) {
  if (/geography/i.test(category)) return geographyEmojis[index % geographyEmojis.length];
  return emojiRules.find(([re]) => re.test(category))?.[1] ?? "🧠";
}

function toQuestion(result: ApiResult, id: number): Question | null {
  const correct = decodeURIComponent(result.correct_answer);
  const wrong = result.incorrect_answers.map(decodeURIComponent);
  if (wrong.length !== 3) return null;

  const correctIndex = Math.floor(Math.random() * 4);
  const answers = [...wrong];
  answers.splice(correctIndex, 0, correct);

  const category = decodeURIComponent(result.category);
  const difficulty = decodeURIComponent(result.difficulty);

  return {
    id,
    emoji: emojiFor(category, id),
    category,
    difficulty: difficulty === "easy" || difficulty === "medium" || difficulty === "hard" ? difficulty : undefined,
    prompt: decodeURIComponent(result.question).trim(),
    answers: answers as Question["answers"],
    correctIndex,
  };
}

/** Lowercase letters only, ignoring "city", so near-identical prompts match. */
function normalize(prompt: string) {
  return prompt.toLowerCase().replace(/\bcity\b/g, "").replace(/[^a-z]/g, "");
}

const handWrittenPrompts = new Set(geographyQuestions.map((q) => normalize(q.prompt)));

/** Questions saved in the repo, used when the live API can't be reached. */
export const savedQuestions: Question[] = [...geographyQuestions, ...openTriviaQuestions];

/**
 * Loads questions from the Open Trivia DB URL in TRIVIA_API_URL.
 * Falls back to the saved questions if the URL is missing, the request fails,
 * or the API returns no results (it allows one request every 5 seconds).
 */
export async function loadQuestions(): Promise<{ questions: Question[]; source: QuestionSource }> {
  const apiUrl = process.env.TRIVIA_API_URL;
  if (!apiUrl) return { questions: savedQuestions, source: "saved" };

  try {
    const url = new URL(apiUrl);
    // Ask for URL-encoded text so it decodes cleanly instead of as HTML entities.
    url.searchParams.set("encode", "url3986");

    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = (await res.json()) as ApiResponse;
    if (data.response_code !== 0) throw new Error(`Open Trivia DB response_code ${data.response_code}`);

    const live = data.results
      .map((r, i) => toQuestion(r, 1000 + i))
      .filter((q): q is Question => q !== null)
      // Skip API questions that repeat one of the hand-written ones.
      .filter((q) => !handWrittenPrompts.has(normalize(q.prompt)));
    if (live.length < 5) throw new Error("Not enough questions returned");

    return { questions: [...geographyQuestions, ...live], source: "live" };
  } catch (error) {
    console.warn("Using saved questions:", error instanceof Error ? error.message : error);
    return { questions: savedQuestions, source: "saved" };
  }
}
