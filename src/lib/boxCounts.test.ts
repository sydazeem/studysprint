import { describe, expect, it } from "vitest";
import { boxCounts } from "@/lib/boxCounts";

const inBoxes = (...boxes: number[]) => boxes.map((box) => ({ box }));

describe("boxCounts", () => {
  it("gives five zeros for an empty deck", () => {
    expect(boxCounts([])).toEqual([0, 0, 0, 0, 0]);
  });

  it("counts how many cards are in each box", () => {
    expect(boxCounts(inBoxes(1, 3, 1, 5, 3, 1))).toEqual([3, 0, 2, 0, 1]);
  });

  it("puts every card in one box when they share it", () => {
    expect(boxCounts(inBoxes(2, 2, 2))).toEqual([0, 3, 0, 0, 0]);
  });

  it("gives counts that add up to the number of cards", () => {
    const cards = inBoxes(1, 2, 3, 4, 5, 5, 4, 1);
    const total = boxCounts(cards).reduce((sum, n) => sum + n, 0);
    expect(total).toBe(cards.length);
  });

  it("does not change the input", () => {
    const cards = inBoxes(4, 1);
    const before = structuredClone(cards);

    boxCounts(cards);

    expect(cards).toEqual(before);
  });
});
