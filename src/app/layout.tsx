import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marin-research.vercel.app"), // TODO: Update with your actual domain
  title: {
    default: "Marin Research",
    template: "%s | Marin Research",
  },
  description: "An open collective dedicated to accessible AI research. Building small, competitive models and sharing our work with the community.",
  keywords: ["AI", "Research", "Audio", "LLM", "Machine Learning", "Open Source", "Marin Research", "Seion"],
  authors: [{ name: "Marin Research Team" }],
  creator: "Marin Research",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://marin-research.vercel.app",
    title: "Marin Research",
    description: "An open collective dedicated to accessible AI research. Building small, competitive models and sharing our work with the community.",
    siteName: "Marin Research",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marin Research",
    description: "An open collective dedicated to accessible AI research.",
    creator: "@marinlabshq",
    site: "@marinlabshq",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sourceSerif.variable} antialiased bg-background text-foreground font-serif selection:bg-accent selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
