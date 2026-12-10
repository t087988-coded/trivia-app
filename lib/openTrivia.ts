import "server-only";
import type { Question } from "@/data/questions";
import { geographyQuestions } from "@/data/questions";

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

/** What the questions API route sends back to the browser. */
export type LiveQuestionsResult =
  | { status: "ok"; questions: Question[] }
  | { status: "rate-limited" }
  | { status: "error"; message: string };

const geographyEmojis = ["🌍", "🗺️", "🧭", "🏔️", "🏝️", "🌋", "🏜️", "🌊", "🗽", "🏙️"];

/** Open Trivia DB response codes: https://opentdb.com/api_config.php */
const NO_RESULTS = 1;
const RATE_LIMITED = 5;

function toQuestion(result: ApiResult, id: number): Question | null {
  const wrong = result.incorrect_answers.map(decodeURIComponent);
  if (wrong.length !== 3) return null;
  const difficulty = decodeURIComponent(result.difficulty);

  return {
    id,
    emoji: geographyEmojis[id % geographyEmojis.length],
    category: decodeURIComponent(result.category),
    difficulty: difficulty === "easy" || difficulty === "medium" || difficulty === "hard" ? difficulty : undefined,
    prompt: decodeURIComponent(result.question).trim(),
    // The right answer goes first here; pickRound moves it to a different spot per question.
    answers: [decodeURIComponent(result.correct_answer), ...wrong] as Question["answers"],
    correctIndex: 0,
  };
}

/** Lowercase letters only, ignoring "city", so near-identical prompts match. */
function normalize(prompt: string) {
  return prompt.toLowerCase().replace(/\bcity\b/g, "").replace(/[^a-z]/g, "");
}

const handWrittenPrompts = new Set(geographyQuestions.map((q) => normalize(q.prompt)));

/**
 * Open Trivia DB allows one request every 5 seconds. Requests that arrive
 * together share one call, and a good answer is reused for a few seconds, so
 * a quick refresh (or React running effects twice in development) doesn't
 * trip the limit.
 */
const REUSE_MS = 6000;
let inFlight: Promise<LiveQuestionsResult> | null = null;
let lastGood: { at: number; result: LiveQuestionsResult } | null = null;

export function fetchLiveQuestions(): Promise<LiveQuestionsResult> {
  if (lastGood && Date.now() - lastGood.at < REUSE_MS) return Promise.resolve(lastGood.result);
  if (!inFlight) {
    inFlight = requestQuestions()
      .then((result) => {
        if (result.status === "ok") lastGood = { at: Date.now(), result };
        return result;
      })
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
}

/** Loads questions from the Open Trivia DB URL in TRIVIA_API_URL. */
async function requestQuestions(): Promise<LiveQuestionsResult> {
  const apiUrl = process.env.TRIVIA_API_URL;
  if (!apiUrl) return { status: "error", message: "TRIVIA_API_URL is not set in .env.local" };

  try {
    const url = new URL(apiUrl);
    // Ask for URL-encoded text so it decodes to normal text instead of HTML entities like &quot;.
    url.searchParams.set("encode", "url3986");

    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (res.status === 429) return { status: "rate-limited" };
    if (!res.ok) return { status: "error", message: `Open Trivia DB answered HTTP ${res.status}` };

    const data = (await res.json()) as ApiResponse;
    if (data.response_code === RATE_LIMITED) return { status: "rate-limited" };
    if (data.response_code === NO_RESULTS) return { status: "ok", questions: [] };
    if (data.response_code !== 0) {
      return { status: "error", message: `Open Trivia DB response_code ${data.response_code}` };
    }

    const questions = data.results
      .map((r, i) => toQuestion(r, 1000 + i))
      .filter((q): q is Question => q !== null)
      // Skip API questions that repeat one of the hand-written ones.
      .filter((q) => !handWrittenPrompts.has(normalize(q.prompt)));

    return { status: "ok", questions };
  } catch (error) {
    return { status: "error", message: error instanceof Error ? error.message : String(error) };
  }
}
