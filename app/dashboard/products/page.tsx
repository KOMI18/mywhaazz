"use client";

import { Plus, Search, Filter, Package, DollarSign, Tag, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AddProductModal } from "@/components/products/add-product-modal";

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Catalogue Produits</h1>
          <p className="text-zinc-500 text-sm">Gérez les articles vendus par vos agents.</p>
        </div>
        <AddProductModal/>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#181823] border-zinc-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-[#10b981]/10 rounded-lg">
                <Package className="h-5 w-5 text-[#10b981]" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Total Produits</p>
                <p className="text-2xl font-bold text-white">128</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#181823] border-zinc-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Tag className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Catégories</p>
                <p className="text-2xl font-bold text-white">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#181823] border-zinc-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <DollarSign className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Valeur Stock</p>
                <p className="text-2xl font-bold text-white">4.2M FCFA</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Barre de Recherche et Filtres */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input 
            placeholder="Rechercher un produit..." 
            className="pl-10 bg-[#181823] border-zinc-800 text-zinc-300 focus-visible:ring-[#10b981]"
          />
        </div>
        <Button variant="outline" className="border-zinc-800 text-zinc-400">
          <Filter className="mr-2 h-4 w-4" /> Filtres
        </Button>
      </div>

      {/* Table des Produits */}
      <Card className="bg-[#181823] border-zinc-800 overflow-hidden">
        <Table>
          <TableHeader className="bg-[#0f0f17]">
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400">Produit</TableHead>
              <TableHead className="text-zinc-400">Agent</TableHead>
              <TableHead className="text-zinc-400">Prix</TableHead>
              <TableHead className="text-zinc-400">Stock</TableHead>
              <TableHead className="text-zinc-400 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border-zinc-800 hover:bg-zinc-900/50">
              <TableCell className="font-medium text-white">Nike Air Jordan</TableCell>
              <TableCell>
                <Badge variant="outline" className="border-[#10b981]/30 text-[#10b981]">
                  Vendeur Douala
                </Badge>
              </TableCell>
              <TableCell className="text-zinc-300">45,000 FCFA</TableCell>
              <TableCell>
                <span className="text-[#10b981] font-bold">24</span>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" className="text-zinc-500">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
            {/* Répéter pour d'autres produits */}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}