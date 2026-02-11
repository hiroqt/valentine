import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "💖 Valentine's Proposal",
  description: "A cute Valentine's Day proposal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
