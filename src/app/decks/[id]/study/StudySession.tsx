"use client";

import Link from "next/link";
import { useState } from "react";
import { answerCard } from "@/app/actions";
import type { Card } from "@/lib/cards"; // type only: erased, so no server code ships

export type StudyCard = Pick<Card, "id" | "front" | "back" | "box">;

const buttonClasses = "rounded-md px-4 py-2 font-medium text-white disabled:opacity-50";

// Runs one session: reveal → grade → next, through every card once.
// Session state lives only here, so a refresh starts a new session.
export function StudySession({
  deckId,
  cards: initialCards,
}: {
  deckId: string;
  cards: StudyCard[];
}) {
  // Leitner Rule 7: the order is fixed when the session starts. Copying the list
  // into state means a server re-render after an answer can't reorder the session.
  const [cards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (index >= cards.length) {
    return (
      <section className="flex flex-col items-start gap-4">
        <p className="text-2xl font-semibold">
          Done: {correctCount}/{cards.length} correct
        </p>
        <Link href={`/decks/${deckId}`} className="text-indigo-600 hover:underline">
          Back to deck
        </Link>
      </section>
    );
  }

  const card = cards[index];

  // The answer is saved before moving on, so progress survives leaving mid-session.
  async function grade(correct: boolean) {
    setPending(true);
    setError(null);
    try {
      await answerCard(card.id, correct);
      if (correct) setCorrectCount((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    } catch {
      setError("Could not save your answer. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center justify-between text-sm text-zinc-600">
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-700">
          Box {card.box}
        </span>
        <span>
          {index + 1} / {cards.length}
        </span>
      </div>

      <div className="flex flex-col gap-4 rounded-md border border-zinc-200 bg-white px-6 py-8 break-words">
        <p className="text-xl font-medium">{card.front}</p>
        {revealed && <p className="border-t border-zinc-200 pt-4 text-zinc-700">{card.back}</p>}
      </div>

      {revealed ? (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => grade(true)}
            disabled={pending}
            className={`${buttonClasses} bg-green-600 hover:bg-green-700`}
          >
            Correct
          </button>
          <button
            type="button"
            onClick={() => grade(false)}
            disabled={pending}
            className={`${buttonClasses} bg-red-600 hover:bg-red-700`}
          >
            Wrong
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`${buttonClasses} self-start bg-indigo-600 hover:bg-indigo-700`}
        >
          Show answer
        </button>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}
