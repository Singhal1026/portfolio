import type { Metadata } from "next";
import "./globals.css";

// Font loaded via CSS @import in globals.css.
// On Vercel, swap to next/font/google for optimal performance:
//   import { Outfit } from "next/font/google";
//   const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "Yash Singhal | Software Engineer",
  description:
    "Software Engineer specializing in ERP automation, LLM pipelines, and machine learning. Building open-source solutions that cut costs and processing time in production.",
  keywords: [
    "Software Engineer",
    "ERP Developer",
    "Machine Learning",
    "LLM",
    "RAG",
    "Python",
    "Yash Singhal",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
