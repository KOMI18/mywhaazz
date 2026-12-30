"use client";

import { useEffect, useState } from "react";
import { Loader2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiErrorMessage } from "@/lib/api";
import { OrderService } from "@/services/order.service";
import { Order } from "@/types/order";
import { toast } from "sonner";
function formatWhatsAppPhone(rawPhone: string): string {
  if (!rawPhone) return "N/A";
  
  // 1. Extraire uniquement les chiffres avant le symbole @
  const cleanNumber = rawPhone.split("@")[0];


  if (cleanNumber.startsWith("237") && cleanNumber.length === 12) {
    const code = cleanNumber.substring(0, 3);    // 237
    const prefix = cleanNumber.substring(3, 6);  // 695
    const part1 = cleanNumber.substring(6, 8);   // 51
    const part2 = cleanNumber.substring(8, 10);  // 11
    const part3 = cleanNumber.substring(10, 12); // 26
    
    return `+${code} ${prefix} ${part1} ${part2} ${part3}`;
  }

  // Si le format est différent (autre pays), ajouter simplement un "+" devant
  return `+${cleanNumber}`;
}

const statusMap = {
  PENDING: { label: "En attente", class: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
  PAID: { label: "Payé", class: "bg-[#1a9465]/10 text-[#1a9465] border-[#1a9465]/20" },
  SHIPPED: { label: "Expédié", class: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  CANCELLED: { label: "Annulé", class: "bg-red-500/10 text-red-400 border-red-500/20" },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await OrderService.getAll();
        setOrders(data);
      } catch (error) {
        console.error(error);
        toast.error("Impossible de charger l'historique des commandes.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const updateStatus = async (id: string, status: Order["status"]) => {
    try {
      await OrderService.updateStatus(id, status);
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
      toast.success("Commande mise à jour.");
    } catch (error) {
      toast.error(apiErrorMessage(error, "Impossible de mettre à jour la commande."));
    }
  };

  // L'annulation est définitive et remet les articles en stock : on demande confirmation
  const handleStatusChange = (id: string, status: Order["status"]) => {
    if (status !== "CANCELLED") return updateStatus(id, status);
    toast("Annuler cette commande ?", {
      description: "Cette action est définitive.",
      action: { label: "Annuler la commande", onClick: () => updateStatus(id, status) },
    });
  };

  return (
    <div className="space-y-6 p-4 md:p-0">
      <div>
        <h1 className="text-xl md:text-2xl text-emerald-400 font-bold text-white">Commandes</h1>
        <p className="text-zinc-500 text-xs md:text-sm">Suivez les ventes générées par vos agents WhatsApp.</p>
      </div>

      <Card className="bg-[#12201a] border-zinc-800 overflow-hidden">
        {/* Conteneur responsive pour empêcher le débordement sur petit écran */}
        <div className="w-full overflow-x-auto scrollbar-thin">
          <Table className="min-w-[800px] w-full">
            <TableHeader className="bg-[#0a1511]">
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400 w-28">ID Commande</TableHead>
                <TableHead className="text-zinc-400">Client</TableHead>
                <TableHead className="text-zinc-400">Produit</TableHead>
                <TableHead className="text-zinc-400 text-center w-20">Qté</TableHead>
                <TableHead className="text-zinc-400">Lieu de livraison</TableHead>
                <TableHead className="text-zinc-400">Montant Total</TableHead>
                <TableHead className="text-zinc-400 w-28">Statut</TableHead>
                <TableHead className="text-right text-zinc-400 w-16">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-zinc-500">
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin text-emerald-400" />
                      Chargement des commandes en cours...
                    </div>
                  </TableCell>
                </TableRow>
              ) : orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-zinc-500">
                    Aucune commande enregistrée pour le moment.
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order) => {
                  // Extraction sécurisée du premier élément commandé
                  const firstItem = order.items?.[0];
                  const productName = firstItem?.product?.name || "Produit inconnu";
                  const quantity = firstItem?.quantity || 1;

                  return (
                    <TableRow key={order.id} className="border-zinc-800 hover:bg-zinc-900/50">
                      <TableCell className="font-mono text-xs text-zinc-400 truncate">
                         {String(order.id).substring(0, 8).toUpperCase()}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col min-w-[120px]">
                          <span className="text-sm font-medium text-zinc-200 truncate">{order.customer_name}</span>
                          <span className="text-[11px] text-zinc-500 whitespace-nowrap"> {formatWhatsAppPhone(order.customerPhone)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-zinc-300 max-w-[180px] truncate">
                        {productName}
                      </TableCell>
                      <TableCell className="text-center text-zinc-300 font-semibold">
                        {quantity}
                      </TableCell>
                     <TableCell className="text-zinc-400 min-w-[200px] max-w-[300px]">
                        <div className="flex items-start gap-1.5 text-xs">
                          {/* items-start aligne l'icône en haut si l'adresse passe sur 2 lignes */}
                          <MapPin className="h-3.5 w-3.5 text-zinc-500 shrink-0 mt-0.5" />
                          {/* break-words permet un retour à la ligne propre si l'adresse contient de longs mots */}
                          <span className="whitespace-normal break-words text-zinc-300">
                            {order.location || "Non spécifié"}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="text-zinc-200 font-semibold whitespace-nowrap">
                        {order.totalAmount.toLocaleString('fr-FR')} FCFA
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`${statusMap[order.status]?.class || "bg-zinc-500/10 text-zinc-500"} whitespace-nowrap`}>
                          {statusMap[order.status]?.label || order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {order.status !== "CANCELLED" && (
                          <select
                            aria-label="Changer le statut"
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value as Order["status"])}
                            className="h-8 rounded-lg bg-[#0a1511] border border-zinc-800 text-xs text-zinc-300 px-2"
                          >
                            {Object.entries(statusMap).map(([value, { label }]) => (
                              <option key={value} value={value}>{label}</option>
                            ))}
                          </select>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
