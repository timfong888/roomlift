import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roomlift — AI-Powered Home Design",
  description: "Transform your space with AI. Take photos, describe your goals, get instant design plans with shoppable recommendations.",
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
