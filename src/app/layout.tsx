import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HashScrollHandler from "@/components/layout/HashScrollHandler";
import TranslationNavigationGuard from "@/components/layout/TranslationNavigationGuard";
import { LangProvider } from "@/lib/i18n/LanguageContext";
import GoogleTranslateInit from "@/components/layout/GoogleTranslateInit";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Niryva — Studio web d'Eddiano | Next.js, WordPress & Shopify",
  description:
    "Niryva, le studio web d'Eddiano : sites sur mesure, WordPress et Shopify. Un parcours d'ingénieur en informatique au service d'expériences digitales rapides, élégantes et durables.",
  authors: [{ name: "Eddiano" }],
  keywords: [
    "Niryva",
    "Eddiano",
    "développeur web",
    "Next.js",
    "WordPress",
    "Shopify",
    "création site internet",
    "Madagascar",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${sora.variable} bg-canvas text-foreground`}>
        <GoogleTranslateInit />
        <HashScrollHandler />
        <TranslationNavigationGuard />
        <LangProvider>
          <Header />
          {children}
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
