"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { toast } from "sonner";
import { button, Empty, field, Loading, PageHeader, panel, Pill, Tabs, Tone } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/dashboard";
import { formatPhone, whatsappLink } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { OrderService } from "@/services/order.service";
import { Order } from "@/types/order";

type Status = Order["status"];
const STATUS: Record<Status, { label: string; tone: Tone }> = {
  PENDING: { label: "En attente", tone: "wait" },
  PAID: { label: "Payée", tone: "good" },
  SHIPPED: { label: "Expédiée", tone: "info" },
  CANCELLED: { label: "Annulée", tone: "bad" },
};
const FILTERS: { value: Status | "ALL"; label: string }[] = [
  { value: "ALL", label: "Toutes" }, { value: "PENDING", label: "En attente" }, { value: "PAID", label: "À livrer" }, { value: "SHIPPED", label: "Expédiées" }, { value: "CANCELLED", label: "Annulées" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<Status | "ALL">("ALL");

  useEffect(() => { OrderService.getAll().then(setOrders).catch(() => setFailed(true)); }, []);

  const update = async (id: string, status: Status) => {
    try {
      await OrderService.updateStatus(id, status);
      setOrders((prev) => prev && prev.map((o) => (o.id === id ? { ...o, status } : o)));
      toast.success("Commande mise à jour.");
    } catch (error) {
      toast.error(apiErrorMessage(error, "Impossible de mettre à jour la commande."));
    }
  };
  // L'annulation est définitive et remet les articles en stock : on demande confirmation
  const change = (id: string, status: Status) => {
    if (status !== "CANCELLED") return update(id, status);
    toast("Annuler cette commande ?", { description: "Les articles reviennent en stock. Cette action est définitive.", action: { label: "Annuler la commande", onClick: () => update(id, status) } });
  };
  const shown = (orders ?? []).filter((o) => filter === "ALL" || o.status === filter);

  return (
    <div className="space-y-6 pb-10">
      <PageHeader title="Commandes" intro="Les ventes enregistrées par vos agents." />
      <Tabs label="Filtrer les commandes" options={FILTERS} value={filter} onChange={setFilter} />
      {failed ? <Empty title="Impossible de charger les commandes">Actualisez la page dans un instant.</Empty>
        : !orders ? <Loading label="Chargement des commandes" />
        : shown.length === 0 ? <Empty title="Aucune commande ici">{orders.length === 0 && "Les commandes prises par vos agents s'afficheront sur cette page."}</Empty>
        : (
          <ul className="space-y-3">
            {shown.map((o) => (
              <li key={o.id} className={cn(panel, "grid gap-x-6 gap-y-4 lg:grid-cols-[1.2fr_1.4fr_auto] lg:items-center")}>
                <div className="min-w-0">
                  <p className="break-words font-semibold text-white">{o.customer_name || "Client sans nom"}</p>
                  <a href={whatsappLink(o.customerPhone, `Bonjour, je vous contacte au sujet de votre commande n° ${o.id}.`)} target="_blank" rel="noopener noreferrer" className="text-[15px] tabular-nums text-zinc-400 underline-offset-4 hover:text-white hover:underline">{formatPhone(o.customerPhone)}</a>
                  <p className="mt-1 text-sm text-zinc-400">N° {o.id}, {new Date(o.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}</p>
                </div>
                <div className="min-w-0 text-[15px] text-zinc-300">
                  {o.paidOnlineAt && <p className={cn("mb-1 font-semibold", o.status === "CANCELLED" ? "text-[#ffb4a9]" : "text-emerald-300")}>{o.status === "CANCELLED" ? "Payée en ligne après annulation : remboursez le client." : "Payée en ligne"}</p>}
                  {o.items.map((i) => <p key={i.id} className="break-words">{i.quantity} × {i.product?.name ?? "Produit retiré"}</p>)}
                  <p className="mt-1 flex items-start gap-1.5 text-zinc-400"><MapPin className="mt-1 size-3.5 shrink-0" aria-hidden="true" /><span className="min-w-0 break-words">{o.location || "Lieu non précisé"}</span></p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 lg:w-76 lg:justify-end">
                  <p className="font-display text-xl font-bold tabular-nums text-white">{formatMoney(o.totalAmount)}</p>
                  <Pill tone={STATUS[o.status].tone}>{STATUS[o.status].label}</Pill>
                  {o.status !== "CANCELLED" && (
                    <div className="flex w-full gap-2">
                      {o.status === "PENDING" && <button type="button" onClick={() => change(o.id, "PAID")} className={cn(button.quiet, "flex-1")}>Paiement reçu</button>}
                      {o.status === "PAID" && <button type="button" onClick={() => change(o.id, "SHIPPED")} className={cn(button.quiet, "flex-1")}>Expédiée</button>}
                      <select aria-label={`Statut de la commande ${o.id}`} value={o.status} onChange={(e) => change(o.id, e.target.value as Status)} className={cn(field, "h-11 text-[15px]", o.status === "SHIPPED" ? "w-full" : "w-34")}>
                        {Object.entries(STATUS).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}
