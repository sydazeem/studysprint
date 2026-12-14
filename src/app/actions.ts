"use server";

import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { getCard, insertCard, updateCardBox } from "@/lib/cards";
import { getDeck, insertDeck } from "@/lib/decks";
import { nextBox } from "@/lib/nextBox";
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

// Saves one study answer and returns the card's new box (Leitner Rules 3–5).
export async function answerCard(cardId: string, correct: boolean): Promise<number> {
  // Both arguments come from the browser, so check their types at runtime.
  if (typeof cardId !== "string" || typeof correct !== "boolean") {
    throw new Error("Invalid answer.");
  }

  const card = await getCard(cardId);
  // Unlike createCard (a form), this is called from a click handler, so throw an
  // Error the client can show as a retry message instead of rendering a 404.
  if (!card) throw new Error("Card not found.");

  const box = nextBox(card.box, correct);
  await updateCardBox(card.id, box);
  revalidatePath(`/decks/${card.deck_id}`); // the deck page shows each card's box
  return box;
}
