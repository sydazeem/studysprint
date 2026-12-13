import type { Metadata } from "next";
import { APP_NAME } from "@/lib/appName";
import "./globals.css";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Flashcard decks with Leitner-box study mode.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col text-zinc-900">{children}</body>
    </html>
  );
}
