import { charCount } from "@/lib/charCount";

export const CARD_FIELD_MAX = 200;

export type CardInput = { front: string; back: string };

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; errors: Partial<CardInput> };

function fieldError(label: string, value: string): string | undefined {
  if (value.length === 0) return `${label} is required.`;
  if (charCount(value) > CARD_FIELD_MAX) {
    return `${label} must be ${CARD_FIELD_MAX} characters or fewer.`;
  }
  return undefined;
}

export function validateCardInput(input: CardInput): CardValidation {
  const front = input.front.trim();
  const back = input.back.trim();

  const errors: Partial<CardInput> = {};
  const frontError = fieldError("Front", front);
  const backError = fieldError("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;

  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value: { front, back } };
}
