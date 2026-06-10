import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VIMAL_OS v2.5 // Vimal Thasan",
  description:
    "Junior Full-Stack Web Developer & ICT Technician — React.js, Node.js, Express, MongoDB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Bebas+Neue&family=Oxanium:wght@300;400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg font-mono">{children}</body>
    </html>
  );
}
