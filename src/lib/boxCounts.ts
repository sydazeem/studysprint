const BOX_COUNT = 5;

// How many cards sit in each Leitner box: index 0 is box 1, index 4 is box 5.
export function boxCounts(cards: readonly { box: number }[]): number[] {
  const counts = Array<number>(BOX_COUNT).fill(0);
  for (const { box } of cards) counts[box - 1] += 1;
  return counts;
}
