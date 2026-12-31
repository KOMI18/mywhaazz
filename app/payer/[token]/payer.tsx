"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { API_URL, apiErrorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/dashboard";

interface OrderToPay {
  id: number;
  status: "PENDING" | "PAID" | "SHIPPED" | "CANCELLED";
  paid: boolean;
  payable: boolean;
  total: number;
  shop: string;
  items: { name: string; quantity: number }[];
}

/** Page ouverte par le client du commerçant, sans compte. */
export function Payer({ token }: { token: string }) {
  const url = `${API_URL}/pay/${encodeURIComponent(token)}`;
  const [order, setOrder] = useState<OrderToPay | null>(null);
  const [problem, setProblem] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const waiting = order?.payable && !order.paid;

  useEffect(() => {
    const load = () => axios.get<OrderToPay>(url).then(({ data }) => setOrder(data));
    load().catch((err) => setProblem(apiErrorMessage(err, "Cette page ne s'affiche pas. Vérifiez votre connexion et réessayez.")));
    // De retour de la page de paiement, le navigateur peut réafficher l'ancienne page telle quelle
    const refresh = () => { setBusy(false); load().catch(() => {}); };
    window.addEventListener("pageshow", refresh);
    return () => window.removeEventListener("pageshow", refresh);
  }, [url]);

  // La validation sur le téléphone peut arriver après le retour sur cette page
  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => { if (!document.hidden) axios.get<OrderToPay>(url).then(({ data }) => setOrder(data)).catch(() => {}); }, 8000);
    return () => clearInterval(timer);
  }, [waiting, url]);

  const pay = async () => {
    setBusy(true);
    setError("");
    try {
      const { data } = await axios.post<{ url: string }>(url);
      window.location.assign(data.url);
    } catch (err) {
      setError(apiErrorMessage(err, "La page de paiement ne s'ouvre pas. Réessayez dans un instant."));
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <main id="contenu" className="mx-auto w-full max-w-md flex-1 px-5 py-10 sm:py-16">
        {problem ? (
          <>
            <h1 className="font-display text-3xl font-bold tracking-[-0.03em]">Paiement indisponible</h1>
            <p role="alert" className="mt-3 text-soft">{problem}</p>
          </>
        ) : !order ? <p role="status" className="flex items-center gap-2 text-soft"><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Chargement de la commande</p> : (
          <>
            <p className="break-words font-semibold text-leaf">{order.shop}</p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-[-0.03em]">{order.paid ? "Paiement reçu" : order.status === "CANCELLED" ? "Commande annulée" : `Commande n° ${order.id}`}</h1>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {order.items.map((i, n) => <li key={n} className="flex justify-between gap-4 py-3"><span className="min-w-0 break-words">{i.name}</span><span className="shrink-0 tabular-nums text-soft">× {i.quantity}</span></li>)}
              <li className="flex items-baseline justify-between gap-4 py-4"><span className="font-semibold">Total</span><span className="font-display text-2xl font-bold tabular-nums">{formatMoney(order.total)}</span></li>
            </ul>
            <div className="mt-6" aria-live="polite">
              {order.paid ? (
                <p className="flex gap-3 rounded-xl bg-mint p-4"><Check className="mt-1 size-5 shrink-0 text-leaf" aria-hidden="true" /><span>{order.status === "CANCELLED" ? "Cette commande avait été annulée. Contactez le vendeur sur WhatsApp pour la suite." : `Merci ! Votre commande n° ${order.id} est confirmée. Vous pouvez revenir sur WhatsApp.`}</span></p>
              ) : order.payable ? (
                <>
                  <button type="button" disabled={busy} onClick={pay} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 text-lg font-semibold text-white outline-none hover:bg-forest-deep focus-visible:ring-2 focus-visible:ring-mango focus-visible:ring-offset-2 disabled:opacity-70">
                    {busy && <Loader2 className="size-5 animate-spin" aria-hidden="true" />} Payer {formatMoney(order.total)}
                  </button>
                  {error && <p role="alert" className="mt-3 text-[#a3281c]">{error}</p>}
                  <p className="mt-4 text-soft">Orange Money ou MTN MoMo, sur la page sécurisée de Genuka Pay. Ne donnez jamais votre code secret par message.</p>
                </>
              ) : <p className="rounded-xl bg-white p-4 text-soft">{order.status === "CANCELLED" ? "Cette commande n'est plus à payer." : "Le paiement en ligne n'est pas disponible pour cette commande."} Contactez le vendeur sur WhatsApp.</p>}
            </div>
          </>
        )}
      </main>
      <footer className="flex items-center justify-center gap-2 px-5 pb-8 text-sm text-soft">Propulsé par <Logo /></footer>
    </div>
  );
}
