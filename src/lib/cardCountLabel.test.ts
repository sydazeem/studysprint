import { describe, expect, it } from "vitest";
import { cardCountLabel } from "@/lib/cardCountLabel";

describe("cardCountLabel", () => {
  it('says "1 card" for one card', () => {
    expect(cardCountLabel(1)).toBe("1 card");
  });

  it.each([
    [0, "0 cards"],
    [2, "2 cards"],
    [12, "12 cards"],
  ])("uses the plural for %i cards (%s)", (count, expected) => {
    expect(cardCountLabel(count)).toBe(expected);
  });
});
