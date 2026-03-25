import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Challenge 7 jours — Décroche ton premier client en montage 💻",
  description: "Challenge gratuit de 7 jours pour t'aider à décrocher ton premier client en montage vidéo. Même si tu pars de 0. Messages prêts à copier-coller.",
  keywords: ["challenge 7 jours", "premier client montage", "freelance montage", "client vidéo", "montage vidéo", "freelance"],
  authors: [{ name: "Challenge 7 jours" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Challenge 7 jours — Ton premier client en montage",
    description: "Challenge gratuit pour décrocher ton premier client en montage vidéo.",
    url: "https://challenge7jours.com",
    siteName: "Challenge 7 jours",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Challenge 7 jours — Ton premier client en montage",
    description: "Challenge gratuit pour décrocher ton premier client en montage vidéo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
