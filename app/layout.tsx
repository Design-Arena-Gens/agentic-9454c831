import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beginner Bot Builder Guide",
  description: "Step-by-step guide helping first-time builders create and deploy a bot."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
