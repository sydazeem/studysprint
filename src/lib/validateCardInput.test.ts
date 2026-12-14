import { describe, expect, it } from "vitest";
import { validateCardInput } from "@/lib/validateCardInput";

describe("validateCardInput", () => {
  it("accepts a valid front and back and returns them trimmed", () => {
    expect(validateCardInput({ front: "  Hola  ", back: "\tHello \n" })).toEqual({
      ok: true,
      value: { front: "Hola", back: "Hello" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "   \t  "],
  ])("rejects an %s front with an error for front only", (_label, front) => {
    expect(validateCardInput({ front, back: "Hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required." },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "   \t  "],
  ])("rejects an %s back with an error for back only", (_label, back) => {
    expect(validateCardInput({ front: "Hola", back })).toEqual({
      ok: false,
      errors: { back: "Back is required." },
    });
  });

  it("reports an error for each field when both are empty", () => {
    expect(validateCardInput({ front: " ", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required.", back: "Back is required." },
    });
  });

  it("accepts a front and back of exactly 200 characters", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCardInput({ front, back })).toEqual({
      ok: true,
      value: { front, back },
    });
  });

  it("rejects a front of 201 characters", () => {
    expect(validateCardInput({ front: "f".repeat(201), back: "Hello" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer." },
    });
  });

  it("rejects a back of 201 characters", () => {
    expect(validateCardInput({ front: "Hola", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer." },
    });
  });

  it("counts an emoji as one character, like the database does", () => {
    const front = "😀".repeat(200);
    expect(validateCardInput({ front, back: "Hello" })).toEqual({
      ok: true,
      value: { front, back: "Hello" },
    });
    expect(validateCardInput({ front: "Hola", back: "😀".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer." },
    });
  });

  it("counts length after trimming", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCardInput({ front: `  ${front}  `, back: `\n${back}\t` })).toEqual({
      ok: true,
      value: { front, back },
    });
  });
});
