import type { ReactNode } from "react";

// The centred single column every page uses. Tighter padding on phones.
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center px-4 py-8 sm:px-6 sm:py-16">
      <div className="flex w-full max-w-xl flex-col gap-8">{children}</div>
    </main>
  );
}
