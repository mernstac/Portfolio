import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arslan Khalid | Full Stack + AI/ML Engineer",
  description: "Portfolio of Arslan Khalid - Full Stack and AI/ML Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
