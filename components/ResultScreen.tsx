type ResultScreenProps = {
  score: number;
  total: number;
  onPlayAgain: () => void;
};

function rankFor(score: number, total: number) {
  if (score === total) return { title: "Globe Master", emoji: "🏆", note: "A perfect trip. The map should be asking you for directions." };
  if (score >= total - 2) return { title: "Seasoned Explorer", emoji: "🧭", note: "Great journey, with only a wrong turn or two." };
  if (score > 0) return { title: "Weekend Tourist", emoji: "🎒", note: "You saw some sights. Pack your bags for another round!" };
  return { title: "Lost Luggage", emoji: "🧳", note: "Every explorer starts somewhere. Try again!" };
}

export default function ResultScreen({ score, total, onPlayAgain }: ResultScreenProps) {
  const rank = rankFor(score, total);

  return (
    <section className="animate-slide-in rounded-3xl border-[3px] border-ink bg-paper p-8 text-center shadow-chunky-lg">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-ink/60">Trip complete</p>

      <div className="relative mx-auto mt-6 flex size-44 -rotate-6 flex-col items-center justify-center rounded-full border-[5px] border-dashed border-rose-500 text-rose-600 animate-stamp">
        <span aria-hidden className="text-4xl">{rank.emoji}</span>
        <span className="font-display text-5xl font-bold tabular-nums">
          {score}/{total}
        </span>
        <span className="font-display text-xs font-bold uppercase tracking-widest">Final score</span>
      </div>

      <h2 className="mt-6 font-display text-3xl font-bold">{rank.title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-ink/80">{rank.note}</p>

      <button
        type="button"
        onClick={onPlayAgain}
        autoFocus
        className="mt-8 cursor-pointer rounded-2xl border-[3px] border-ink bg-sun px-8 py-4 font-display text-xl font-bold shadow-chunky transition-transform hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Play again 🔁
      </button>
    </section>
  );
}
