import { BoxBadge } from "@/components/BoxBadge";

// The current card's box, "i / total", and a bar for how many cards are done.
export function SessionProgress({
  box,
  done,
  total,
}: {
  box: number;
  done: number;
  total: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm text-muted">
        <BoxBadge box={box} />
        <span className="tabular-nums">
          {done + 1} / {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Session progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={`${done} of ${total} cards done`}
        className="h-1.5 overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${(done / total) * 100}%` }}
        />
      </div>
    </div>
  );
}
