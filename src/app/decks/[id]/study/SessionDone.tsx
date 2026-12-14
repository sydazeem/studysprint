import Link from "next/link";
import { buttonClasses } from "@/components/styles";

// The end-of-session summary.
export function SessionDone({
  deckId,
  correct,
  total,
}: {
  deckId: string;
  correct: number;
  total: number;
}) {
  return (
    <section className="flex flex-col items-center gap-6 rounded-2xl border border-line bg-surface px-6 py-12 text-center shadow-sm">
      <p className="text-xs font-semibold tracking-widest text-muted uppercase">
        Session complete
      </p>
      <p role="status" className="text-3xl font-bold">
        Done: {correct}/{total} correct
      </p>
      <Link href={`/decks/${deckId}`} className={buttonClasses("primary")}>
        Back to deck
      </Link>
    </section>
  );
}
