import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Daily Billboard Top 10",
  description: "The latest Billboard Hot 100 Top 10, with artist details and music links."
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}