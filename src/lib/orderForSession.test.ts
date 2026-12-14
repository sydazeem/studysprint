import { describe, expect, it } from "vitest";
import { orderForSession } from "@/lib/orderForSession";

function card(id: string, box: number, created_at: string) {
  return { id, box, created_at };
}

describe("orderForSession", () => {
  it("puts cards in lower boxes first", () => {
    const cards = [
      card("a", 3, "2026-01-01T00:00:00.000000+00:00"),
      card("b", 1, "2026-01-02T00:00:00.000000+00:00"),
      card("c", 5, "2026-01-03T00:00:00.000000+00:00"),
      card("d", 2, "2026-01-04T00:00:00.000000+00:00"),
    ];
    expect(orderForSession(cards).map((c) => c.id)).toEqual(["b", "d", "a", "c"]);
  });

  it("puts older cards first within the same box", () => {
    const cards = [
      card("newest", 2, "2026-03-01T09:00:00.000000+00:00"),
      card("box1", 1, "2026-04-01T00:00:00.000000+00:00"),
      card("oldest", 2, "2026-01-01T09:00:00.000000+00:00"),
      card("middle", 2, "2026-02-01T09:00:00.000000+00:00"),
    ];
    expect(orderForSession(cards).map((c) => c.id)).toEqual([
      "box1",
      "oldest",
      "middle",
      "newest",
    ]);
  });

  it("returns an empty list for an empty list", () => {
    expect(orderForSession([])).toEqual([]);
  });

  it("does not change the input array", () => {
    const cards = [
      card("a", 4, "2026-01-01T00:00:00.000000+00:00"),
      card("b", 1, "2026-01-02T00:00:00.000000+00:00"),
    ];
    const before = structuredClone(cards);

    const ordered = orderForSession(cards);

    expect(cards).toEqual(before);
    expect(ordered).not.toBe(cards);
  });
});
