"use client";

import { useEffect, useState } from "react";
import { geographyQuestions, type Question, type QuestionSource } from "@/data/questions";
import { openTriviaQuestions } from "@/data/openTriviaQuestions";
import { pickRound } from "@/lib/pickRound";
import StatusCard from "./StatusCard";
import TriviaGame from "./TriviaGame";

type LoadState =
  | { phase: "loading" }
  | { phase: "waiting"; secondsLeft: number }
  | { phase: "error" }
  | { phase: "empty" }
  | { phase: "ready"; pool: Question[]; round: Question[]; source: QuestionSource };

/** Open Trivia DB allows one request every 5 seconds. */
const RETRY_WAIT_SECONDS = 5;
const MAX_AUTO_RETRIES = 3;

const savedPool = [...geographyQuestions, ...openTriviaQuestions];

const buttonBase =
  "cursor-pointer rounded-2xl border-[3px] border-ink px-6 py-3 font-display text-lg font-bold shadow-chunky transition-transform hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ink";

class RateLimitedError extends Error {}

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

async function requestQuestions(signal: AbortSignal): Promise<Question[]> {
  const res = await fetch("/api/questions", { signal });
  if (res.status === 429) throw new RateLimitedError();
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as { questions: Question[] };
  return data.questions;
}

/** Page title and spacing for the faces shown before the game starts. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-5">
      <h1 className="font-display text-3xl font-bold leading-none sm:text-4xl">
        Globe Trotter <span aria-hidden>🌍</span>
      </h1>
      {children}
    </div>
  );
}

/** Fetches live questions from /api/questions, then starts the game. */
export default function QuestionLoader() {
  const [state, setState] = useState<LoadState>({ phase: "loading" });
  // Bumping this runs the loading effect again (the Try again button).
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      for (let retry = 0; ; retry++) {
        try {
          const live = await requestQuestions(signal);
          if (live.length === 0) {
            setState({ phase: "empty" });
            return;
          }
          const pool = [...geographyQuestions, ...live];
          setState({ phase: "ready", pool, round: pickRound(pool), source: "live" });
          return;
        } catch (error) {
          if (signal.aborted) return;
          if (!(error instanceof RateLimitedError) || retry >= MAX_AUTO_RETRIES) {
            setState({ phase: "error" });
            return;
          }
        }

        // Too many requests: count down, then try again by ourselves.
        try {
          for (let s = RETRY_WAIT_SECONDS; s > 0; s--) {
            setState({ phase: "waiting", secondsLeft: s });
            await wait(1000, signal);
          }
        } catch {
          return; // Unmounted while waiting.
        }
        setState({ phase: "loading" });
      }
    }

    load();
    return () => controller.abort();
  }, [attempt]);

  function tryAgain() {
    setState({ phase: "loading" });
    setAttempt((a) => a + 1);
  }

  function playSaved() {
    setState({ phase: "ready", pool: savedPool, round: pickRound(savedPool), source: "saved" });
  }

  if (state.phase === "loading") {
    return (
      <Shell>
        <StatusCard emoji="🌍" title="Packing your bags…" spinning>
          Fetching fresh geography questions.
        </StatusCard>
      </Shell>
    );
  }

  if (state.phase === "waiting") {
    return (
      <Shell>
        <StatusCard emoji="⏳" title="Busy skies!" spinning>
          The question server says there are too many requests right now. Trying again in{" "}
          <span className="font-bold tabular-nums">{state.secondsLeft}</span>…
        </StatusCard>
      </Shell>
    );
  }

  if (state.phase === "error") {
    return (
      <Shell>
        <StatusCard
          emoji="🧭"
          title="We hit some turbulence"
          role="alert"
          actions={
            <>
              <button type="button" onClick={tryAgain} autoFocus className={`${buttonBase} bg-sun`}>
                Try again 🔁
              </button>
              <button type="button" onClick={playSaved} className={`${buttonBase} bg-white`}>
                Play saved questions
              </button>
            </>
          }
        >
          We couldn&apos;t get the questions. Check your internet connection, then try again.
        </StatusCard>
      </Shell>
    );
  }

  if (state.phase === "empty") {
    return (
      <Shell>
        <StatusCard
          emoji="🏜️"
          title="No questions came back"
          actions={
            <>
              <button type="button" onClick={tryAgain} autoFocus className={`${buttonBase} bg-sun`}>
                Try again 🔁
              </button>
              <button type="button" onClick={playSaved} className={`${buttonBase} bg-white`}>
                Play saved questions
              </button>
            </>
          }
        >
          The question server answered, but it had no questions for us this time. Try again, or play
          the saved questions instead.
        </StatusCard>
      </Shell>
    );
  }

  return <TriviaGame pool={state.pool} initialRound={state.round} source={state.source} />;
}
