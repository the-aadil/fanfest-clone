import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FanFest 2026 — Content Creators, Join Us",
  description: "FanFest 2026 is calling on creators to be part of the biggest fan-powered event of the year.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,600;1,300&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
