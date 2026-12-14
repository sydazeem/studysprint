import Link from "next/link";
import { APP_NAME } from "@/lib/appName";
import { listDecks } from "@/lib/decks";
import { CreateDeckForm } from "@/app/CreateDeckForm";

export default async function Home() {
  const decks = await listDecks();

  return (
    <main className="flex flex-1 flex-col items-center bg-zinc-50 px-6 py-16">
      <div className="flex w-full max-w-xl flex-col gap-8">
        <header className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-indigo-600">
            {APP_NAME}
          </h1>
          <p className="mt-3 text-lg text-zinc-600">
            Make flashcard decks and study them with Leitner boxes.
          </p>
        </header>

        <CreateDeckForm />

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Decks</h2>
          {decks.length === 0 ? (
            <p className="text-zinc-500">No decks yet. Create one above.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {decks.map((deck) => (
                <li key={deck.id}>
                  <Link
                    href={`/decks/${deck.id}`}
                    className="flex items-center justify-between gap-4 rounded-md border border-zinc-200 bg-white px-4 py-3 hover:border-indigo-400"
                  >
                    <span className="min-w-0 break-words">{deck.name}</span>
                    <span className="shrink-0 text-sm text-zinc-500">
                      {deck.cardCount} {deck.cardCount === 1 ? "card" : "cards"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
