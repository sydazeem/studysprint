const TOP_BOX = 5;

// Leitner Rules 3–4: correct moves up one box (capped at 5), wrong goes back to box 1.
export function nextBox(currentBox: number, correct: boolean): number {
  return correct ? Math.min(currentBox + 1, TOP_BOX) : 1;
}
