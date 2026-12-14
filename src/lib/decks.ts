import "server-only";
import { connection } from "next/server";
import { getSupabase, INVALID_TEXT_REPRESENTATION } from "@/lib/supabase/server";

export type Deck = { id: string; name: string; created_at: string };
export type DeckWithCount = Deck & { cardCount: number };

export async function listDecks(): Promise<DeckWithCount[]> {
  await connection(); // always read fresh data per request, never at build time
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);

  // PostgREST returns the embedded count as `cards: [{ count: n }]`.
  return data.map(({ cards, ...deck }) => ({
    ...deck,
    cardCount: (cards as { count: number }[])[0]?.count ?? 0,
  }));
}

// Returns null when no deck has this id, including ids that aren't valid uuids.
export async function getDeck(id: string): Promise<Deck | null> {
  await connection();
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error?.code === INVALID_TEXT_REPRESENTATION) return null;
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}

// Its cards are deleted too, by `on delete cascade`. An unknown or malformed id deletes nothing.
export async function removeDeck(id: string): Promise<void> {
  const { error } = await getSupabase().from("decks").delete().eq("id", id);
  if (error?.code === INVALID_TEXT_REPRESENTATION) return;
  if (error) throw new Error(`Could not delete deck: ${error.message}`);
}
