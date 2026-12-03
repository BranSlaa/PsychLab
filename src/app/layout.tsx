import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Psyche Lab · Psychology Study Space",
  description: "Study psychology with an interactive brain atlas, flashcards, a notebook, and personalized practice.",
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
