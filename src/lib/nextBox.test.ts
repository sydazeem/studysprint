import { describe, expect, it } from "vitest";
import { nextBox } from "@/lib/nextBox";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a correct card from box %i up to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps a correct card in box 5 at box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends a wrong card from box %i back to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});
