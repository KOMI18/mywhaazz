"use client";

import { useEffect, useState } from "react";
import { Search, Calendar, MessageSquare, CheckCircle2, XCircle, AlertCircle, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { toast } from "sonner";
import { useBookingStore } from "@/store/useBookingStore";
// Simulation de données (À remplacer par ton store Zustand ou un fetch API)

export default function ClientBookingsPage() {
  // const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const { getbooking , event, updateBooking } = useBookingStore();
  const bookings = event || []; 

  // 2. Chargement des données au montage du composant
  useEffect(() => {
    getbooking();
  }, [getbooking]); // Ajout de getbooking dans les dépendances pour les règles d'ESLint

  // 3. Filtrage dynamique 100% sécurisé
  const filteredBookings = bookings.filter((b) => {
    // Sécurité : On s'assure que les propriétés existent avant de faire un .toLowerCase()
    const clientName = b?.clientName?.toLowerCase() || "";
    const serviceTitle = b?.serviceTitle?.toLowerCase() || "";
    const bookingId = b?.id?.toLowerCase() || "";
    const searchLower = search.toLowerCase();

    const matchesSearch = 
      clientName.includes(searchLower) || 
      serviceTitle.includes(searchLower) ||
      bookingId.includes(searchLower);
    
    const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
  
  // Action pour ouvrir une discussion WhatsApp pré-remplie
  const handleWhatsAppContact = (phone: string, clientName: string, serviceTitle: string, time: string) => {
    const message = `Bonjour ${clientName}, je vous contacte concernant votre réservation pour la séance de "${serviceTitle}" prévue à ${time}.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone.replace(/\+/g, "")}?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="space-y-6 mt-4">
      {/* En-tête de section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Réservations Clients</h1>
        <p className="text-zinc-500 text-sm">
          Consultez, validez et suivez les inscriptions de vos clients à vos différentes prestations.
        </p>
      </div>

      {/* Barre d'outils (Filtres & Recherche) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-[#12201a] p-4 rounded-xl border border-zinc-800">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            placeholder="Rechercher un client, une prestation, un ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-11 bg-[#0a1511] border-zinc-800 text-white focus-visible:ring-emerald-500/30"
          />
        </div>

        {/* Boutons de Filtres de Statut Rapides */}
        <div className="flex items-center gap-1.5 bg-[#0a1511] p-1 rounded-lg border border-zinc-800 self-start sm:self-auto">
          {[
            { label: "Tous", value: "ALL" },
            { label: "Confirmés", value: "CONFIRMED" },
            { label: "En attente", value: "PENDING" },
            { label: "Annulés", value: "CANCELLED" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all
                ${statusFilter === tab.value 
                  ? "bg-zinc-800 text-white shadow" 
                  : "text-zinc-400 hover:text-white"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tableau des Réservations */}
      <Card className="bg-[#12201a] border-zinc-800 overflow-hidden rounded-xl">
        <Table>
          <TableHeader className="bg-[#0a1511]">
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400 w-[100px]">Réf</TableHead>
              <TableHead className="text-zinc-400">Client</TableHead>
              <TableHead className="text-zinc-400">Prestation</TableHead>
              <TableHead className="text-zinc-400">Date & Horaire</TableHead>
              <TableHead className="text-zinc-400">Tarif</TableHead>
              <TableHead className="text-zinc-400">Statut</TableHead>
              <TableHead className="text-zinc-400 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBookings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-zinc-500 italic text-sm">
                  Aucune réservation enregistrée ou ne correspond à vos filtres.
                </TableCell>
              </TableRow>
            ) : (
              filteredBookings.map((b) => (
                <TableRow key={b.id} className="border-zinc-800 hover:bg-zinc-900/40 transition-colors">
                  {/* ID Unique */}
                  <TableCell className="font-mono text-xs text-zinc-500" title={b.id}>{b.id.slice(0, 8)}</TableCell>
                  
                  {/* Coordonnées Client */}
                  <TableCell>
                    <div className="font-semibold text-white">{b.clientName}</div>
                    <div className="text-xs text-zinc-500">{b.clientPhone}</div>
                  </TableCell>
                  
                  {/* Intitulé Séance */}
                  <TableCell className="text-zinc-300 font-medium">{b.serviceTitle}</TableCell>
                  
                  {/* Date et Heure */}
                  <TableCell>
                    <div className="text-white text-sm flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                      {format(b.date, "dd MMM", { locale: fr })}
                    </div>
                    <div className="text-xs text-emerald-400 font-semibold mt-0.5">{b.timeSlot}</div>
                  </TableCell>
                  
                  {/* Prix & Statut Paiement */}
                  <TableCell>
                    <div className="text-sm font-bold text-white">{b.price.toLocaleString("fr-FR")} F</div>
                    <span className={`text-[10px] font-bold tracking-wide uppercase ${b.paymentStatus === "PAID" ? "text-emerald-500" : "text-amber-500"}`}>
                      {b.paymentStatus === "PAID" ? "Payé" : "À régler"}
                    </span>
                  </TableCell>
                  
                  {/* Badge de Statut */}
                  <TableCell>
                    {b.status === "CONFIRMED" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="h-3 w-3" /> Confirmé
                      </span>
                    )}
                    {b.status === "PENDING" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        <AlertCircle className="h-3 w-3" /> En attente
                      </span>
                    )}
                    {b.status === "CANCELLED" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                        <XCircle className="h-3 w-3" /> Annulé
                      </span>
                    )}
                  </TableCell>
                  
                  {/* Actions de communication ou d'audit */}
                  <TableCell className="text-right whitespace-nowrap">
                    {b.status === "PENDING" && (
                      <Button variant="ghost" size="sm" onClick={() => updateBooking(b.id, { status: "CONFIRMED" })} className="text-emerald-400 hover:bg-emerald-500/10 text-xs">
                        Confirmer
                      </Button>
                    )}
                    {b.status !== "CANCELLED" && (
                      <>
                        <Button variant="ghost" size="sm" onClick={() => updateBooking(b.id, { paymentStatus: b.paymentStatus === "PAID" ? "UNPAID" : "PAID" })} className="text-amber-400 hover:bg-amber-500/10 text-xs">
                          {b.paymentStatus === "PAID" ? "Marquer à régler" : "Marquer payé"}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toast(`Annuler la réservation de ${b.clientName} ?`, {
                            description: "Cette action est définitive.",
                            action: { label: "Annuler la réservation", onClick: () => updateBooking(b.id, { status: "CANCELLED" }) },
                          })}
                          className="text-red-400 hover:bg-red-500/10 text-xs"
                        >
                          Annuler
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleWhatsAppContact(b.clientPhone, b.clientName, b.serviceTitle, b.timeSlot)}
                      className="text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 text-xs gap-1.5"
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> WhatsApp
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}