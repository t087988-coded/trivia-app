type FeedbackBannerProps = {
  correct: boolean;
  correctAnswer: string;
  fact?: string;
  isLast: boolean;
  onNext: () => void;
};

const cheers = ["Nailed it!", "Bullseye!", "You know your map!", "Spot on!"];
const oops = ["Wrong turn!", "Off the map!", "Not quite!", "Lost at sea!"];

export default function FeedbackBanner({
  correct,
  correctAnswer,
  fact,
  isLast,
  onNext,
}: FeedbackBannerProps) {
  const pool = correct ? cheers : oops;
  const headline = pool[correctAnswer.length % pool.length];

  return (
    <div
      role="status"
      className={`animate-pop mt-6 rounded-3xl border-[3px] border-ink p-5 shadow-chunky ${
        correct ? "bg-emerald-300" : "bg-rose-300"
      }`}
    >
      <div className="flex items-start gap-3">
        <span aria-hidden className="text-4xl">
          {correct ? "🎉" : "🧭"}
        </span>
        <div className="flex-1">
          <p className="font-display text-2xl font-bold">
            {correct ? "Correct" : "Wrong"} · {headline}
          </p>
          {!correct && (
            <p className="mt-1 font-bold">
              The answer was <span className="underline decoration-wavy decoration-2">{correctAnswer}</span>.
            </p>
          )}
          {fact && (
            <p className="mt-2 text-ink/80">
              <span className="font-bold">Fun fact:</span> {fact}
            </p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={onNext}
        autoFocus
        className="mt-4 w-full cursor-pointer rounded-2xl border-[3px] border-ink bg-ink px-5 py-3 font-display text-lg font-bold text-white shadow-chunky-light transition-transform hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-auto"
      >
        {isLast ? "See my results 🏁" : "Next stop ✈️"}
      </button>
    </div>
  );
}
