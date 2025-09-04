import type { Metadata } from "next";
import "./globals.css";
import { cn } from "../lib/utils";

export const metadata: Metadata = {
  title: "Tic-Tac-Toe",
  description: "React 19 + Next.js + Tailwind + shadcn/ui",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning
        className={cn("min-h-dvh bg-background text-foreground antialiased")}
      >
    {children}
  </body>

    </html>
  );
}
