import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { orderForSession } from "@/lib/orderForSession";
import { StudySession } from "@/app/decks/[id]/study/StudySession";

// Each load is a new session, ordered by the boxes saved so far (Leitner Rule 6).
export default async function StudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = orderForSession(await listCards(deck.id));

  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-16">
      <div className="flex w-full max-w-xl flex-col gap-8">
        <Link href={`/decks/${deck.id}`} className="text-sm text-indigo-600 hover:underline">
          ← Back to deck
        </Link>

        <h1 className="text-3xl font-bold tracking-tight break-words">
          Study: {deck.name}
        </h1>

        {cards.length === 0 ? (
          <p className="text-zinc-500">
            No cards yet.{" "}
            <Link href={`/decks/${deck.id}`} className="text-indigo-600 hover:underline">
              Add some cards to this deck
            </Link>
            .
          </p>
        ) : (
          <StudySession
            deckId={deck.id}
            cards={cards.map(({ id, front, back, box }) => ({ id, front, back, box }))}
          />
        )}
      </div>
    </main>
  );
}
