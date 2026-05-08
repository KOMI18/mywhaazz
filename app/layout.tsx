import type { Metadata } from "next";
import { Figtree } from "next/font/google"; // Police Maia
import "./globals.css";
import { Providers } from "@/components/providers"; // On va le créer
import { SocketProvider } from "@/contexts/SocketContext";
import { Toaster } from "@/components/ui/sonner"
const figtree = Figtree({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Whaazz | Multi-Agent WhatsApp CRM",
  description: "Gérez vos assistants IA WhatsApp en toute simplicité",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${figtree.className} antialiased`}>
        <Providers>
          <SocketProvider>
            {children}
             <Toaster />
          </SocketProvider>
        </Providers>
      </body>
    </html>
  );
}