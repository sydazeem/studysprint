import { notFound } from "next/navigation";
import Link from "next/link";
import { BackLink } from "@/components/BackLink";
import { PageShell } from "@/components/PageShell";
import { linkClasses } from "@/components/styles";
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
    <PageShell>
      <BackLink href={`/decks/${deck.id}`}>Back to deck</BackLink>

      <h1 className="text-2xl font-bold tracking-tight break-words sm:text-3xl">
        <span className="text-muted">Study:</span> {deck.name}
      </h1>

      {cards.length === 0 ? (
        <p className="text-muted">
          No cards yet.{" "}
          <Link href={`/decks/${deck.id}`} className={linkClasses}>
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
    </PageShell>
  );
}
