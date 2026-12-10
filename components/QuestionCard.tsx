import type { Question } from "@/data/questions";
import AnswerButton, { type AnswerState } from "./AnswerButton";

type QuestionCardProps = {
  question: Question;
  number: number;
  total: number;
  selectedIndex: number | null;
  onAnswer: (index: number) => void;
};

const letters = ["A", "B", "C", "D"];

const difficultyColors = {
  easy: "bg-lime-200",
  medium: "bg-amber-200",
  hard: "bg-rose-200",
};

function stateFor(index: number, question: Question, selected: number | null): AnswerState {
  if (selected === null) return "idle";
  if (index === question.correctIndex) return "correct";
  if (index === selected) return "wrong";
  return "dimmed";
}

export default function QuestionCard({
  question,
  number,
  total,
  selectedIndex,
  onAnswer,
}: QuestionCardProps) {
  const answered = selectedIndex !== null;

  return (
    <section
      aria-labelledby={`q-${question.id}`}
      className="animate-slide-in relative rounded-3xl border-[3px] border-ink bg-paper p-6 shadow-chunky-lg sm:p-8"
    >
      <div
        aria-hidden
        className="absolute -top-7 right-6 flex size-14 rotate-6 items-center justify-center rounded-2xl border-[3px] border-ink bg-white text-3xl shadow-chunky"
      >
        {question.emoji}
      </div>

      <div className="flex flex-wrap items-center gap-2 pr-14">
        <p className="font-display text-sm font-semibold uppercase tracking-widest text-ink/60">
          Stop {number} of {total}
        </p>
        {question.difficulty && (
          <span
            className={`rounded-full border-2 border-ink px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${difficultyColors[question.difficulty]}`}
          >
            {question.difficulty}
          </span>
        )}
      </div>
      <h2 id={`q-${question.id}`} className="mt-2 pr-14 font-display text-2xl font-bold leading-tight sm:text-3xl">
        {question.prompt}
      </h2>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {question.answers.map((answer, i) => (
          <AnswerButton
            key={i}
            letter={letters[i]}
            text={answer}
            colorIndex={i}
            state={stateFor(i, question, selectedIndex)}
            disabled={answered}
            onClick={() => onAnswer(i)}
          />
        ))}
      </div>
    </section>
  );
}
