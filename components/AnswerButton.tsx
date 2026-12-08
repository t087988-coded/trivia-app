export type AnswerState = "idle" | "correct" | "wrong" | "dimmed";

type AnswerButtonProps = {
  letter: string;
  text: string;
  state: AnswerState;
  disabled: boolean;
  colorIndex: number;
  onClick: () => void;
};

const idleColors = [
  "bg-sky-200 hover:bg-sky-300",
  "bg-amber-200 hover:bg-amber-300",
  "bg-pink-200 hover:bg-pink-300",
  "bg-lime-200 hover:bg-lime-300",
];

const stateStyles: Record<Exclude<AnswerState, "idle">, string> = {
  correct: "bg-emerald-400 text-ink animate-pop",
  wrong: "bg-rose-400 text-ink animate-shake",
  dimmed: "bg-white/60 text-ink/50",
};

const badges: Record<AnswerState, string | null> = {
  idle: null,
  correct: "✓",
  wrong: "✗",
  dimmed: null,
};

export default function AnswerButton({
  letter,
  text,
  state,
  disabled,
  colorIndex,
  onClick,
}: AnswerButtonProps) {
  const colors =
    state === "idle" ? idleColors[colorIndex % idleColors.length] : stateStyles[state];
  const badge = badges[state];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={
        state === "correct"
          ? `${text}, correct answer`
          : state === "wrong"
            ? `${text}, your answer, wrong`
            : text
      }
      className={`group flex w-full items-center gap-3 rounded-2xl border-[3px] border-ink px-4 py-3 text-left text-lg font-bold shadow-chunky transition-transform duration-150 ${colors} ${
        disabled
          ? "cursor-default"
          : "cursor-pointer hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
      } focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ink`}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white font-display text-base">
        {badge ?? letter}
      </span>
      <span className="flex-1">{text}</span>
    </button>
  );
}
