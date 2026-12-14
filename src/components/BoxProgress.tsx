import { cardCountLabel } from "@/lib/cardCountLabel";

// Five tiles, one per Leitner box, each showing how many cards are in it.
export function BoxProgress({ counts }: { counts: number[] }) {
  return (
    <section aria-labelledby="progress-heading" className="flex flex-col gap-3">
      <h2 id="progress-heading" className="text-xl font-semibold">
        Progress
      </h2>
      <ul className="grid grid-cols-5 gap-2">
        {counts.map((count, i) => (
          <li
            key={i}
            className="flex flex-col items-center gap-1 rounded-xl border border-line bg-surface px-1 py-3 shadow-sm"
          >
            <span className="sr-only">{`Box ${i + 1}: ${cardCountLabel(count)}`}</span>
            <span aria-hidden="true" className="text-xs text-muted sm:text-sm">
              Box {i + 1}
            </span>
            <span aria-hidden="true" className="text-lg font-semibold sm:text-xl">
              {count}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
