import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { APP_NAME } from "@/lib/appName";
import { cardCountLabel } from "@/lib/cardCountLabel";
import { listDecks } from "@/lib/decks";
import { CreateDeckForm } from "@/app/CreateDeckForm";

export default async function Home() {
  const decks = await listDecks();

  return (
    <PageShell>
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-accent sm:text-5xl">{APP_NAME}</h1>
        <p className="mt-3 text-lg text-muted">
          Make flashcard decks and study them with Leitner boxes.
        </p>
      </header>

      <CreateDeckForm />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Decks</h2>
        {decks.length === 0 ? (
          <p className="text-muted">No decks yet. Create one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/decks/${deck.id}`}
                  className="flex min-h-14 items-center justify-between gap-4 rounded-xl border border-line bg-surface px-4 py-3 shadow-sm transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="min-w-0 font-medium break-words">{deck.name}</span>
                  <span className="shrink-0 text-sm text-muted">
                    {cardCountLabel(deck.cardCount)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageShell>
  );
}
