import { describe, expect, it } from "vitest";
import { validateDeckInput } from "@/lib/validateDeckInput";

describe("validateDeckInput", () => {
  it("accepts a valid name and returns it trimmed", () => {
    expect(validateDeckInput({ name: "  Spanish verbs  " })).toEqual({
      ok: true,
      value: { name: "Spanish verbs" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "   \t  "],
  ])("rejects an %s name", (_label, name) => {
    expect(validateDeckInput({ name })).toEqual({
      ok: false,
      errors: { name: "Deck name is required." },
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeckInput({ name })).toEqual({ ok: true, value: { name } });
  });

  it("rejects a name of 101 characters", () => {
    expect(validateDeckInput({ name: "a".repeat(101) })).toEqual({
      ok: false,
      errors: { name: "Deck name must be 100 characters or fewer." },
    });
  });

  it("counts an emoji as one character, like the database does", () => {
    const name = "😀".repeat(100);
    expect(validateDeckInput({ name })).toEqual({ ok: true, value: { name } });
    expect(validateDeckInput({ name: "😀".repeat(101) })).toEqual({
      ok: false,
      errors: { name: "Deck name must be 100 characters or fewer." },
    });
  });

  it("counts length after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeckInput({ name: `   ${name}   ` })).toEqual({
      ok: true,
      value: { name },
    });
  });
});
