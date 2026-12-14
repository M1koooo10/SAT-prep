import "./globals.css";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "SAT Studio | Your Path to 1600",
  description:
    "Original Digital SAT lessons, adaptive practice and progress tracking.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
