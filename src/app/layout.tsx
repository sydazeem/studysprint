import type { Metadata, Viewport } from "next";
import { APP_NAME } from "@/lib/appName";
import "./globals.css";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Flashcard decks with Leitner-box study mode.",
};

// Tints the phone browser's toolbar to match the paper background.
export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-paper text-ink">{children}</body>
    </html>
  );
}
