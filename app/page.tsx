import { Suspense } from "react";
import { connection } from "next/server";
import TriviaGame from "@/components/TriviaGame";
import { loadQuestions } from "@/lib/openTrivia";
import { pickRound } from "@/lib/pickRound";

async function RandomGame() {
  // Load fresh questions and pick a random round on every visit.
  await connection();
  const { questions, source } = await loadQuestions();
  return <TriviaGame pool={questions} initialRound={pickRound(questions)} source={source} />;
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <p className="mt-24 text-center font-display text-2xl font-bold">
          Packing your bags… <span aria-hidden>🧳</span>
        </p>
      }
    >
      <RandomGame />
    </Suspense>
  );
}
