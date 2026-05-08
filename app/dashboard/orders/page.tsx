"use client";

import { ShoppingCart, User, Calendar, MoreHorizontal, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const orders = [
  {
    id: "ORD-7201",
    customer: "Jean-Paul M.",
    phone: "+237 690 12 34 56",
    product: "Nike Air Jordan 4",
    amount: "45,000 FCFA",
    date: "Il y a 12 min",
    status: "PENDING",
    agent: "Vendeur Douala",
  },
  {
    id: "ORD-7202",
    customer: "Marie Ngo",
    phone: "+237 677 88 99 00",
    product: "Sac à main Luxe",
    amount: "25,000 FCFA",
    date: "Il y a 1h",
    status: "PAID",
    agent: "Vendeur Yaoundé",
  }
];

const statusMap = {
  PENDING: { label: "En attente", class: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
  PAID: { label: "Payé", class: "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20" },
  SHIPPED: { label: "Expédié", class: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-primary font-bold text-white">Commandes</h1>
          <p className="text-zinc-500 text-sm">Suivez les ventes générées par vos agents WhatsApp.</p>
        </div>
      </div>

      <Card className="bg-[#181823] border-zinc-800">
        <Table>
          <TableHeader className="bg-[#0f0f17]">
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400">Commande</TableHead>
              <TableHead className="text-zinc-400">Client</TableHead>
              <TableHead className="text-zinc-400">Produit</TableHead>
              <TableHead className="text-zinc-400">Montant</TableHead>
              <TableHead className="text-zinc-400">Statut</TableHead>
              <TableHead className="text-zinc-400">Agent</TableHead>
              <TableHead className="text-right text-zinc-400">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className="border-zinc-800 hover:bg-zinc-900/50">
                <TableCell className="font-medium text-white">{order.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-zinc-200">{order.customer}</span>
                    <span className="text-[11px] text-zinc-500">{order.phone}</span>
                  </div>
                </TableCell>
                <TableCell className="text-zinc-300">{order.product}</TableCell>
                <TableCell className="text-zinc-200 font-semibold">{order.amount}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusMap[order.status as keyof typeof statusMap].class}>
                    {statusMap[order.status as keyof typeof statusMap].label}
                  </Badge>
                </TableCell>
                <TableCell className="text-zinc-400 text-xs">{order.agent}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}