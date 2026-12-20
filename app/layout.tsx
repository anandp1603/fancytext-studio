import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FancyText Studio — Create. Copy. Share.",
  description: "Turn everyday text into expressive Unicode styles, symbols and decorative messages. Copy and share anywhere.",
  applicationName: "FancyText Studio"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}