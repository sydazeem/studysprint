"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);
  const error = state.errors?.name;

  // Validation is done on the server, so the input has no `required` or `maxLength`.
  // After a failed submit, defaultValue restores what the learner typed.
  return (
    <form action={formAction} className="flex w-full flex-col gap-2">
      <label htmlFor="deck-name" className="text-sm font-medium text-zinc-700">
        New deck name
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.values?.name ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className="flex-1 rounded-md border border-zinc-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {error && (
        <p id="deck-name-error" role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
