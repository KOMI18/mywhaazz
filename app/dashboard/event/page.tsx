"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Search } from "lucide-react";
import { toast } from "sonner";
import { button, Empty, field, Loading, PageHeader, panel, Pill, Tabs, Tone } from "@/components/dashboard/ui";
import { formatMoney } from "@/lib/dashboard";
import { formatPhone, whatsappLink } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { useBookingStore } from "@/store/useBookingStore";
import { Booking } from "@/types/booking";

type Status = Booking["status"];
const STATUS: Record<Status, { label: string; tone: Tone }> = {
  CONFIRMED: { label: "Confirmée", tone: "good" },
  PENDING: { label: "À confirmer", tone: "wait" },
  CANCELLED: { label: "Annulée", tone: "bad" },
};
const FILTERS: { value: Status | "ALL"; label: string }[] = [
  { value: "ALL", label: "Toutes" }, { value: "PENDING", label: "À confirmer" }, { value: "CONFIRMED", label: "Confirmées" }, { value: "CANCELLED", label: "Annulées" },
];

export default function BookingsPage() {
  const { getbooking, event, loading, updateBooking } = useBookingStore();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Status | "ALL">("ALL");
  useEffect(() => { getbooking(); }, [getbooking]);

  const bookings = event ?? [];
  const q = search.trim().toLowerCase();
  const shown = bookings.filter((b) =>
    (filter === "ALL" || b.status === filter) && `${b.clientName} ${b.serviceTitle} ${b.clientPhone} ${b.id}`.toLowerCase().includes(q)
  );
  const cancel = (b: Booking) => toast(`Annuler la réservation de ${b.clientName} ?`, {
    description: "Cette action est définitive.",
    action: { label: "Annuler la réservation", onClick: () => updateBooking(b.id, { status: "CANCELLED" }) },
  });

  return (
    <div className="space-y-6 pb-10">
      <PageHeader title="Réservations" intro="Les rendez-vous pris par vos agents." />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs label="Filtrer les réservations" options={FILTERS} value={filter} onChange={setFilter} />
        <div className="relative lg:w-80">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input type="search" aria-label="Rechercher une réservation" placeholder="Client ou prestation" value={search} onChange={(e) => setSearch(e.target.value)} className={cn(field, "h-12 pl-10")} />
        </div>
      </div>
      {loading && bookings.length === 0 ? <Loading label="Chargement des réservations" />
        : shown.length === 0 ? <Empty title="Aucune réservation ici">{bookings.length === 0 ? "Les rendez-vous pris par vos agents s'afficheront sur cette page." : "Modifiez la recherche ou le filtre."}</Empty>
        : (
          <ul className="space-y-3">
            {shown.map((b) => (
              <li key={b.id} className={cn(panel, "grid gap-4 md:grid-cols-[9.5rem_1fr] lg:grid-cols-[9.5rem_1fr_auto] md:items-center md:gap-6")}>
                <p className="flex items-baseline gap-2 text-zinc-300 md:block">
                  <span className="whitespace-nowrap font-display text-xl font-bold tabular-nums text-white">{b.timeSlot}</span>
                  <span className="md:block">{new Date(b.date).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })}</span>
                </p>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2"><p className="break-words font-semibold text-white">{b.clientName}</p><Pill tone={STATUS[b.status].tone}>{STATUS[b.status].label}</Pill></div>
                  <p className="mt-1 break-words text-[15px] text-zinc-300">{b.serviceTitle}</p>
                  <p className="text-[15px] tabular-nums text-zinc-400">{formatPhone(b.clientPhone)}</p>
                </div>
                <div className="md:col-start-2 lg:col-start-auto lg:text-right">
                  <p className="font-semibold tabular-nums text-white">{formatMoney(b.price)} <span className={cn("font-medium", b.paymentStatus === "PAID" ? "text-emerald-300" : "text-[#f5b52e]")}>{b.paymentStatus === "PAID" ? "payé" : "à régler"}</span></p>
                  <div className="mt-3 flex flex-wrap gap-2 lg:justify-end">
                    {b.status === "PENDING" && <button type="button" onClick={() => updateBooking(b.id, { status: "CONFIRMED" })} className={button.primary}>Confirmer</button>}
                    {b.status !== "CANCELLED" && <button type="button" onClick={() => updateBooking(b.id, { paymentStatus: b.paymentStatus === "PAID" ? "UNPAID" : "PAID" })} className={button.quiet}>{b.paymentStatus === "PAID" ? "Marquer à régler" : "Marquer payé"}</button>}
                    <a href={whatsappLink(b.clientPhone, `Bonjour ${b.clientName}, je vous contacte au sujet de votre réservation « ${b.serviceTitle} » à ${b.timeSlot}.`)} target="_blank" rel="noopener noreferrer" className={button.quiet}><MessageSquare className="size-4" aria-hidden="true" /> WhatsApp</a>
                    {b.status !== "CANCELLED" && <button type="button" onClick={() => cancel(b)} className={button.danger}>Annuler</button>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}
