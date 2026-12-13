"use server";

import { revalidatePath } from "next/cache";
import { insertDeck } from "@/lib/decks";
import { validateDeckInput, type DeckInput } from "@/lib/validateDeckInput";

export type CreateDeckState = {
  errors?: Partial<DeckInput>;
  values?: DeckInput;
};

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";

  const result = validateDeckInput({ name });
  if (!result.ok) {
    return { errors: result.errors, values: { name } };
  }

  await insertDeck(result.value.name);
  revalidatePath("/");
  return {};
}
