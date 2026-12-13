import { APP_NAME } from "@/lib/appName";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-zinc-50 px-6 py-24 text-center">
      <h1 className="text-5xl font-bold tracking-tight text-indigo-600">
        {APP_NAME}
      </h1>
      <p className="max-w-md text-lg text-zinc-600">
        Make flashcard decks and study them with Leitner boxes.
      </p>
    </main>
  );
}
