type ScoreBoardProps = {
  score: number;
  total: number;
};

export default function ScoreBoard({ score, total }: ScoreBoardProps) {
  return (
    <div
      aria-live="polite"
      className="flex items-center gap-2 rounded-full border-[3px] border-ink bg-sun px-4 py-1.5 font-display font-bold shadow-chunky"
    >
      <span aria-hidden>⭐</span>
      <span className="text-sm uppercase tracking-wider">Score</span>
      <span key={score} className="animate-pop inline-block text-xl tabular-nums">
        {score}
      </span>
      <span className="text-ink/60">/ {total}</span>
    </div>
  );
}
