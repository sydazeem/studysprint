import { useEffect, useRef } from "react";

const face =
  "flex min-h-64 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-line " +
  "bg-surface p-6 text-center shadow-sm backface-hidden [grid-area:1/1] sm:min-h-72 sm:p-10";
const label = "text-xs font-semibold tracking-widest text-muted uppercase";
const text = "w-full min-w-0 text-2xl font-semibold break-words sm:text-3xl";

// A big card that turns over to show the answer. Both faces sit in the same grid
// cell, so the card is as tall as its longer side. Give it key={card.id}: a new
// card must mount unflipped, or the flip back would show the next card's answer.
export function FlipCard({
  front,
  back,
  revealed,
  onReveal,
}: {
  front: string;
  back: string;
  revealed: boolean;
  onReveal: () => void;
}) {
  const backRef = useRef<HTMLDivElement>(null);

  // Move focus to the answer so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (revealed) backRef.current?.focus({ preventScroll: true });
  }, [revealed]);

  return (
    <div className="perspective-distant">
      {/* Tapping the card is a shortcut; the "Show answer" button is the accessible way. */}
      <div
        onClick={revealed ? undefined : onReveal}
        className={`grid transition-transform duration-500 ease-out transform-3d motion-reduce:transition-none ${
          revealed ? "rotate-y-180" : "cursor-pointer"
        }`}
      >
        <div className={face} inert={revealed}>
          <p className={label}>Question</p>
          <p className={text}>{front}</p>
        </div>
        <div
          ref={backRef}
          tabIndex={-1}
          className={`${face} rotate-y-180 focus:outline-none`}
          inert={!revealed}
        >
          <p className={label}>Answer</p>
          <p className={`${text} text-accent-strong`}>{back}</p>
        </div>
      </div>
    </div>
  );
}
