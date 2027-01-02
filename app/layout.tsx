import type { Metadata, Viewport } from "next";
import { Figtree, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const figtree = Figtree({ subsets: ["latin"] });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });

const title = "Whaazz : agent IA WhatsApp pour vendre et réserver";
const description =
  "Créez un agent IA qui répond à vos clients sur WhatsApp, vérifie votre stock, enregistre les commandes et prend les rendez-vous, jour et nuit.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Whaazz" },
  description,
  applicationName: SITE_NAME,
  openGraph: { type: "website", locale: "fr_FR", siteName: SITE_NAME, title, description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b3b2d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${figtree.className} ${schibsted.variable} antialiased`}>{children}</body>
    </html>
  );
}
