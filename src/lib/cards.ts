import "server-only";
import { connection } from "next/server";
import { getSupabase, INVALID_TEXT_REPRESENTATION } from "@/lib/supabase/server";
import type { CardInput } from "@/lib/validateCardInput";

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

// A deck's cards, oldest first.
export async function listCards(deckId: string): Promise<Card[]> {
  await connection();
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data;
}

// No box is sent: the database default puts every new card in box 1.
export async function insertCard(
  deckId: string,
  { front, back }: CardInput,
): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Could not create card: ${error.message}`);
}

// What answerCard needs: the card, its deck (for revalidation) and its current box.
export type CardRef = Pick<Card, "id" | "deck_id" | "box">;

// Returns null when no card has this id, including ids that aren't valid uuids.
export async function getCard(cardId: string): Promise<CardRef | null> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, deck_id, box")
    .eq("id", cardId)
    .maybeSingle();
  if (error?.code === INVALID_TEXT_REPRESENTATION) return null;
  if (error) throw new Error(`Could not load card: ${error.message}`);
  return data;
}

export async function updateCardBox(cardId: string, box: number): Promise<void> {
  const { error } = await getSupabase().from("cards").update({ box }).eq("id", cardId);
  if (error) throw new Error(`Could not save card box: ${error.message}`);
}
