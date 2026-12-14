import { beforeEach, describe, expect, it, vi } from "vitest";

const removeDeck = vi.fn();
const revalidatePath = vi.fn();
const redirect = vi.fn(() => {
  throw new Error("NEXT_REDIRECT"); // the real redirect() throws to stop the action
});

vi.mock("@/lib/decks", () => ({
  getDeck: vi.fn(),
  insertDeck: vi.fn(),
  removeDeck,
}));
vi.mock("@/lib/cards", () => ({
  getCard: vi.fn(),
  insertCard: vi.fn(),
  updateCardBox: vi.fn(),
}));
vi.mock("next/cache", () => ({ revalidatePath }));
vi.mock("next/navigation", () => ({
  notFound: vi.fn(),
  redirect,
  RedirectType: { replace: "replace", push: "push" },
}));

const { deleteDeck } = await import("@/app/actions");

describe("deleteDeck", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("deletes the deck, revalidates home, then redirects home with replace", async () => {
    removeDeck.mockResolvedValue(undefined);

    await expect(deleteDeck("deck-1")).rejects.toThrow("NEXT_REDIRECT");

    expect(removeDeck).toHaveBeenCalledWith("deck-1");
    expect(revalidatePath).toHaveBeenCalledWith("/");
    expect(redirect).toHaveBeenCalledWith("/", "replace");
    expect(revalidatePath.mock.invocationCallOrder[0]).toBeLessThan(
      redirect.mock.invocationCallOrder[0],
    );
  });

  it("returns an error and does not redirect when the delete fails", async () => {
    removeDeck.mockRejectedValue(new Error("db down"));

    await expect(deleteDeck("deck-1")).resolves.toEqual({
      error: "Could not delete the deck. Please try again.",
    });
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(redirect).not.toHaveBeenCalled();
  });

  it("redirects home for a non-string id without touching the database", async () => {
    await expect(deleteDeck(42 as unknown as string)).rejects.toThrow("NEXT_REDIRECT");

    expect(removeDeck).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(redirect).toHaveBeenCalledWith("/", "replace");
  });
});
