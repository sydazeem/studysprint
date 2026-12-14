import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const eq = vi.fn();
const del = vi.fn(() => ({ eq }));
const from = vi.fn(() => ({ delete: del }));

vi.mock("@/lib/supabase/server", () => ({
  getSupabase: () => ({ from }),
  INVALID_TEXT_REPRESENTATION: "22P02",
}));

const { removeDeck } = await import("@/lib/decks");

describe("removeDeck", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deletes the deck with the given id", async () => {
    eq.mockResolvedValue({ error: null });

    await removeDeck("deck-1");

    expect(from).toHaveBeenCalledWith("decks");
    expect(del).toHaveBeenCalled();
    expect(eq).toHaveBeenCalledWith("id", "deck-1");
  });

  it("resolves quietly when no deck matches", async () => {
    eq.mockResolvedValue({ error: null });

    await expect(removeDeck("missing")).resolves.toBeUndefined();
  });

  it("resolves quietly for a malformed id", async () => {
    eq.mockResolvedValue({ error: { code: "22P02", message: "invalid uuid" } });

    await expect(removeDeck("not-a-uuid")).resolves.toBeUndefined();
  });

  it("throws on any other database error", async () => {
    eq.mockResolvedValue({ error: { code: "42501", message: "permission denied" } });

    await expect(removeDeck("deck-1")).rejects.toThrow(
      "Could not delete deck: permission denied",
    );
  });
});
