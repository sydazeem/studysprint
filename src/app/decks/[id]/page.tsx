import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { BoxBadge } from "@/components/BoxBadge";
import { BoxProgress } from "@/components/BoxProgress";
import { PageShell } from "@/components/PageShell";
import { buttonClasses } from "@/components/styles";
import { boxCounts } from "@/lib/boxCounts";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { CreateCardForm } from "@/app/decks/[id]/CreateCardForm";
import { DeleteDeckButton } from "@/app/decks/[id]/DeleteDeckButton";

export default async function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);

  return (
    <PageShell>
      <BackLink href="/">All decks</BackLink>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="min-w-0 text-3xl font-bold tracking-tight break-words">{deck.name}</h1>
        {cards.length === 0 ? (
          // A link can't be disabled, so an empty deck gets a non-link look-alike.
          <span
            aria-disabled="true"
            title="Add a card to start studying"
            className={buttonClasses("disabled")}
          >
            Study
          </span>
        ) : (
          <Link href={`/decks/${deck.id}/study`} className={buttonClasses("primary")}>
            Study
          </Link>
        )}
      </header>

      <BoxProgress counts={boxCounts(cards)} />

      <CreateCardForm deckId={deck.id} />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <p className="text-muted">No cards yet. Add one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-line bg-surface px-4 py-3 shadow-sm"
              >
                <div className="flex min-w-0 flex-col gap-1 break-words">
                  <p className="font-medium">{card.front}</p>
                  <p className="text-muted">{card.back}</p>
                </div>
                <BoxBadge box={card.box} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <DeleteDeckButton deckId={deck.id} deckName={deck.name} cardCount={cards.length} />
    </PageShell>
  );
}
