import { charCount } from "@/lib/charCount";

export const DECK_NAME_MAX = 100;

export type DeckInput = { name: string };

export type DeckValidation =
  | { ok: true; value: DeckInput }
  | { ok: false; errors: { name: string } };

export function validateDeckInput(input: DeckInput): DeckValidation {
  const name = input.name.trim();
  if (name.length === 0) {
    return { ok: false, errors: { name: "Deck name is required." } };
  }
  if (charCount(name) > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Deck name must be ${DECK_NAME_MAX} characters or fewer.` },
    };
  }
  return { ok: true, value: { name } };
}
