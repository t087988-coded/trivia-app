"use client";

import { useEffect, useState } from "react";
import { geographyQuestions, type Question } from "@/data/questions";
import { pickRound } from "@/lib/pickRound";
import StatusCard from "./StatusCard";
import TriviaGame from "./TriviaGame";

type LoadState =
  | { phase: "loading" }
  | { phase: "ready"; pool: Question[]; round: Question[] }
  | { phase: "failed" };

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

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch("/api/questions", { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { questions: Question[] };
        const pool = [...geographyQuestions, ...data.questions];
        setState({ phase: "ready", pool, round: pickRound(pool) });
      } catch {
        if (!controller.signal.aborted) setState({ phase: "failed" });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (state.phase === "loading") {
    return (
      <Shell>
        <StatusCard emoji="🌍" title="Packing your bags…" spinning>
          Fetching fresh geography questions.
        </StatusCard>
      </Shell>
    );
  }

  if (state.phase === "failed") {
    return (
      <Shell>
        <StatusCard emoji="🧭" title="Couldn't load questions" role="alert" />
      </Shell>
    );
  }

  return <TriviaGame pool={state.pool} initialRound={state.round} source="live" />;
}
