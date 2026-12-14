"use client";

import { useActionState } from "react";
import { createCard, type CreateCardState } from "@/app/actions";

const initialState: CreateCardState = {};

const fields = [
  { name: "front", label: "Front (question)" },
  { name: "back", label: "Back (answer)" },
] as const;

export function CreateCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );

  // Validation is done on the server, so the inputs have no `required` or `maxLength`.
  // After a failed submit, defaultValue restores what the learner typed.
  return (
    <form action={formAction} className="flex w-full flex-col gap-3">
      {fields.map(({ name, label }) => {
        const id = `card-${name}`;
        const error = state.errors?.[name];
        return (
          <div key={name} className="flex flex-col gap-1">
            <label htmlFor={id} className="text-sm font-medium text-zinc-700">
              {label}
            </label>
            <input
              id={id}
              name={name}
              type="text"
              defaultValue={state.values?.[name] ?? ""}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : undefined}
              className="rounded-md border border-zinc-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
            />
            {error && (
              <p id={`${id}-error`} role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}
