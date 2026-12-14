import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { CreateCardForm } from "@/app/decks/[id]/CreateCardForm";

export default async function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);
  const studyClasses = "rounded-md px-4 py-2 font-medium";

  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-16">
      <div className="flex w-full max-w-xl flex-col gap-8">
        <Link href="/" className="text-sm text-indigo-600 hover:underline">
          ← All decks
        </Link>

        <header className="flex items-start justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight break-words">
            {deck.name}
          </h1>
          {cards.length === 0 ? (
            // A link can't be disabled, so an empty deck gets a non-link look-alike.
            <span
              aria-disabled="true"
              title="Add a card to start studying"
              className={`${studyClasses} cursor-not-allowed bg-zinc-300 text-zinc-500`}
            >
              Study
            </span>
          ) : (
            <Link
              href={`/decks/${deck.id}/study`}
              className={`${studyClasses} bg-indigo-600 text-white hover:bg-indigo-700`}
            >
              Study
            </Link>
          )}
        </header>

        <CreateCardForm deckId={deck.id} />

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Cards ({cards.length})</h2>
          {cards.length === 0 ? (
            <p className="text-zinc-500">No cards yet. Add one above.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {cards.map((card) => (
                <li
                  key={card.id}
                  className="flex items-start justify-between gap-4 rounded-md border border-zinc-200 bg-white px-4 py-3"
                >
                  <div className="flex min-w-0 flex-col gap-1 break-words">
                    <p className="font-medium">{card.front}</p>
                    <p className="text-zinc-600">{card.back}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-0.5 text-sm text-indigo-700">
                    Box {card.box}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
