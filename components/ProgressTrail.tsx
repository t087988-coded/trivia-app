type ProgressTrailProps = {
  results: (boolean | null)[];
  current: number;
};

export default function ProgressTrail({ results, current }: ProgressTrailProps) {
  return (
    <ol aria-label="Progress" className="flex items-center justify-between gap-1">
      {results.map((result, i) => {
        const isCurrent = i === current && result === null;
        const label =
          result === true ? "correct" : result === false ? "wrong" : isCurrent ? "current" : "upcoming";
        return (
          <li key={i} className="flex flex-1 items-center last:flex-none">
            <span
              aria-label={`Question ${i + 1}: ${label}`}
              className={`flex size-9 shrink-0 items-center justify-center rounded-full border-[3px] border-ink font-display text-sm font-bold transition-colors ${
                result === true
                  ? "bg-emerald-400"
                  : result === false
                    ? "bg-rose-400"
                    : isCurrent
                      ? "animate-bob bg-white"
                      : "bg-white/50"
              }`}
            >
              {result === true ? "✓" : result === false ? "✗" : isCurrent ? "✈️" : i + 1}
            </span>
            {i < results.length - 1 && (
              <span
                aria-hidden
                className={`mx-1 h-0 flex-1 border-t-[3px] ${
                  result === null ? "border-dashed border-ink/40" : "border-ink"
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
