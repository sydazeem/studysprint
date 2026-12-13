import "server-only";
import { connection } from "next/server";
import { getSupabase } from "@/lib/supabase/server";

export type Deck = { id: string; name: string; created_at: string };

export async function listDecks(): Promise<Deck[]> {
  await connection(); // always read fresh data per request, never at build time
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return data;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}
