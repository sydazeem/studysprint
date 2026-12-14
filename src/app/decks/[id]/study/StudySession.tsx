"use client";

import { useState } from "react";
import { answerCard } from "@/app/actions";
import { buttonClasses, errorClasses } from "@/components/styles";
import type { Card } from "@/lib/cards"; // type only: erased, so no server code ships
import { FlipCard } from "@/app/decks/[id]/study/FlipCard";
import { GradeButtons } from "@/app/decks/[id]/study/GradeButtons";
import { SessionDone } from "@/app/decks/[id]/study/SessionDone";
import { SessionProgress } from "@/app/decks/[id]/study/SessionProgress";

export type StudyCard = Pick<Card, "id" | "front" | "back" | "box">;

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
    return <SessionDone deckId={deckId} correct={correctCount} total={cards.length} />;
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
    <section aria-label="Study session" className="flex flex-col gap-6">
      <SessionProgress box={card.box} done={index} total={cards.length} />

      <FlipCard
        key={card.id}
        front={card.front}
        back={card.back}
        revealed={revealed}
        onReveal={() => setRevealed(true)}
      />

      {revealed ? (
        <GradeButtons onGrade={grade} pending={pending} />
      ) : (
        // autoFocus keeps keyboard study flowing: the button mounts again for each card.
        <button
          type="button"
          autoFocus
          onClick={() => setRevealed(true)}
          className={`${buttonClasses("primary")} w-full`}
        >
          Show answer
        </button>
      )}

      {error && (
        <p role="alert" className={errorClasses}>
          {error}
        </p>
      )}
    </section>
  );
}
