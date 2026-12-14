type SessionCard = { box: number; created_at: string };

// Leitner Rule 6: box ascending, then oldest first within a box.
// Returns a new array; the input is left as it was. Date.parse drops microseconds,
// but sort is stable, so same-millisecond ties keep their input order (listCards
// already returns cards oldest first from the database).
export function orderForSession<T extends SessionCard>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}
