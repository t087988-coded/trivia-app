"use client";

import { useState } from "react";
import type { Question, QuestionSource } from "@/data/questions";
import QuestionCard from "./QuestionCard";
import FeedbackBanner from "./FeedbackBanner";
import ScoreBoard from "./ScoreBoard";
import ProgressTrail from "./ProgressTrail";
import ResultScreen from "./ResultScreen";
import { pickRound } from "@/lib/pickRound";

type TriviaGameProps = {
  /** Every question the game can draw from. */
  pool: Question[];
  /** The first round, picked on the server so it matches on first render. */
  initialRound: Question[];
  /** Whether the pool came from the live API or the saved questions. */
  source: QuestionSource;
};

export default function TriviaGame({ pool, initialRound, source }: TriviaGameProps) {
  const [questions, setQuestions] = useState(initialRound);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [results, setResults] = useState<(boolean | null)[]>(() => questions.map(() => null));
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const score = results.filter(Boolean).length;
  const question = questions[current];
  const isLast = current === total - 1;

  function handleAnswer(index: number) {
    if (selected !== null) return;
    setSelected(index);
    setResults((prev) => prev.map((r, i) => (i === current ? index === question.correctIndex : r)));
  }

  function handleNext() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
  }

  function handlePlayAgain() {
    const next = pickRound(pool);
    setQuestions(next);
    setCurrent(0);
    setSelected(null);
    setResults(next.map(() => null));
    setFinished(false);
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16">
      <header className="sticky top-0 z-10 -mx-4 mb-6 bg-sky/80 px-4 pb-4 pt-5 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold leading-none sm:text-4xl">
              Globe Trotter <span aria-hidden>🌍</span>
            </h1>
            <span className="mt-2 inline-block rounded-full border-2 border-ink bg-white px-3 py-0.5 text-xs font-bold uppercase tracking-wider">
              {finished
                ? `${pool.length} questions · ${source === "live" ? "live from Open Trivia DB" : "saved offline"}`
                : `Category: ${question.category}`}
            </span>
          </div>
          <ScoreBoard score={score} total={total} />
        </div>
        <div className="mt-4">
          <ProgressTrail results={results} current={finished ? -1 : current} />
        </div>
      </header>

      <main className="mt-10">
        {finished ? (
          <ResultScreen score={score} total={total} onPlayAgain={handlePlayAgain} />
        ) : (
          <>
            <QuestionCard
              key={question.id}
              question={question}
              number={current + 1}
              total={total}
              selectedIndex={selected}
              onAnswer={handleAnswer}
            />
            {selected !== null && (
              <FeedbackBanner
                correct={selected === question.correctIndex}
                correctAnswer={question.answers[question.correctIndex]}
                fact={question.fact}
                isLast={isLast}
                onNext={handleNext}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
