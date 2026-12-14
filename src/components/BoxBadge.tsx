// The "Box N" pill: shows which Leitner box a card is in.
export function BoxBadge({ box }: { box: number }) {
  return (
    <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-sm font-medium text-accent-strong">
      Box {box}
    </span>
  );
}
