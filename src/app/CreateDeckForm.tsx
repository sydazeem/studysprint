"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";
import { buttonClasses, errorClasses, inputClasses } from "@/components/styles";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);
  const error = state.errors?.name;

  // Validation is done on the server, so the input has no `required` or `maxLength`.
  // After a failed submit, defaultValue restores what the learner typed.
  return (
    <form action={formAction} className="flex w-full flex-col gap-2">
      <label htmlFor="deck-name" className="text-sm font-medium text-muted">
        New deck name
      </label>
      {/* Stacked on phones, side by side from the sm breakpoint. */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.values?.name ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className={`${inputClasses} sm:flex-1`}
        />
        <button type="submit" disabled={pending} className={buttonClasses("primary")}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" role="alert" className={errorClasses}>
          {error}
        </p>
      )}
    </form>
  );
}
