import type { Metadata, Viewport } from "next";
import { PHOTOGRAPHER } from "@/data/photographer";
import "./globals.css";

export const metadata: Metadata = {
  title: `${PHOTOGRAPHER.name} — ${PHOTOGRAPHER.role}`,
  description:
    "Two perspectives. One creative mind. Exploring the world through photography and digital illustration from Mexico.",
  openGraph: {
    title: `${PHOTOGRAPHER.name} — ${PHOTOGRAPHER.role}`,
    description: PHOTOGRAPHER.heroSubtext,
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
  width: "device-width",
  initialScale: 1,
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
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink font-sans antialiased">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
