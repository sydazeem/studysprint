"use server";

import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { insertCard } from "@/lib/cards";
import { getDeck, insertDeck } from "@/lib/decks";
import { validateCardInput, type CardInput } from "@/lib/validateCardInput";
import { validateDeckInput, type DeckInput } from "@/lib/validateDeckInput";

export type CreateDeckState = {
  errors?: Partial<DeckInput>;
  values?: DeckInput;
};

export type CreateCardState = {
  errors?: Partial<CardInput>;
  values?: CardInput;
};

function formString(formData: FormData, key: string): string {
  const raw = formData.get(key);
  return typeof raw === "string" ? raw : "";
}

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const name = formString(formData, "name");

  const result = validateDeckInput({ name });
  if (!result.ok) {
    return { errors: result.errors, values: { name } };
  }

  await insertDeck(result.value.name);
  revalidatePath("/");
  return {};
}

// Bound to a deck id on the deck page: createCard.bind(null, deckId).
export async function createCard(
  deckId: string,
  _prev: CreateCardState,
  formData: FormData,
): Promise<CreateCardState> {
  const front = formString(formData, "front");
  const back = formString(formData, "back");

  const result = validateCardInput({ front, back });
  if (!result.ok) {
    return { errors: result.errors, values: { front, back } };
  }

  // The deck id comes back from the browser, so check it still names a deck.
  if (!(await getDeck(deckId))) notFound();

  await insertCard(deckId, result.value);
  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/"); // card counts on the home page
  return {};
}
