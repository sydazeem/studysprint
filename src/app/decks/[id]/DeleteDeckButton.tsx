"use client";

import { useActionState, useRef, useState } from "react";
import { deleteDeck, type DeleteDeckState } from "@/app/actions";
import { buttonClasses, errorClasses } from "@/components/styles";
import { cardCountLabel } from "@/lib/cardCountLabel";

const initialState: DeleteDeckState = {};

// "Delete deck" never deletes on its own: it opens an inline "Are you sure?" step.
export function DeleteDeckButton({
  deckId,
  deckName,
  cardCount,
}: {
  deckId: string;
  deckName: string;
  cardCount: number;
}) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(
    deleteDeck.bind(null, deckId),
    initialState,
  );
  // After Cancel, focus goes back to the "Delete deck" button when it mounts again.
  const returnFocus = useRef(false);

  function cancel() {
    returnFocus.current = true;
    setConfirming(false);
  }

  return (
    <section
      aria-labelledby="danger-zone"
      className="flex flex-col gap-3 rounded-xl border border-danger/30 p-4"
    >
      <h2 id="danger-zone" className="text-base font-semibold text-danger">
        Danger zone
      </h2>

      {confirming ? (
        <div role="group" aria-labelledby="delete-confirm" className="flex flex-col gap-3">
          <p id="delete-confirm" className="font-semibold">
            Are you sure?
          </p>
          <p className="break-words text-muted">
            Delete “{deckName}” and its {cardCountLabel(cardCount)}? This can’t be undone.
          </p>
          {/* Stacked full width on phones; Cancel comes first and gets focus, as the safe choice. */}
          <form action={formAction} className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              autoFocus
              onClick={cancel}
              disabled={pending}
              className={buttonClasses("secondary")}
            >
              Cancel
            </button>
            <button type="submit" disabled={pending} className={buttonClasses("danger")}>
              {pending ? "Deleting…" : "Delete deck"}
            </button>
          </form>
          {state.error && (
            <p role="alert" className={errorClasses}>
              {state.error}
            </p>
          )}
        </div>
      ) : (
        <button
          type="button"
          ref={(el) => {
            if (el && returnFocus.current) {
              el.focus();
              returnFocus.current = false;
            }
          }}
          onClick={() => setConfirming(true)}
          className={`${buttonClasses("dangerOutline")} w-full sm:w-auto sm:self-start`}
        >
          Delete deck
        </button>
      )}
    </section>
  );
}
