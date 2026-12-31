import type { Metadata } from "next";
import { Payer } from "./payer";

export const metadata: Metadata = { title: "Payer votre commande", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function PayerPage({ params }: { params: Promise<{ token: string }> }) {
  return <Payer token={(await params).token} />;
}
