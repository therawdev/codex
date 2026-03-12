import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Codex Web",
  description: "Web UI wrapper for local Codex CLI"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
