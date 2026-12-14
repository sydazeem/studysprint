// "1 card", but "0 cards", "2 cards" and so on.
export function cardCountLabel(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}
